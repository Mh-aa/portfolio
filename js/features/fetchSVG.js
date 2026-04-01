'use strict';

/* timeout als default parameter, damit es von außen überschrieben werden kann */
async function fetchSVG(timeout = 5000) {
	const svgContainer = document.querySelector('.svg-container');
	if (!svgContainer) return;

	/* The AbortController interface represents a controller object that allows you to abort one or more Web requests as and when desired. Besser als setTimeout weil es den Request wirklich stoppt */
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
		/* Egal was passiert, der AbortController muss IMMER gestoppt werden, egal ob fetch erfolgreich oder nicht: */
		clearTimeout(timer);
	}
}
async function lazyLoaderHeroSVG() {
	/* Die Initiierung des IntersectionObservers muss in einem Promise stattfinden, das pending ist, bis das SVG gefetcht wurde und darf erst dann resolved werden! Oder eben rejected, wenn aus der ersten Funktion ein Error kam. Ansonsten können wir die Error aus den async Functions nicht an die main weiterleiten - das Promise aus lazyLoaderHeroSVG resolved sonst direkt, sobald der Observer initiiert wurde, wird an die main weitergereicht und alle anderen Error bleiben hier im Module stecken. */
	return new Promise((resolve, reject) => {
		/* Zur Sicherheit noch Mal checken oder Container wirklich existiert, damit der Code nicht crasht falls die Variable null ist */
		const svgContainer = document.querySelector('.svg-container');
		const fallback = svgContainer?.querySelector('.hero-fallback');

		/* Da der Setup des IntersectionObserver nun ein Promise ist, muss hier im guard auch ein Promise resolved werden: */
		if (!svgContainer) return Promise.resolve();

		async function observerCallback(entries, observer) {
			/* Direkt destructuring, weil es nur einen entry gibt */
			const [entry] = entries;
			/* Falls isIntersecting = false ist, early return */
			if (!entry.isIntersecting) return;
			/* Await NUR mit try/catch Block und error handling! */
			try {
				await fetchSVG();

				if (window.sessionStorage.getItem('animated') === null) {
					const elements = document.querySelectorAll(
						'.hero__illustration, .plant, .mug, .HTML-tag, .CSS-tag, .JS-tag'
					);
					elements.forEach((el) => el.classList.add('animate'));

					window.sessionStorage.setItem('animated', 1);
				}

				resolve();
			} catch (err) {
				if (fallback) fallback.hidden = false;
				reject(err);
			} finally {
				/* Egal ob fullfilled oder rejected, das target muss IMMER unobserved werden: */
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
	await lazyLoaderHeroSVG();
}

/* TODO Optional: Animation nur ein Mal abspielen? */
/* document.addEventListener('DOMContentLoaded', () => {
	const hasVisited = sessionStorage.getItem('mainPageVisited');

	if (!hasVisited) {
		// First visit → play animation
		document.querySelector('.main-nav__item--cta').classList.add('animate');

		// Mark as visited so animation won't repeat
		sessionStorage.setItem('mainPageVisited', 'true');
	}
}); */

/* 
t0 ──> init() wird aufgerufen
         │
         ▼
t1 ──> lazyLoaderHeroSVG() startet
         │
         ├─> neues Promise erstellt (wird erst resolved/rejected, wenn SVG geladen ist)
         │
         ▼
t2 ──> IntersectionObserver beobachtet .svg-container
         │
         ├─> noch NICHT im Viewport → Promise bleibt pending
         ▼
t3 ──> .svg-container kommt in Viewport
         │
         ├─> Observer-Callback wird aufgerufen
         │
         ├─> fetchSVG() wird aufgerufen
         │     │
         │     ├─> fetchSVG startet fetch Request
         │     ├─> Timer läuft (z. B. 5s Timeout)
         │     └─> fetchSVG liefert Promise zurück
         │
         ├─> await fetchSVG() in Observer-Callback
         │     │
         │     ├─> Wenn fetchSVG erfolgreich → resolve() des lazyLoaderHeroSVG-Promise
         │     └─> Wenn fetchSVG fehlschlägt → reject() des lazyLoaderHeroSVG-Promise
         │
         └─> Observer stoppt Beobachtung (unobserve) */
