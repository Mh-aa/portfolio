'use strict';

function mobileMenuFunctionality() {
	const hamburgerMenuBtn = document.querySelector('.hamburger-menu');
	const menu = document.querySelector('.primary-navigation');

	if (!hamburgerMenuBtn || !menu) return;

	function setMenuState(open) {
		menu.classList.toggle('is-open', open);
		document.body.classList.toggle('menu-open', open);
		hamburgerMenuBtn.setAttribute('aria-expanded', open);
	}

	const togglehamburgerMenuBtn = function () {
		const isOpened =
			hamburgerMenuBtn.getAttribute('aria-expanded') === 'true';
		setMenuState(!isOpened);
	};

	hamburgerMenuBtn.addEventListener('click', togglehamburgerMenuBtn);

	menu.addEventListener('click', function (e) {
		const link = e.target.closest('.main-nav__link');
		if (!link) return;
		setMenuState(false);
	});
}

export function init() {
	mobileMenuFunctionality();
}

/* TODO Optionale Menu state Orga:
let isOpen = false;

function setMenuState(state) {
  isOpen = state;
  menu.classList.toggle('is-open', isOpen);
  document.body.classList.toggle('menu-open', isOpen);
  hamburgerMenuBtn.setAttribute('aria-expanded', isOpen);
} */

// Kommentierte Version:
/* function mobileMenuFunctionality() {
	// DOM-Elemente IN der Funktion holen, damit keine Fehler passieren bei Seiten die kein Menü haben
	const hamburgerMenuBtn = document.querySelector('.hamburger-menu');
	const menu = document.querySelector('.primary-navigation');

	// DOM guard für menülose Seiten
	if (!hamburgerMenuBtn || !menu) return;

	function setMenuState(open) {
		// toggle(token, force)
		// force:
		// Wenn eingeschlossen, verwandelt es den Toggle in eine Einweg-Operation. Wenn auf false gesetzt, wird token nur entfernt, aber nicht hinzugefügt. Wenn auf true gesetzt, wird token nur hinzugefügt, aber nicht entfernt.
		menu.classList.toggle('is-open', open);
		document.body.classList.toggle('menu-open', open);
		hamburgerMenuBtn.setAttribute('aria-expanded', open);
	}

	const togglehamburgerMenuBtn = function () {
		// JSON.parse ist keine gute Wahl, da es eigentlich für json gedacht ist und den Code crashen kann, wenn es versucht ein null oder undefined zu parsen:
		// JSON.parse(undefined) // ❌ Error
		// JSON.parse("")        // ❌ Error
		// const isOpened = JSON.parse(toggleButton.getAttribute('aria-expanded'));

		// Anstatt dessen nutzen wir hier einen String-Vergleich, der am Ende einen Bool setzt: getAttribute returned einen string, der entweder 'true' oder 'false' ist, den vergleichen wir mit === 'true' und der Vergleich resultiert in einem Bool, der entweder true oder false ist und dann im nächsten Schritt abgefragt werden kann. Wenn wir nur mit dem String arbeiten, der durch getAttribute returned wird, dann wird das Ergebnis IMMER true sein, denn ein String ist true, egal ob er 'true' oder 'false' enthält. Dann würde der Toggle nicht mehr funktionieren
		const isOpened =
			hamburgerMenuBtn.getAttribute('aria-expanded') === 'true';
		setMenuState(!isOpened);
	};

	hamburgerMenuBtn.addEventListener('click', togglehamburgerMenuBtn);

	menu.addEventListener('click', function (e) {
		const link = e.target.closest('.main-nav__link');
		if (!link) return;
		setMenuState(false);
	});
} */
