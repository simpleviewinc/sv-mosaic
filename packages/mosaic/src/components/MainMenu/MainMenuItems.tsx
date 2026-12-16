import React, { type RefObject } from "react";

import type { MainMenuItemDef, MainMenuItemRootDef } from "./MainMenuTypes";
import { MainMenuItem } from "./MainMenuItem";
import { MainMenuGroup } from "./MainMenuGroup";

interface MainMenuItems {
	items: (MainMenuItemRootDef | MainMenuItemDef)[];
	depth?: number;
	firstItemRef?: RefObject<HTMLElement | null>;
}

function getFirstFocusTargetName(items: (MainMenuItemRootDef | MainMenuItemDef)[]) {
	for (const item of items) {
		if (item.type === "group") {
			if (item.items?.length) {
				return item.name;
			}
			continue;
		}

		return item.name;
	}

	return undefined;
}

export function MainMenuItems({
	items,
	depth = 0,
	firstItemRef,
}: MainMenuItems) {
	const firstFocusTargetName = getFirstFocusTargetName(items);

	return (
		<>
			{items.map(item => item.type === "group" ? (
				<MainMenuGroup
					key={item.name}
					depth={depth}
					firstItemRef={item.name === firstFocusTargetName ? firstItemRef : undefined}
					{...item}
				/>
			) : (
				<MainMenuItem
					key={item.name}
					depth={depth}
					actionRef={item.name === firstFocusTargetName ? firstItemRef : undefined}
					{...item}
				/>
			))}
		</>
	);
}
