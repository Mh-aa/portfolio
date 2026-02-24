'use strict';
//TODO: Das hier entfernen, eigentlich brauchen wir es nicht
export function initAccessibility() {
	handleKeyboardFocusVisibility();
}

function handleKeyboardFocusVisibility() {
	const setFocus = function (element) {
		const previousTabindex = element.getAttribute('tabindex');

		element.setAttribute('tabindex', '-1');
		element.focus();

		const prefersReducedMotion = window.matchMedia(
			'(prefers-reduced-motion: reduce)'
		).matches;

		element.scrollIntoView({
			behavior: prefersReducedMotion ? 'auto' : 'smooth',
			block: 'center',
		});

		element.addEventListener(
			'blur',
			() => {
				if (previousTabindex === null) {
					element.removeAttribute('tabindex');
				} else {
					element.setAttribute('tabindex', previousTabindex);
				}
			},
			{ once: true }
		);
	};

	window.addEventListener('hashchange', () => {
		const targetId = location.hash.slice(1);

		if (targetId === 'main-content') return;

		const section = document.getElementById(targetId);
		const firstH2 = section?.querySelector('h2');
		if (!firstH2) return;

		setFocus(firstH2);
	});
	//TODO: Anpassen, da der globale n-key Probleme machen kann. Vllt lieber einen Skip-Link?
	document.addEventListener('keydown', (e) => {
		if (e.key === 'n') {
			// "n" für Navigation
			const primaryHeader = document.getElementById('primary-header');
			primaryHeader.setAttribute('tabindex', '-1');
			primaryHeader.focus();
		}
	});
}
