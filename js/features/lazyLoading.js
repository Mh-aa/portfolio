'use strict';

function lazyLoadingImgs() {
	const imgTargets = document.querySelectorAll(
		'img.card__image:not([data-img-blur="true"])'
	);

	const observerOptions = {
		root: null,
		threshold: 0,
		rootMargin: '200px',
	};

	function observerCallback(entries) {
		entries.forEach((entry) => {
			if (!entry.isIntersecting) return;

			entry.target.src = entry.target.dataset.imgSrc;

			entry.target.addEventListener('load', function () {
				entry.target.classList.remove('blur');
				observer.unobserve(entry.target);
			});
		});
	}

	const observer = new IntersectionObserver(
		observerCallback,
		observerOptions
	);

	imgTargets.forEach((img) => observer.observe(img));
}

export function init() {
	lazyLoadingImgs();
}
