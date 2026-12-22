/// <reference path="../pb_data/types.d.ts" />
/**
 * Annulation du changement de nom : remet « Rozana » comme nom de l'application dans PocketBase
 * (utile si l'ancienne version de ce fichier, qui mettait « Taskoa », a déjà été appliquée).
 */
migrate(
  (app) => {
    const settings = app.settings();
    if (/taskoa/i.test(settings.meta.appName)) settings.meta.appName = 'Rozana';
    if (/taskoa/i.test(settings.meta.senderName)) settings.meta.senderName = 'Rozana';
    app.save(settings);
  },
  () => {},
);
