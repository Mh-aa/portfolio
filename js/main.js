'use strict';

new Swiper('.card__wrapper', {
	loop: false,
	slidesPerView: 1,
	slidesPerGroup: 1,
	spaceBetween: 24,
	autoHeight: true,
	initialSlide: 0,
	grabCursor: true /* 
	centeredSlides: true,
	centerInsufficientSlides: true, */,
	observer: true,
	observeParents: true,

	keyboard: {
		enabled: true,
		onlyInViewport: false,
	},

	pagination: {
		el: '.swiper-pagination',
		clickable: true,
		dynamicBullets: true,

		/* type: 'custom',

		renderCustom: function (swiper, current) {
			let html = '';
			const totalSlides = swiper.slides.length;

			for (let i = 0; i < totalSlides; i++) {
				const isActive = i === swiper.activeIndex;
				html += `
        <span
          class="swiper-pagination-bullet ${
				isActive ? 'swiper-pagination-bullet-active' : ''
			}"
          data-index="${i}"
        ></span>
      `;
			}

			return html;
		}, */
	},

	navigation: {
		nextEl: '.swiper-button-next',
		prevEl: '.swiper-button-prev',
	},

	/* breakpoints: {
		// when window width is >= 320px
		0: {
			slidesPerView: 1,
		},
		// when window width is >= 640px
		768: {
			slidesPerView: 2,
		},
		// when window width is >= 770px
		1024: {
			slidesPerView: 3,
		},
	}, */
});

/* 
swiper.on('paginationRender', () => {
	const bullets = document.querySelectorAll('.swiper-pagination-bullet');

	bullets.forEach((bullet, index) => {
		bullet.addEventListener('click', () => {
			swiper.slideTo(index);
		});
	});
}); */

/* const dsb_slider = new Swiper('#slider-id', args); */

/* Setting aria-current label in nav */
/* const links = document.querySelectorAll('nav a');

function setCurrent(link) {
	links.forEach((a) => a.removeAttribute('aria-current'));
	link.setAttribute('aria-current', 'true');
}

links.forEach((link) => {
	link.addEventListener('click', () => setCurrent(link));
});
 */
