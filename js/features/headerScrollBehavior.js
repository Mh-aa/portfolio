'use strict';

import { mobileQuery } from './utilities/media-queries.js';

function headerScrollBehaviour() {
	const header = document.querySelector('.header');
	let scrollPosition = window.scrollY;

	if (!header) return;

	function handleViewportChange(e) {
		if (!e.matches) {
			header.classList.remove('header--hidden');
		}
	}

	mobileQuery.addEventListener('change', handleViewportChange);
	handleViewportChange(mobileQuery);

	function headerHideOnScroll() {
		if (mobileQuery.matches) {
			let currentPosition = window.scrollY;

			if (currentPosition > scrollPosition) {
				header.classList.add('header--hidden');
				scrollPosition = currentPosition;
			} else if (currentPosition < scrollPosition) {
				header.classList.remove('header--hidden');
				scrollPosition = currentPosition;
			}
		}
	}

	window.addEventListener('scroll', headerHideOnScroll);
}

export function init() {
	headerScrollBehaviour();
}
