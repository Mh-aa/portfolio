'use strict';

import { certificates } from './certificates.js';

function createSwiperSlide() {
	const cardList = document.querySelector('.education__list');
	const cardTemplate = document.getElementById('education-card-template');

	if (!cardList || !cardTemplate) return;

	certificates.forEach((certificate) => {
		const card = cardTemplate.content.cloneNode(true);
		const cardImg = card.querySelector('.education__image');
		const cardText = card.querySelector('.education__card-text');

		if (!cardImg || !cardText) return;

		cardImg.src = certificate.imgPath;
		cardImg.alt = certificate.imgAlt;
		cardImg.setAttribute('srcset', `${certificate.imgSrcSet}`);
		cardText.textContent = certificate.text;

		if (certificate.tags) {
			certificate.tags.forEach((tagText) => {
				const tag = document.createElement('div');
				tag.textContent = tagText;
				tag.classList.add('tag');
				card.querySelector('.education__footer').appendChild(tag);
			});
		}

		cardList.appendChild(card);
	});
}

export function init() {
	createSwiperSlide();
}
