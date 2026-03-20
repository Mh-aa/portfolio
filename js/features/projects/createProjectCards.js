'use strict';

import { projects } from './projects.js';

function createProjectCard() {
	projects.forEach((project) => {
		console.log(project);
	});
}

export function init() {
	createProjectCard();
}
