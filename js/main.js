'use strict';

const prefersReducedMotion = window.matchMedia(
	'(prefers-reduced-motion: reduce)'
).matches;

new Swiper('.card__wrapper', {
	loop: false,
	slidesPerView: 1,
	slidesPerGroup: 1,
	spaceBetween: 24,
	/* autoHeight: true, */
	initialSlide: 0,
	grabCursor: true,
	observer: true,
	observeParents: true,

	speed: prefersReducedMotion ? 0 : 300,

	keyboard: {
		enabled: true,
		onlyInViewport: false,
	},

	pagination: {
		el: '.swiper-pagination',
		clickable: true,
		dynamicBullets: true,
	},

	navigation: {
		nextEl: '.swiper-button-next',
		prevEl: '.swiper-button-prev',
	},

	a11y: {
		enabled: true,
		prevSlideMessage: 'Vorheriges Zertifikat',
		nextSlideMessage: 'Nächstes Zertifikat',
		slideLabelMessage: '{{index}} von {{slidesLength}} Zertifikaten',
	},
});

document.querySelectorAll('nav a').forEach((link) => {
	link.addEventListener('click', (e) => {
		const targetId = link.getAttribute('href').slice(1);
		const target = document.getElementById(targetId);
		if (target) {
			target.setAttribute('tabindex', '-1'); // macht die Section focusable
			target.focus(); // setzt Fokus auf die Section
		}
	});
});

document.addEventListener('keydown', (e) => {
	if (e.key === 'n') {
		console.log('n');
		// "n" für Navigation
		const primaryHeader = document.getElementById('primary-header');
		primaryHeader.setAttribute('tabindex', '-1');
		primaryHeader.focus();
	}
});
