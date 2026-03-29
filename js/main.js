'use strict';
/* import { initAccessibility } from './features/accessibility.js'; */

/* Namespace Import macht den Code schlank (es müssen nicht einzelne Funktionen aus den modulen importiert werden, was unübersichtlich werden kann) und verhindert Namenskonflikte */

import * as mobileMenu from './features/mobileMenu.js';
import * as scrollActiveNav from './features/scrollActiveNav.js';
import * as fetchSVG from './features/fetchSVG.js';
import * as createProjectCard from './features/projects/createProjectCards.js';
import * as lazyLoadingImgs from './features/lazyLoading.js';
import * as createSwiperSlide from './features/education/createSwiperSlides.js';
import * as slider from './features/slider.js';

/*TODO: Wenn ich meine fetch-Funktion für das SVG hinzufüge: error hier catchen und handlen. Also so:
heroSvg.init().catch(console.error);


Wenn alles in einem großen try/catch-Block wäres, dann würden die anderen Funktionen übersprungen weil bei einem Fehler sofort der catch-Block ausgeführt wird:

async function initApp() {
  try {
    await initHeroSvg(); // Fehler passiert hier
    await initMobileNav(); // wird nicht mehr ausgeführt
  } catch (err) {
    console.error(err); // Code springt sofort hier hin
  }
}*/

/* Robustere main: */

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
	['scrollActiveNav', scrollActiveNav.init],
	['fetchSVG', fetchSVG.init],
	['createProjectCard', createProjectCard.init],
	['lazyLoadingImgs', lazyLoadingImgs.init],
	['createSwiperSlide', createSwiperSlide.init],
	['slider', slider.init],
];

modules.forEach(([name, init]) => safeInit(name, init));
