import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Settings from "@mui/icons-material/Settings";
import Apps from "@mui/icons-material/Apps";
import ExitToApp from "@mui/icons-material/ExitToApp";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import Close from "@mui/icons-material/Close";
import type { MainMenuItemRootDef, MainMenuPop, MainMenuContextState } from "./MainMenuTypes";
import { type MainMenuProps, type MainMenuPush, type MainMenuStackPanel } from "./MainMenuTypes";
import { RootList, StyledBackdrop, StyledGroupHeader, StyledMainMenu, StyledMainMenuBottom, StyledMainMenuPanel, StyledMenuFloat, StyledPanelClose } from "./MainMenu.styled";
import { MainMenuItems } from "./MainMenuItems";
import { MainMenuContext } from "./MainMenuContext";
import { MainMenuFlyout } from "./MainMenuFlyout";

export function MainMenuPrimary({
	items,
	active,
	onNav,
	variant,
	onVariantChange,
	zIndex,
	onClose,
	ariaLabel,
}: MainMenuProps) {
	const [stack, setStack] = useState<MainMenuStackPanel[]>([]);
	const currentPanel = stack[stack.length - 1];
	const collapsed = variant === "icons_only";
	const isMobileVariant = variant === "mobile";
	const hidden = variant === "hidden" || isMobileVariant;
	const resolvedAriaLabel = ariaLabel?.trim() || "Main Navigation";
	const focusAfterPopRef = useRef(false);
	const flyoutRef = useRef<HTMLDivElement>(null);
	const firstItemRef = useRef<HTMLButtonElement>(null);

	const [topItems, bottomItems] = useMemo<MainMenuItemRootDef[][]>(() => {
		const topItems: MainMenuItemRootDef[] = [];
		const bottomItems: MainMenuItemRootDef[] = [];

		for (const item of items) {
			if (item.pinned === "bottom") {
				bottomItems.push(item);
			} else {
				topItems.push(item);
			}
		}

		if (variant !== "mobile") {
			bottomItems.push({
				name: "__mos_menu_display",
				label: "Menu Display",
				mIcon: Settings,
				items: [
					{
						name: "__mos_menu_display.full",
						label: "Full",
						onNav: () => onVariantChange("full"),
						mIcon: ExitToApp,
						isActive: variant === "full",
					},
					{
						name: "__mos_menu_display.icons_only",
						label: "Icons Only",
						onNav: () => onVariantChange("icons_only"),
						mIcon: Apps,
						isActive: variant === "icons_only",
					},
					{
						name: "__mos_menu_display.hidden",
						label: "Hidden",
						onNav: () => onVariantChange("hidden"),
						mIcon: VisibilityOff,
						isActive: variant === "hidden",
					},
				],
			});
		}

		return [topItems, bottomItems];
	}, [items, onVariantChange, variant]);

	const push = useCallback<MainMenuPush>(({ index, items, parent }) => {
		setStack((current) => [
			...current.slice(0, index),
			{ items, parent },
		]);
	}, []);

	const pop = useCallback<MainMenuPop>(() => {
		focusAfterPopRef.current = true;
		setStack((current) => current.slice(0, current.length - 1));
	}, []);

	const clearStack = useCallback(() => setStack([]), []);

	useLayoutEffect(() => {
		if (!focusAfterPopRef.current) {
			return;
		}

		focusAfterPopRef.current = false;

		// Prefer the first menu item in the remaining panel; fall back to the flyout root.
		(firstItemRef.current ?? flyoutRef.current)?.focus();
	}, [stack]);

	useEffect(() => {
		const closeOnEscape = ({ key, repeat }: KeyboardEvent) => {
			if (key !== "Escape" || repeat) {
				return;
			}

			// Mobile Back clears the flyout stack; Escape matches that.
			// Drawer Escape is disabled so we close the drawer only at root.
			if (isMobileVariant) {
				if (stack.length > 0) {
					clearStack();
				} else {
					onClose?.();
				}
				return;
			}

			// Desktop: Escape matches Back (pop one level) when Back is available.
			if (stack.length > 1) {
				pop();
				return;
			}

			if (stack.length === 1) {
				clearStack();
				return;
			}

			// Drawer variants (hidden): close the drawer when no flyout is open.
			if (hidden) {
				onClose?.();
			}
		};

		window.document.addEventListener("keydown", closeOnEscape);
		return () => window.document.removeEventListener("keydown", closeOnEscape);
	}, [clearStack, hidden, isMobileVariant, onClose, pop, stack.length]);

	const mainMenuContextState = useMemo<MainMenuContextState>(() => ({
		push,
		clearStack,
		active,
		onNav,
		collapsed,
		hidden,
		isMobileVariant,
		onClose,
	}), [push, clearStack, active, onNav, collapsed, hidden, isMobileVariant, onClose]);

	return (
		<MainMenuContext.Provider value={mainMenuContextState}>
			<StyledMainMenu
				$collapsed={collapsed}
				$hidden={hidden}
				$zIndex={zIndex}
				aria-label={resolvedAriaLabel}
			>
				{currentPanel && !hidden && (
					<StyledBackdrop onClick={clearStack} />
				)}
				<StyledMenuFloat $hidden={hidden}>
					{(!isMobileVariant || !currentPanel) && (
						<StyledMainMenuPanel
							$rootPanel
							$collapsed={collapsed}
						>
							{hidden && (
								<StyledGroupHeader>
									<StyledPanelClose
										variant="text"
										mIcon={Close}
										size="small"
										onClick={onClose}
										tooltip="Close"
									/>
								</StyledGroupHeader>
							)}
							<RootList>
								<MainMenuItems items={topItems} />
							</RootList>
							<StyledMainMenuBottom>
								<RootList>
									<MainMenuItems items={bottomItems} />
								</RootList>
							</StyledMainMenuBottom>
						</StyledMainMenuPanel>
					)}
					{currentPanel && (
						<MainMenuFlyout
							ref={flyoutRef}
							firstItemRef={firstItemRef}
							items={currentPanel.items}
							title={currentPanel.parent.label}
							depth={stack.length}
							onBack={isMobileVariant ? clearStack : stack.length > 1 ? pop : undefined}
						/>
					)}
				</StyledMenuFloat>
			</StyledMainMenu>
		</MainMenuContext.Provider>
	);
}
