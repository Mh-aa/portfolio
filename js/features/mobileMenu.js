'use strict';

const toggleButton = document.querySelector('.hamburger-menu');
const menu = document.querySelector('.primary-navigation');

export function initMobileMenu() {
	toggleButton.addEventListener('click', function () {
		const isOpened = JSON.parse(toggleButton.getAttribute('aria-expanded'));
		toggleButton.setAttribute('aria-expanded', !isOpened);

		menu.classList.toggle('is-open');
		document.body.classList.toggle('menu-open');

		/* if (!menu.hidden) {
		menu.querySelector('a').focus();
	} */
	});
}
