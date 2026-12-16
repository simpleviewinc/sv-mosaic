import React, { type RefObject } from "react";
import type { MainMenuItemDef } from "./MainMenuTypes";
import { MainMenuItems } from "./MainMenuItems";
import { StyledGroupHeader, StyledIcon, StyledLabel, StyledList } from "./MainMenu.styled";
import { useMainMenu } from "./MainMenuContext";

interface MainMenuGroupProps extends MainMenuItemDef {
	depth?: number;
	firstItemRef?: RefObject<HTMLElement | null>;
}

export function MainMenuGroup({
	label,
	items,
	mIcon: Icon = null,
	depth,
	firstItemRef,
}: MainMenuGroupProps) {
	const { collapsed } = useMainMenu();

	return (
		<li>
			<StyledGroupHeader $collapsed={collapsed}>
				{Icon && (
					<StyledIcon>
						<Icon />
					</StyledIcon>
				)}
				<StyledLabel $invisible={!depth && collapsed}>
					{label}
				</StyledLabel>
			</StyledGroupHeader>
			<StyledList>
				<MainMenuItems
					items={items}
					depth={depth}
					firstItemRef={firstItemRef}
				/>
			</StyledList>
		</li>
	);
}
