'use strict';

export function init() {
	/* DOM-Elemente IN der Funktion holen, damit keine Fehler passieren bei Seiten die kein Menü haben*/
	const toggleButton = document.querySelector('.hamburger-menu');
	const menu = document.querySelector('.primary-navigation');

	/* DOM guard für menülose Seiten */
	if (!toggleButton || !menu) return;

	toggleButton.addEventListener('click', function () {
		/* JSON.parse ist keine gute Wahl, da es eigentlich für json gedacht ist und den Code crashen kann, wenn es versucht ein null doer undefined zu parsen:
		JSON.parse(undefined) // ❌ Error
		JSON.parse("")        // ❌ Error */
		/* const isOpened = JSON.parse(toggleButton.getAttribute('aria-expanded')); */

		/* Anstatt dessen nutzen wir hier einen String-Vergleich, der am Ende einen Bool setzt:
		getAttribute returned einen string, der entweder 'true' oder 'false' ist, den vergleichen wir mit === 'true' und der Vergleich resultiert in einem Bool, der entweder true oder false ist und dann im nächsten Schritt abgefragt werden kann. Wenn wir nur mit dem String arbeiten, der durch getAttribute returned wird, dann wird das Ergebnis IMMER true sein, denn ein String ist true, egal ob er 'true' oder 'false' enthält. Dann würde der Toggle nicht mehr funktionieren */
		const isOpened = toggleButton.getAttribute('aria-expanded') === 'true';
		toggleButton.setAttribute('aria-expanded', !isOpened);

		menu.classList.toggle('is-open');
		document.body.classList.toggle('menu-open');

		/* if (!menu.hidden) {
		menu.querySelector('a').focus();
	} */
	});
}
