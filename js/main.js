'use strict';
import { initSlider } from './features/slider.js';
/* import { initAccessibility } from './features/accessibility.js'; */
import { initMobileMenu } from './features/mobileMenu.js';

const init = function () {
	document.addEventListener('DOMContentLoaded', () => {
		/* initAccessibility(); */
		initSlider();
		initMobileMenu();
	});
};

init();
