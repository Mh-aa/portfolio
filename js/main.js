'use strict';
import { initSlider } from './features/slider.js';

document.addEventListener('DOMContentLoaded', () => {
	initSlider();
});

const setFocus = function (element) {
	element.setAttribute('tabindex', '-1');
	element.focus();
};

document.querySelectorAll('nav a').forEach((link) => {
	link.addEventListener('click', (e) => {
		e.preventDefault();

		const targetId = link.getAttribute('href').slice(1);
		const target = document.getElementById(targetId);

		if (!target) return;
		if (
			target.classList.contains('container') ||
			target.children.length === 0
		) {
			setFocus(target);
		} else {
			const targetChild = target.querySelector('.container');
			if (targetChild) {
				setFocus(targetChild);
			}
		}
	});
});

document.addEventListener('keydown', (e) => {
	if (e.key === 'n') {
		console.log('n');
		// "n" für Navigation
		const primaryHeader = document.getElementById('primary-header');
		primaryHeader.setAttribute('tabindex', '-1');
		primaryHeader.focus();
	}
});
