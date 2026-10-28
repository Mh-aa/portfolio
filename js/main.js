'use strict';

import * as mobileMenu from './features/mobileMenu.js';
import * as headerScrollBehavior from './features/headerScrollBehavior.js';
import * as scrollActiveNav from './features/scrollActiveNav.js';
import * as fetchSVG from './features/fetchSVG.js';
import * as createProjectCard from './features/projects/createProjectCards.js';
import * as lazyLoadingImgs from './features/lazyLoading.js';
import * as createSwiperSlide from './features/education/createSwiperSlides.js';
import * as slider from './features/slider.js';

function safeInit(name, func) {
	try {
		const result = func();
		if (result instanceof Promise) {
			result.catch((err) => console.error(`${name} failed:`, err));
		}
	} catch (err) {
		console.error(`${name} failed:`, err);
	}
}

const modules = [
	['mobileMenu', mobileMenu.init],
	['headerScrollBehaviour', headerScrollBehavior.init],
	['scrollActiveNav', scrollActiveNav.init],
	['fetchSVG', fetchSVG.init],
	['createProjectCard', createProjectCard.init],
	['lazyLoadingImgs', lazyLoadingImgs.init],
	['createSwiperSlide', createSwiperSlide.init],
	['slider', slider.init],
];

modules.forEach(([name, init]) => safeInit(name, init));
