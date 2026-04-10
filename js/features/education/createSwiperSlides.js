'use strict';

import { certificates } from './certificates.js';

function createSwiperSlide() {
	const cardList = document.querySelector('.card__list');
	const cardTemplate = document.getElementById('swiper-card-template');

	if (!cardList || !cardTemplate) return;

	certificates.forEach((certificate) => {
		const card = cardTemplate.content.cloneNode(true);
		const cardImg = card.querySelector('.swiper-card__image');

		cardImg.src = certificate.imgPath;
		cardImg.alt = certificate.imgAlt;
		cardImg.setAttribute('srcset', `${certificate.imgSrcSet}`);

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
				tag.setAttribute('data-inverted', 'true');
				card.querySelector('.swiper-card__footer').appendChild(tag);
			});
		}
		cardList.appendChild(card);
	});
}

export function init() {
	createSwiperSlide();
}
