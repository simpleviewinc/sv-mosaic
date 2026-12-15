import type { ReactElement } from "react";

import React from "react";

import type { ShortcutDef } from "../FormFieldTextEditorTypes";

interface ShortcutProps {
	shortcut: ShortcutDef;
}

const MODIFIER_MAP: Record<string, string> = {
	ctrl: "Control",
	control: "Control",
	"⌃": "Control",
	cmd: "Meta",
	meta: "Meta",
	"⌘": "Meta",
	alt: "Alt",
	option: "Alt",
	opt: "Alt",
	"⌥": "Alt",
	shift: "Shift",
	"⇧": "Shift",
};

export function getShortcutText(shortcut: ShortcutDef): string {
	const isMac = window.navigator.userAgent.toUpperCase().includes("MAC");
	return isMac ? shortcut.mac : shortcut.pc;
}

export function getAriaKeyShortcuts(shortcut: ShortcutDef): string {
	return getShortcutText(shortcut)
		.split("+")
		.map((token) => {
			const trimmed = token.trim();
			return MODIFIER_MAP[trimmed.toLowerCase()] ?? trimmed;
		})
		.join("+");
}

export function Shortcut({ shortcut }: ShortcutProps): ReactElement {
	return <>{getShortcutText(shortcut)}</>;
}
