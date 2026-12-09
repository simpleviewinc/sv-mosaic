import type { ReactElement } from "react";

import React from "react";

import type { ShortcutDef } from "../FormFieldTextEditorTypes";

interface ShortcutProps {
	shortcut: ShortcutDef;
}

export function getShortcutText(shortcut: ShortcutDef): string {
	const isMac = window.navigator.userAgent.toUpperCase().includes("MAC");
	return isMac ? shortcut.mac : shortcut.pc;
}

export function Shortcut({ shortcut }: ShortcutProps): ReactElement {
	return <>{getShortcutText(shortcut)}</>;
}
