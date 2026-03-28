'use strict';

const prefersReducedMotion = window.matchMedia(
	'(prefers-reduced-motion: reduce)'
).matches;

function slider() {
	const swiper = new Swiper('.card__wrapper', {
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

	return swiper;
}

export function init() {
	slider();
}
