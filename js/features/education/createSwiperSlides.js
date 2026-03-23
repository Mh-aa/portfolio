'use strict';

import { certificates } from './certificates.js';

function createSwiperSlide() {
	const cardList = document.querySelector('.card__list');
	const cardTemplate = document.getElementById('swiper-card-template');

	if (!cardList || !cardTemplate) return;

	certificates.forEach((certificate) => {
		const card = cardTemplate.content.cloneNode(true);

		card.querySelector('.swiper-card__image').src = certificate.imgPath;
		card.querySelector('.swiper-card__image').alt = certificate.imgAlt;
		card.querySelector('p').innerHTML = certificate.description;

		const list = card.querySelector('ul');

		for (const [key, value] of Object.entries(certificate.bullets)) {
			const listEl = document.createElement('li');

			listEl.innerHTML = `<strong>${key}</strong> ${value}`;
			list.appendChild(listEl);
		}

		if (certificate.tags) {
			certificate.tags.forEach((tagText) => {
				const tag = document.createElement('div');
				tag.textContent = tagText;
				tag.classList.add('tag');
				card.querySelector('.tags-wrapper').appendChild(tag);
			});
		}
		cardList.appendChild(card);
	});
}

export function init() {
	createSwiperSlide();
}
