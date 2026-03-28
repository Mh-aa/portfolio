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
