/// <reference path="../pb_data/types.d.ts" />
/** Rozana — ajoute l'anglais aux langues possibles de l'interface. */
migrate(
  (app) => {
    const c = app.findCollectionByNameOrId('user_settings');
    const field = c.fields.getByName('locale');
    field.values = ['fr', 'fa', 'en'];
    app.save(c);
  },
  (app) => {
    // Retour arrière : les comptes en anglais repassent en français avant de retirer la valeur.
    app.db().newQuery("UPDATE user_settings SET locale = 'fr' WHERE locale = 'en'").execute();
    const c = app.findCollectionByNameOrId('user_settings');
    const field = c.fields.getByName('locale');
    field.values = ['fr', 'fa'];
    app.save(c);
  },
);
