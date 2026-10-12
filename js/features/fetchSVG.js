'use strict';

async function fetchSVG(timeout = 5000) {
	const svgContainer = document.querySelector('.hero__illustration-wrapper');
	if (!svgContainer) return;

	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), timeout);

	try {
		const res = await fetch('/images/hero-illustration-animated.svg', {
			signal: controller.signal,
		});
		if (!res.ok) throw new Error(`SVG load error: ${res.status}`);

		const svg = await res.text();

		svgContainer.insertAdjacentHTML('afterbegin', svg);
	} catch (err) {
		if (err.name === 'AbortError')
			throw new Error('SVG fetch aborted: Timeout exceeded');

		throw err;
	} finally {
		clearTimeout(timer);
	}
}
async function lazyLoaderHeroSVG() {
	/* Promisifying the IntersectionObserver */
	return new Promise((resolve, reject) => {
		const svgContainer = document.querySelector(
			'.hero__illustration-wrapper'
		);
		const fallback = svgContainer?.querySelector('.hero-fallback');

		/* Reject promise if there is no container */
		if (!svgContainer) return Promise.resolve();

		async function observerCallback(entries, observer) {
			const [entry] = entries;
			if (!entry.isIntersecting) return;

			try {
				await fetchSVG();

				/* Manage sessionStorage to control that the SVG animation is only played once */
				if (window.sessionStorage.getItem('is-animated') === null) {
					const elements = document.querySelectorAll('.animatable');
					elements.forEach((el) => el.classList.add('is-animated'));

					window.sessionStorage.setItem('is-animated', 1);
				}

				resolve();
			} catch (err) {
				if (fallback) fallback.hidden = false;
				reject(err);
			} finally {
				observer.unobserve(entry.target);
			}
		}

		const observerOptions = {
			root: null,
			threshold: 0.5,
		};

		const observer = new IntersectionObserver(
			observerCallback,
			observerOptions
		);

		observer.observe(svgContainer);
	});
}

export async function init() {
	/* Pass the error to the main.js, if there is one */
	await lazyLoaderHeroSVG();
}
