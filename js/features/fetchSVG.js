'use strict';

/* timeout als default parameter, damit es von außen überschrieben werden kann */
export async function init(timeout = 5000) {
	const svgContainer = document.querySelector('.svg-container');
	const fallback = svgContainer?.querySelector('.hero-fallback');

	if (!svgContainer) return;

	/* The AbortController interface represents a controller object that allows you to abort one or more Web requests as and when desired. Besser als setTimeout weil es den Request wirklich stoppt */
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), timeout);

	try {
		const res = await fetch('/images/hero-illustration-animated.svg', {
			signal: controller.signal,
		});
		/* Abort controller Timer stoppen wenn fetch reichtzeitig fertig war */
		clearTimeout(timer);
		if (!res.ok) throw new Error(`SVG load error: ${res.status}`);

		const svg = await res.text();

		svgContainer.insertAdjacentHTML('afterbegin', svg);
	} catch (err) {
		if (fallback) fallback.hidden = false;

		if (err.name === 'AbortError') {
			throw new Error('SVG fetch aborted: Timeout exceeded');
		}

		throw err;
	}
}
