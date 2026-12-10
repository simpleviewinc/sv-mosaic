import type { RefObject } from "react";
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

// MUI's FocusTrap stamps these test ids on its sentinel nodes.
const endSentinelSelector = "[data-testid=\"sentinelEnd\"]";
const sentinelSelector = `[data-testid="sentinelStart"],${endSentinelSelector}`;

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

function isHiddenFromUser(element: HTMLElement, root: HTMLElement) {
	const hiddenAncestor = element.closest("[aria-hidden=\"true\"], [inert]");
	return hiddenAncestor !== null && root.contains(hiddenAncestor);
}

// Only the checked radio of a named group (or its first radio) is in the tab order.
function isNonTabbableRadio(element: HTMLElement, root: HTMLElement) {
	if (!(element instanceof HTMLInputElement) || element.type !== "radio" || !element.name) {
		return false;
	}

	const group = Array.from(root.querySelectorAll<HTMLInputElement>("input[type=\"radio\"]"))
		.filter((radio) => radio.name === element.name && radio.form === element.form);

	return (group.find((radio) => radio.checked) ?? group[0]) !== element;
}

function getRenderedTabbables(root: HTMLElement) {
	const tabbables = Array.from(root.querySelectorAll<HTMLElement>(tabbableSelector)).filter((element) =>
		element.tabIndex >= 0
		&& !element.matches(":disabled")
		&& !(element instanceof HTMLInputElement && element.type === "hidden")
		&& !isNonTabbableRadio(element, root)
		&& !isHiddenFromUser(element, root)
		&& isRendered(element),
	);

	const ordered = tabbables.filter((element) => element.tabIndex > 0).sort((a, b) => a.tabIndex - b.tabIndex);
	return [...ordered, ...tabbables.filter((element) => element.tabIndex === 0)];
}

/**
 * MUI's modal focus trap wraps to its first or last candidate without checking
 * CSS visibility. When that candidate is hidden (for example by a container
 * query), focus stays on the trap's sentinel node outside the paper.
 *
 * Returns a ref for the modal paper. While `enabled`, focus that is left on a
 * sentinel moves to the first or last rendered control in the paper. With no
 * rendered control, focus moves to `fallbackRef` if it is set, else the paper.
 */
function useVisibleFocusWrap(enabled: boolean, fallbackRef?: RefObject<HTMLElement | null>) {
	const [paper, setPaper] = useState<HTMLElement | null>(null);

	useEffect(() => {
		if (!enabled || !paper) {
			return;
		}

		const doc = paper.ownerDocument;
		const onFocusIn = () => {
			const active = doc.activeElement;
			if (!(active instanceof HTMLElement) || !active.matches(sentinelSelector) || !active.parentElement?.contains(paper)) {
				return;
			}

			const tabbables = getRenderedTabbables(paper);
			const target = active.matches(endSentinelSelector) ? tabbables[0] : tabbables[tabbables.length - 1];
			(target ?? fallbackRef?.current ?? paper).focus();
		};

		doc.addEventListener("focusin", onFocusIn);
		return () => doc.removeEventListener("focusin", onFocusIn);
	}, [enabled, paper, fallbackRef]);

	return setPaper;
}

export default useVisibleFocusWrap;
