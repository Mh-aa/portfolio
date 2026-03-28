'use strict';

function scrollActiveNav() {
	const sections = document.querySelectorAll('[data-scrollspy="true"]');

	if (sections.length === 0) return;

	function observerCallback(entries) {
		document.querySelectorAll('.main-nav a').forEach((link) => {
			link.classList.remove('active');
		});

		let activeLink = '';

		entries.forEach((entry) => {
			if (!entry.isIntersecting) return;

			const activeId = entry.target.id;
			activeLink = document.querySelector(`a[href="#${activeId}"]`);
		});

		if (activeLink) activeLink.classList.add('active');
	}

	const observerOptions = {
		root: null,
		threshold: 0,
		rootMargin: '-50% 0px',
	};

	const observer = new IntersectionObserver(
		observerCallback,
		observerOptions
	);

	sections.forEach((section) => observer.observe(section));
}

export function init() {
	scrollActiveNav();
}
