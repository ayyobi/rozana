import { o as intlTag } from "./i18n_Dyh3qwZr.mjs";
// src/lib/finance/money.ts
/**
* Tous les montants sont stockés et calculés en unités minimales entières (centimes).
* Cette fonction ne sert qu'à l'AFFICHAGE : la conversion se fait par chaîne, sans
* arithmétique flottante.
*/
function formatCents(cents, currency, locale) {
	if (!Number.isSafeInteger(cents)) throw new TypeError("Montant invalide : entier de centimes attendu.");
	const negative = cents < 0;
	const abs = Math.abs(cents);
	const decimal = `${negative ? "-" : ""}${Math.trunc(abs / 100)}.${String(abs % 100).padStart(2, "0")}`;
	return new Intl.NumberFormat(intlTag(locale), {
		style: "currency",
		currency
	}).format(decimal);
}
export { formatCents as t };
