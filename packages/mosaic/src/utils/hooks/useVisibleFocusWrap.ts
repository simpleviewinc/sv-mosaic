import { useEffect, useState } from "react";

const tabbableSelector = [
	"input",
	"select",
	"textarea",
	"a[href]",
	"button",
	"[tabindex]",
	"audio[controls]",
	"video[controls]",
	"[contenteditable]:not([contenteditable=\"false\"])",
].join(",");

function isRendered(element: HTMLElement) {
	if (typeof element.checkVisibility === "function") {
		return element.checkVisibility({ checkVisibilityCSS: true });
	}

	for (let node: HTMLElement | null = element; node; node = node.parentElement) {
		const style = getComputedStyle(node);
		if (style.display === "none" || style.visibility === "hidden") {
			return false;
		}
	}

	return true;
}

function getRenderedTabbables(root: HTMLElement) {
	return Array.from(root.querySelectorAll<HTMLElement>(tabbableSelector)).filter((element) =>
		element.tabIndex >= 0
		&& !element.matches(":disabled")
		&& !(element instanceof HTMLInputElement && element.type === "hidden")
		&& isRendered(element),
	);
}

/**
 * MUI's modal focus trap wraps to its first or last candidate without checking
 * CSS visibility. When that candidate is hidden (for example by a container
 * query), focus stays on the trap's sentinel node outside the paper.
 *
 * Returns a ref for the modal paper. While `enabled`, focus that is left on a
 * sentinel moves to the first or last rendered control in the paper.
 */
function useVisibleFocusWrap(enabled: boolean) {
	const [paper, setPaper] = useState<HTMLElement | null>(null);

	useEffect(() => {
		if (!enabled || !paper) {
			return;
		}

		const doc = paper.ownerDocument;
		const onFocusIn = () => {
			const active = doc.activeElement;
			const startSentinel = paper.previousElementSibling;
			const endSentinel = paper.nextElementSibling;
			if (!active || (active !== startSentinel && active !== endSentinel)) {
				return;
			}

			const tabbables = getRenderedTabbables(paper);
			const target = active === endSentinel ? tabbables[0] : tabbables[tabbables.length - 1];
			target?.focus();
		};

		doc.addEventListener("focusin", onFocusIn);
		return () => doc.removeEventListener("focusin", onFocusIn);
	}, [enabled, paper]);

	return setPaper;
}

export default useVisibleFocusWrap;
