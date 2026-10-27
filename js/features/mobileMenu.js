'use strict';

function mobileMenuFunctionality() {
	const hamburgerMenuBtn = document.querySelector('.header__nav-toggle');
	const menu = document.querySelector('.header__nav');
	const overlay = document.querySelector('.overlay');
	const header = document.querySelector('.header');
	let scrollPosition = window.scrollY;

	if (!hamburgerMenuBtn || !menu || !overlay || !header) return;

	// mobileQuery at 800px (= 50em)
	const mobileQuery = matchMedia('(max-width: 800px)');

	// Prohibit tabbing into the closed menu when in mobile view
	function handleViewportChange(e) {
		if (e.matches) {
			menu.setAttribute('aria-hidden', true);
			menu.setAttribute('inert', '');
		} else {
			setMenuState(false); // Always close the menu when scaling the window

			menu.setAttribute('aria-hidden', false);
			menu.removeAttribute('inert');
		}
	}

	mobileQuery.addEventListener('change', handleViewportChange);
	// Initiate listener once. Then it will fire every time when the mobileQuery matches
	handleViewportChange(mobileQuery);

	function setMenuState(open) {
		menu.classList.toggle('is-open', open);
		menu.setAttribute('aria-hidden', !open);
		menu.toggleAttribute('inert', !open);

		overlay.classList.toggle('menu-open', open);
		hamburgerMenuBtn.setAttribute('aria-expanded', open);

		if (open) {
			// Prevent scrolling when menu is open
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
		//  Get boolean value here:
		const isOpened =
			hamburgerMenuBtn.getAttribute('aria-expanded') === 'true';
		setMenuState(!isOpened);
	}

	function focusTrap(e) {
		if (e.key !== 'Tab') return;

		const focusableElements = menu.querySelectorAll('.header__link');
		const firstElement = focusableElements[0];
		const lastElement = focusableElements[focusableElements.length - 1];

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
		hamburgerMenuBtn.focus();
		setMenuState(false);
	});

	menu.addEventListener('click', function (e) {
		// This is mobile menu only behaviour, so if matchmedia does not match, we can do an early return
		if (!mobileQuery.matches) return;

		//  Close menu when link is clicked:
		const link = e.target.closest('.header__link');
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
