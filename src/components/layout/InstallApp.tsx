import { useEffect, useState } from 'react';
import { Download, Share, SquarePlus, X, CheckCircle2, Smartphone, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useTranslations, type Locale } from '@/i18n';

/**
 * Proposition d'installation de la PWA, volontairement discrète :
 *  - jamais de fenêtre bloquante ni de relance insistante ;
 *  - la carte d'accueil s'affiche une seule fois et se ferme pour toujours ;
 *  - la section des paramètres reste disponible à tout moment.
 */

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}
declare global {
  interface Window {
    __rozanaInstallPrompt?: BeforeInstallPromptEvent | null;
  }
}

const DISMISS_KEY = 'rozana:install-dismissed';

type Platform = 'installed' | 'prompt' | 'ios' | 'manual';

function detect(): Platform {
  const standalone = window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
  if (standalone) return 'installed';
  if (window.__rozanaInstallPrompt) return 'prompt';
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (ua.includes('Macintosh') && navigator.maxTouchPoints > 1);
  return ios ? 'ios' : 'manual';
}

function usePlatform(): [Platform | null, () => Promise<void>] {
  const [platform, setPlatform] = useState<Platform | null>(null);
  useEffect(() => {
    setPlatform(detect());
    const onReady = () => setPlatform(detect());
    const onInstalled = () => setPlatform('installed');
    window.addEventListener('rozana:installable', onReady);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('rozana:installable', onReady);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);
  const install = async () => {
    const ev = window.__rozanaInstallPrompt;
    if (!ev) return;
    await ev.prompt();
    const choice = await ev.userChoice.catch(() => ({ outcome: 'dismissed' as const }));
    window.__rozanaInstallPrompt = null;
    setPlatform(choice.outcome === 'accepted' ? 'installed' : detect());
  };
  return [platform, install];
}

function Instructions({ platform, t }: { platform: Platform; t: ReturnType<typeof useTranslations> }) {
  if (platform === 'ios')
    return (
      <ol className="flex flex-col gap-1.5 text-sm">
        <li className="flex items-center gap-2"><Share className="size-4 shrink-0" aria-hidden />{t('install.ios1')}</li>
        <li className="flex items-center gap-2"><SquarePlus className="size-4 shrink-0" aria-hidden />{t('install.ios2')}</li>
      </ol>
    );
  return <p className="text-sm">{t('install.manual')}</p>;
}

/** Section des paramètres : toujours disponible. */
export function InstallSection({ locale }: { locale: Locale }) {
  const t = useTranslations(locale);
  const [platform, install] = usePlatform();
  if (!platform) return null;
  if (platform === 'installed')
    return <p className="flex items-center gap-2 text-sm"><CheckCircle2 className="size-4 text-sage-strong" aria-hidden />{t('install.already')}</p>;
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-ink-2">{t('install.why')}</p>
      {platform === 'prompt' ? (
        <Button className="self-start" icon={<Download className="size-4" aria-hidden />} onClick={() => void install()}>{t('install.button')}</Button>
      ) : (
        <Instructions platform={platform} t={t} />
      )}
    </div>
  );
}

/**
 * Lien discret sous les formulaires de connexion et d'inscription : rien ne s'ouvre tout seul,
 * les explications n'apparaissent que si la personne clique.
 */
export function InstallLink({ locale }: { locale: Locale }) {
  const t = useTranslations(locale);
  const [platform, install] = usePlatform();
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  useEffect(() => setMobile(/Android|iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.maxTouchPoints > 1), []);
  // Rien si déjà installée, ou sur ordinateur sans installation possible.
  if (!platform || platform === 'installed' || (platform === 'manual' && !mobile)) return null;
  return (
    <div className="mt-4 text-center text-sm">
      {platform === 'prompt' ? (
        <button type="button" onClick={() => void install()} className="inline-flex items-center gap-1.5 text-ink-2 underline-offset-4 hover:text-ink hover:underline">
          <Smartphone className="size-4" aria-hidden />
          {t('install.link')}
        </button>
      ) : (
        <>
          <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="inline-flex items-center gap-1.5 text-ink-2 underline-offset-4 hover:text-ink hover:underline">
            <Smartphone className="size-4" aria-hidden />
            {t('install.link')}
            <ChevronDown className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
          </button>
          {open && (
            <div className="mx-auto mt-3 max-w-sm rounded-2xl border border-line/70 bg-surface/80 p-4 text-start">
              <p className="mb-2 text-sm text-ink-2">{t('install.why')}</p>
              <Instructions platform={platform} t={t} />
            </div>
          )}
        </>
      )}
    </div>
  );
}

/** Petite carte d'accueil : une seule fois, fermable définitivement. */
export default function InstallHint({ locale }: { locale: Locale }) {
  const t = useTranslations(locale);
  const [platform, install] = usePlatform();
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    try {
      setHidden(localStorage.getItem(DISMISS_KEY) === '1');
    } catch {
      setHidden(false);
    }
  }, []);
  const dismiss = () => {
    setHidden(true);
    try {
      localStorage.setItem(DISMISS_KEY, '1');
    } catch {
      /* stockage indisponible : la carte réapparaîtra simplement */
    }
  };
  // Pas de carte si déjà installée, si fermée, ou sur ordinateur sans installation possible.
  if (hidden || !platform || platform === 'installed' || platform === 'manual') return null;
  return (
    <aside aria-label={t('install.title')} className="mb-4 flex animate-fade-up items-start gap-3 rounded-card border border-line/70 bg-surface/90 p-4 shadow-soft">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-coral" aria-hidden><Download className="size-5" /></span>
      <div className="min-w-0 flex-1">
        <p className="font-medium">{t('install.title')}</p>
        <p className="mb-2 text-sm text-ink-2">{t('install.why')}</p>
        {platform === 'prompt' ? (
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={() => void install().then(dismiss)}>{t('install.button')}</Button>
            <Button size="sm" variant="ghost" onClick={dismiss}>{t('install.noThanks')}</Button>
          </div>
        ) : (
          <>
            <Instructions platform={platform} t={t} />
            <button type="button" onClick={dismiss} className="mt-2 text-sm font-medium text-coral-strong hover:underline">{t('install.noThanks')}</button>
          </>
        )}
      </div>
      <button type="button" onClick={dismiss} className="grid size-9 shrink-0 place-items-center rounded-full hover:bg-ink/5" aria-label={t('install.close')}>
        <X className="size-4" aria-hidden />
      </button>
    </aside>
  );
}
