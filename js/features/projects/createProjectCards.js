'use strict';

import { projects } from './projects.js';

function createProjectCard() {
	const grid = document.querySelector('.cards-grid');
	const cardTemplate = document.getElementById('project-card-template');
	const firstCard = document.getElementById('first-card');

	if (!grid || !cardTemplate || !firstCard) return;

	projects.forEach((project) => {
		/* Klont nur den Content des templates, nicht das template selber. D.h. dass die ID, die wir dem template gegeben haben NICHT geklont und NICHT mehrfach ins HTML eingefügt wird */
		const card = cardTemplate.content.cloneNode(true);

		card.querySelector('.card__image').src = project.imgPath;
		card.querySelector('.card__image').alt = project.imgAlt;
		card.querySelector('.card__image').setAttribute(
			'data-img-src',
			`${project.dataImgSrc}`
		);

		if (project.dataImgBlur === true) {
			card.querySelector('.card__image').setAttribute(
				'data-img-blur',
				'true'
			);
		}

		card.querySelector('.card__heading').textContent = project.title;
		card.querySelector('p').innerHTML = project.description;

		if (project.tags) {
			project.tags.forEach((tagText) => {
				const tag = document.createElement('div');
				tag.textContent = tagText;
				tag.classList.add('tag');
				card.querySelector('.tags-wrapper').appendChild(tag);
			});
		}

		if (project.isWIP === true) {
			const badge = card.querySelector('.wip-tag');
			badge.textContent = 'WIP';
			badge.classList.add('wip-true');
			card.querySelector('.card__image').classList.add('blur');
		}

		grid.insertBefore(card, firstCard);
	});
}

export function init() {
	createProjectCard();
}
