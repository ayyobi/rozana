#!/usr/bin/env bash
# Rozana — mise à jour automatique (lancée toutes les 2 min par rozana-auto-update.timer).
# Le site est construit par GitHub Actions et publié sur la branche « deploy » : ici on ne fait que
# récupérer ce résultat, installer les dépendances de production et redémarrer.
# Ne fait rien si GitHub n'a pas de nouvelle version. Ne touche jamais à .env ni aux données PocketBase.
set -euo pipefail

APP=/var/www/rozana
PB=/var/www/rozana-pocketbase
OWNER=etudiant
REPO=https://github.com/ayyobi/rozana.git
FAILED_FILE="$APP/.deploy-failed"

# Même Node que le site (celui écrit dans rozana.service), sinon la version par défaut de nvm.
NODE_EXE=$(systemctl cat rozana.service 2>/dev/null | grep -o '/[^ ]*/bin/node' | head -1 || true)
if [ -n "$NODE_EXE" ] && [ -x "$NODE_EXE" ]; then
  NODE_BIN=$(dirname "$NODE_EXE")
else
  DEFAULT=$(cat /home/$OWNER/.nvm/alias/default 2>/dev/null || echo "")
  NODE_BIN=$(ls -d /home/$OWNER/.nvm/versions/node/v${DEFAULT#v}*/bin 2>/dev/null | sort -V | tail -1)
fi
as_owner() { sudo -u "$OWNER" env PATH="$NODE_BIN:/usr/local/bin:/usr/bin:/bin" HOME="/home/$OWNER" bash -c "cd '$APP' && $1"; }

if [ ! -d "$APP/.git" ]; then
  as_owner "git init -q && git remote add origin $REPO"
fi

as_owner "git fetch -q origin deploy"
LOCAL=$(as_owner "git rev-parse -q --verify HEAD || echo none")
REMOTE=$(as_owner "git rev-parse origin/deploy")

[ "$LOCAL" = "$REMOTE" ] && exit 0

# Interrupteur : pause.bat crée ce fichier, reprise.bat le supprime.
if [ -f "$APP/.deploy-paused" ]; then exit 0; fi

# [skip deploy] dans le message du dernier commit : cette version n'est pas mise en ligne.
# Le prochain commit sans ce mot la mettra en ligne avec tout ce qui précède.
if as_owner "git log -1 --format=%B origin/deploy" | grep -qiF '[skip deploy]'; then exit 0; fi
# Une version qui a déjà échoué n'est pas reconstruite en boucle : on attend la suivante.
[ -f "$FAILED_FILE" ] && [ "$(cat "$FAILED_FILE")" = "$REMOTE" ] && exit 0

echo "Nouvelle version : ${LOCAL:0:7} -> ${REMOTE:0:7} (Node : $NODE_BIN)"
if ! as_owner "git reset -q --hard origin/deploy && npm install --omit=dev --no-audit --no-fund"; then
  echo "$REMOTE" > "$FAILED_FILE"
  echo "ÉCHEC de l’installation de ${REMOTE:0:7} : le site n'est pas redémarré."
  exit 1
fi
rm -f "$FAILED_FILE"

mkdir -p "$PB/pb_migrations" "$PB/pb_hooks"
cp "$APP"/pb_migrations/*.js "$PB/pb_migrations/"
cp "$APP"/pb_hooks/*.js "$PB/pb_hooks/"

systemctl restart rozana-pocketbase.service
sleep 2
systemctl restart rozana.service
echo "Mise à jour ${REMOTE:0:7} en ligne."
