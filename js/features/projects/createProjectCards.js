'use strict';

import { projects } from './projects.js';

function createProjectCard() {
	const grid = document.querySelector('.projects__cards');
	const cardTemplate = document.getElementById('project-card-template');
	const firstCard = document.getElementById('first-card');

	if (!grid || !cardTemplate || !firstCard) return;

	projects.forEach((project) => {
		/* Klont nur den Content des templates, nicht das template selber. D.h. dass die ID, die wir dem template gegeben haben NICHT geklont und NICHT mehrfach ins HTML eingefügt wird */
		const card = cardTemplate.content.cloneNode(true);
		const cardImg = card.querySelector('.card__image');

		cardImg.src = project.imgPath;
		cardImg.alt = project.imgAlt;
		cardImg.setAttribute('data-img-src', `${project.dataImgSrc}`);

		card.querySelector('.card__heading').textContent = project.title;
		card.querySelector('p').innerHTML = project.description;

		const links = card.querySelectorAll('.card__link');

		links.forEach((link) => {
			link.dataset.link === 'demo'
				? (link.href = `${project.demoLink}`)
				: (link.href = `${project.repoLink}`);
		});

		if (project.tags) {
			project.tags.forEach((tagText) => {
				const tag = document.createElement('div');
				tag.textContent = tagText;
				tag.classList.add('tag');
				card.querySelector('[data-js="card-tags"]').appendChild(tag);
			});
		}

		if (project.isWIP === true) {
			const badge = card.querySelector('.card__wip-tag');
			badge.textContent = 'WIP';
			badge.classList.add('wip-true');
			cardImg.classList.add('blur', 'lazy');
		} else {
			cardImg.classList.add('lazy');
		}

		grid.insertBefore(card, firstCard);
	});
}

export function init() {
	createProjectCard();
}
