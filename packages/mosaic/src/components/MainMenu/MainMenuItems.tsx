import React, { type RefObject } from "react";

import type { MainMenuItemDef, MainMenuItemRootDef } from "./MainMenuTypes";
import { MainMenuItem } from "./MainMenuItem";
import { MainMenuGroup } from "./MainMenuGroup";

interface MainMenuItems {
	items: (MainMenuItemRootDef | MainMenuItemDef)[];
	depth?: number;
	firstItemRef?: RefObject<HTMLButtonElement | null>;
}

export function MainMenuItems({
	items,
	depth = 0,
	firstItemRef,
}: MainMenuItems) {
	const firstActionableName = items.find((item) => item.type !== "group")?.name;

	return (
		<>
			{items.map(item => item.type === "group" ? (
				<MainMenuGroup
					key={item.name}
					depth={depth}
					{...item}
				/>
			) : (
				<MainMenuItem
					key={item.name}
					depth={depth}
					actionRef={item.name === firstActionableName ? firstItemRef : undefined}
					{...item}
				/>
			))}
		</>
	);
}
