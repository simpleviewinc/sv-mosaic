import { render, screen, within, fireEvent } from "@testing-library/react";
import React, { act } from "react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";

import { MainMenu } from "@root/components/MainMenu";
import type { MainMenuItemRootDef, MainMenuProps } from "@root/components/MainMenu";
import testIds from "@root/utils/testIds";

const nestedItems: MainMenuItemRootDef[] = [
	{
		name: "home",
		label: "Home",
	},
	{
		name: "sitemap",
		label: "Sitemap",
		items: [
			{
				name: "sitemap.primary",
				label: "Primary",
				items: [
					{ name: "sitemap.primary.main", label: "Main Navigation" },
					{ name: "sitemap.primary.secondary", label: "Secondary Navigation" },
				],
			},
			{
				name: "sitemap.dutch",
				label: "Dutch",
			},
		],
	},
];

async function setup(props: Partial<MainMenuProps> = {}) {
	const onClose = vi.fn();
	const onNav = vi.fn();
	const onVariantChange = vi.fn();

	const renderResult = await act(async () => render(
		<MainMenu
			open
			variant="full"
			items={nestedItems}
			onClose={onClose}
			onNav={onNav}
			onVariantChange={onVariantChange}
			{...props}
		/>,
	));

	return {
		...renderResult,
		user: userEvent.setup(),
		onClose,
		onNav,
		onVariantChange,
	};
}

async function openNestedFlyout(user: ReturnType<typeof userEvent.setup>) {
	await user.click(screen.getByRole("button", { name: "Sitemap" }));
	expect(screen.getByTestId(testIds.MAIN_MENU_FLYOUT_TITLE)).toHaveTextContent("Sitemap");

	await user.click(screen.getByRole("button", { name: "Primary" }));
	expect(screen.getByTestId(testIds.MAIN_MENU_FLYOUT_TITLE)).toHaveTextContent("Primary");
}

describe(__dirname, () => {
	it("pops one desktop level on Escape when Back is available", async () => {
		const { user } = await setup();
		await openNestedFlyout(user);

		await user.keyboard("{Escape}");

		expect(screen.getByTestId(testIds.MAIN_MENU_FLYOUT)).toBeInTheDocument();
		expect(screen.getByTestId(testIds.MAIN_MENU_FLYOUT_TITLE)).toHaveTextContent("Sitemap");
		expect(screen.getByRole("button", { name: "Primary" })).toBeInTheDocument();
		expect(screen.queryByRole("button", { name: "Main Navigation" })).not.toBeInTheDocument();
	});

	it("pops one level per Escape until the first-level flyout closes", async () => {
		const { user } = await setup();
		await openNestedFlyout(user);

		await user.keyboard("{Escape}");
		expect(screen.getByTestId(testIds.MAIN_MENU_FLYOUT_TITLE)).toHaveTextContent("Sitemap");

		await user.keyboard("{Escape}");
		expect(screen.queryByTestId(testIds.MAIN_MENU_FLYOUT)).not.toBeInTheDocument();
	});

	it("returns focus to the opener after Escape closes a first-level flyout", async () => {
		const { user } = await setup();

		const opener = screen.getByRole("button", { name: "Sitemap" });
		await user.click(opener);
		expect(screen.getByTestId(testIds.MAIN_MENU_FLYOUT_TITLE)).toHaveTextContent("Sitemap");

		await user.keyboard("{Escape}");

		expect(screen.queryByTestId(testIds.MAIN_MENU_FLYOUT)).not.toBeInTheDocument();
		expect(opener).toHaveFocus();
	});

	it("keeps focus on an actionable control in the remaining flyout after Escape pops a level", async () => {
		const { user } = await setup();
		await openNestedFlyout(user);

		await user.keyboard("{Escape}");

		const flyout = screen.getByTestId(testIds.MAIN_MENU_FLYOUT);
		expect(flyout).toBeInTheDocument();
		expect(document.activeElement).not.toBe(document.body);
		expect(flyout.contains(document.activeElement)).toBe(true);
		expect(within(flyout).getByRole("button", { name: "Primary" })).toHaveFocus();
	});

	it("clears the stack on Escape in the mobile variant without closing the drawer", async () => {
		const { user, onClose } = await setup({ variant: "mobile" });

		await user.click(screen.getByRole("button", { name: "Sitemap" }));
		await user.click(screen.getByRole("button", { name: "Primary" }));
		expect(screen.getByTestId(testIds.MAIN_MENU_FLYOUT_TITLE)).toHaveTextContent("Primary");

		await user.keyboard("{Escape}");

		expect(screen.queryByTestId(testIds.MAIN_MENU_FLYOUT)).not.toBeInTheDocument();
		expect(screen.getByRole("button", { name: "Sitemap" })).toBeInTheDocument();
		expect(onClose).not.toHaveBeenCalled();
	});

	it("closes the mobile drawer on Escape when no flyout is open", async () => {
		const { user, onClose } = await setup({ variant: "mobile" });

		await user.keyboard("{Escape}");

		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it("ignores repeated Escape keydown events", async () => {
		const { user } = await setup();
		await openNestedFlyout(user);

		await act(async () => {
			fireEvent.keyDown(document, { key: "Escape", repeat: true });
		});

		expect(screen.getByTestId(testIds.MAIN_MENU_FLYOUT_TITLE)).toHaveTextContent("Primary");

		await user.keyboard("{Escape}");
		expect(screen.getByTestId(testIds.MAIN_MENU_FLYOUT_TITLE)).toHaveTextContent("Sitemap");
	});

	it("leaves Back, Close, and backdrop behaviour unchanged", async () => {
		const { user } = await setup();
		await openNestedFlyout(user);

		await user.click(screen.getByRole("button", { name: "Back" }));
		expect(screen.getByTestId(testIds.MAIN_MENU_FLYOUT_TITLE)).toHaveTextContent("Sitemap");

		await user.click(screen.getByRole("button", { name: "Primary" }));
		await user.click(screen.getByRole("button", { name: "Close" }));
		expect(screen.queryByTestId(testIds.MAIN_MENU_FLYOUT)).not.toBeInTheDocument();
	});
});
