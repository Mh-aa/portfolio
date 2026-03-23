'use strict';

function mobileMenuFunctionality() {
	const hamburgerMenuBtn = document.querySelector('.hamburger-menu');
	const menu = document.querySelector('.primary-navigation');
	const overlay = document.querySelector('.overlay');
	let scrollPosition = 0;

	if (!hamburgerMenuBtn || !menu || !overlay) return;

	// Das mobile Menu muss auf mobilen Fenstergößen nicht tabbar sein und auf Desktopgrößen schon. das geht mit dem 'change' eventLIstener auf mobileQuery (800px = 50em):
	const mobileQuery = matchMedia('(max-width: 800px)');

	function handleViewportChange(e) {
		if (e.matches) {
			menu.setAttribute('aria-hidden', true);
			menu.setAttribute('inert', '');
		} else {
			// Beim skalieren des mobile Windows muss das mobile Menü standardmässig geschlossen werden, sollte es noch geöffnet sein:
			setMenuState(false);
			menu.setAttribute('aria-hidden', false);
			menu.removeAttribute('inert');
		}
	}
	// Listener:
	mobileQuery.addEventListener('change', handleViewportChange);
	// Initial state setzen, wird zuerst aufgerufen. Die Funktion wird dann wieder aufgerufen, wenn der Listener feuert:
	handleViewportChange(mobileQuery);

	function setMenuState(open) {
		menu.classList.toggle('is-open', open);
		menu.setAttribute('aria-hidden', !open);
		menu.toggleAttribute('inert', !open);

		overlay.classList.toggle('menu-open', open);
		hamburgerMenuBtn.setAttribute('aria-expanded', open);

		if (open) {
			scrollPosition = window.scrollY;
			document.documentElement.classList.add('scroll-lock');
			document.body.style.top = `-${scrollPosition}px`;

			document.addEventListener('keydown', focusTrap);
		} else {
			document.documentElement.classList.remove('scroll-lock');
			document.body.style.top = '';

			window.scrollTo(0, scrollPosition);

			document.removeEventListener('keydown', focusTrap);
		}
	}

	function togglehamburgerMenuBtn() {
		const isOpened =
			hamburgerMenuBtn.getAttribute('aria-expanded') === 'true';
		setMenuState(!isOpened);
	}

	//Focus Trap macht geöffnetes mobile Menü tabbable:
	function focusTrap(e) {
		if (e.key !== 'Tab') return;
		// Innerhalb der Focustrap die Elements holen, damit sie immer wieder dynamisch geholt werden, wenn man das Menü öffnet (falls sie sich irgendwann mal dynamisch ändern sollten)
		const focusableElements = menu.querySelectorAll('.main-nav__link');
		const firstElement = focusableElements[0];
		const lastElement = focusableElements[focusableElements.length - 1];
		// Das hier lässt den Tab im Kreis wandern, vorwärts und rückwärts
		if (e.shiftKey === true) {
			if (document.activeElement === firstElement) {
				e.preventDefault();
				lastElement.focus();
			}
		} else {
			if (document.activeElement === lastElement) {
				e.preventDefault();
				firstElement.focus();
			}
		}
	}

	// Open menu
	hamburgerMenuBtn.addEventListener('click', togglehamburgerMenuBtn);

	// Close menu
	document.addEventListener('keydown', function (e) {
		if (e.key !== 'Escape') return;
		if (!menu.classList.contains('is-open')) return;
		// Beim Schließen den Fokus auf den HamburgerBtn setzen, damit er aus dem Menü raus ist:
		hamburgerMenuBtn.focus();
		setMenuState(false);
	});

	menu.addEventListener('click', function (e) {
		// Dieses Verhalten vom mobile Menü, darf nur im mobile State passieren, da dort das Menü beim Klick auf den Link schließt und dann aria-hidden=true und inert gesetzt wird. Das darf im Desktop View nicht passieren, deswegen ein Mal matchmedia abfragen:
		if (!mobileQuery.matches) return;

		const link = e.target.closest('.main-nav__link');
		if (!link) return;
		hamburgerMenuBtn.focus();
		setMenuState(false);
	});

	overlay.addEventListener('click', () => {
		hamburgerMenuBtn.focus();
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
