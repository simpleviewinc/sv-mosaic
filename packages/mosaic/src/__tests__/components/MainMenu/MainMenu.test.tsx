import { render, screen, within, cleanup, fireEvent } from "@testing-library/react";
import React, { act } from "react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import HomeIcon from "@mui/icons-material/Home";

import { MainMenu } from "@root/components/MainMenu";
import type { MainMenuItemRootDef, MainMenuProps } from "@root/components/MainMenu";
import testIds from "@root/utils/testIds";

afterEach(cleanup);

const landmarkItems: MainMenuItemRootDef[] = [
	{
		name: "home",
		label: "Home",
		mIcon: HomeIcon,
	},
	{
		name: "accounts",
		label: "Accounts",
		mIcon: HomeIcon,
		items: [
			{
				name: "accounts.list",
				label: "Account List",
			},
		],
	},
];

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

const groupedNestedItems: MainMenuItemRootDef[] = [
	{
		name: "home",
		label: "Home",
	},
	{
		name: "admin",
		label: "Admin",
		items: [
			{
				name: "admin.config",
				type: "group",
				label: "Configuration",
				items: [
					{
						name: "admin.config.fields",
						label: "Configurable Fields",
						items: [
							{ name: "admin.config.fields.accounts", label: "Accounts" },
							{ name: "admin.config.fields.contacts", label: "Contacts" },
						],
					},
					{ name: "admin.config.modules", label: "Modules" },
				],
			},
		],
	},
];

function createMenuHandlers(props: Partial<MainMenuProps> = {}) {
	const onClose = props.onClose ?? vi.fn();
	const onNav = props.onNav ?? vi.fn();
	const onVariantChange = props.onVariantChange ?? vi.fn();

	return { onClose, onNav, onVariantChange };
}

function renderMenu(props: Partial<MainMenuProps> = {}) {
	const handlers = createMenuHandlers(props);

	const renderResult = render(
		<MainMenu
			open
			variant="full"
			items={landmarkItems}
			active="home"
			{...handlers}
			{...props}
		/>,
	);

	return {
		...renderResult,
		...handlers,
	};
}

async function setup(props: Partial<MainMenuProps> = {}) {
	const handlers = createMenuHandlers(props);

	const renderResult = await act(async () => render(
		<MainMenu
			open
			variant="full"
			items={nestedItems}
			{...handlers}
			{...props}
		/>,
	));

	return {
		...renderResult,
		user: userEvent.setup(),
		...handlers,
	};
}

async function openNestedFlyout(user: ReturnType<typeof userEvent.setup>) {
	await user.click(screen.getByRole("button", { name: "Sitemap" }));
	expect(screen.getByTestId(testIds.MAIN_MENU_FLYOUT_TITLE)).toHaveTextContent("Sitemap");

	await user.click(screen.getByRole("button", { name: "Primary" }));
	expect(screen.getByTestId(testIds.MAIN_MENU_FLYOUT_TITLE)).toHaveTextContent("Primary");
}

describe("MainMenu landmark label", () => {
	it("labels the nav landmark as Main Navigation by default", () => {
		renderMenu();

		const nav = screen.getByRole("navigation", { name: "Main Navigation" });

		expect(nav).toHaveAttribute("aria-label", "Main Navigation");
	});

	it("uses a custom ariaLabel when supplied", () => {
		renderMenu({ ariaLabel: "Site administration" });

		expect(screen.getByRole("navigation", { name: "Site administration" })).toHaveAttribute(
			"aria-label",
			"Site administration",
		);
		expect(screen.queryByRole("navigation", { name: "Main Navigation" })).toBeNull();
	});

	it("falls back to Main Navigation when ariaLabel is empty or whitespace", () => {
		renderMenu({ ariaLabel: "   " });

		expect(screen.getByRole("navigation", { name: "Main Navigation" })).toHaveAttribute(
			"aria-label",
			"Main Navigation",
		);
	});

	it("keeps existing menu interaction after labeling the landmark", () => {
		const onNav = vi.fn();
		renderMenu({ onNav });

		fireEvent.click(screen.getByRole("button", { name: "Home" }));

		expect(onNav).toHaveBeenCalled();
		expect(onNav.mock.calls[0][0].item.name).toBe("home");
		expect(screen.getByRole("navigation", { name: "Main Navigation" })).toBeTruthy();
	});

	it("distinguishes MainMenu from another navigation landmark", () => {
		const handlers = createMenuHandlers();

		render(
			<>
				<nav aria-label="Footer links">
					<a href="#footer">Footer</a>
				</nav>
				<MainMenu
					open
					variant="full"
					items={landmarkItems}
					active="home"
					{...handlers}
				/>
			</>,
		);

		expect(screen.getByRole("navigation", { name: "Main Navigation" })).toBeTruthy();
		expect(screen.getByRole("navigation", { name: "Footer links" })).toBeTruthy();
	});
});

describe("MainMenu Escape and flyout navigation", () => {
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

	it("focuses the first actionable item inside a leading group after Escape pops a level", async () => {
		const { user } = await setup({ items: groupedNestedItems });

		await user.click(screen.getByRole("button", { name: "Admin" }));
		expect(screen.getByTestId(testIds.MAIN_MENU_FLYOUT_TITLE)).toHaveTextContent("Admin");

		await user.click(screen.getByRole("button", { name: "Configurable Fields" }));
		expect(screen.getByTestId(testIds.MAIN_MENU_FLYOUT_TITLE)).toHaveTextContent("Configurable Fields");

		await user.keyboard("{Escape}");

		const flyout = screen.getByTestId(testIds.MAIN_MENU_FLYOUT);
		expect(screen.getByTestId(testIds.MAIN_MENU_FLYOUT_TITLE)).toHaveTextContent("Admin");
		expect(within(flyout).getByRole("button", { name: "Configurable Fields" })).toHaveFocus();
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

	it("closes the hidden drawer on Escape when no flyout is open", async () => {
		const { user, onClose } = await setup({ variant: "hidden" });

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

	it("leaves Back and Close behaviour unchanged", async () => {
		const { user } = await setup();
		await openNestedFlyout(user);

		await user.click(screen.getByRole("button", { name: "Back" }));
		expect(screen.getByTestId(testIds.MAIN_MENU_FLYOUT_TITLE)).toHaveTextContent("Sitemap");

		await user.click(screen.getByRole("button", { name: "Primary" }));
		await user.click(screen.getByRole("button", { name: "Close" }));
		expect(screen.queryByTestId(testIds.MAIN_MENU_FLYOUT)).not.toBeInTheDocument();
	});

	it("closes the flyout when the backdrop is clicked", async () => {
		const { user } = await setup();
		await openNestedFlyout(user);

		const nav = screen.getByRole("navigation", { name: "Main Navigation" });
		const backdrop = nav.firstElementChild;
		expect(backdrop).toBeTruthy();
		expect(screen.getByTestId(testIds.MAIN_MENU_FLYOUT)).toBeInTheDocument();

		await user.click(backdrop as Element);

		expect(screen.queryByTestId(testIds.MAIN_MENU_FLYOUT)).not.toBeInTheDocument();
	});
});
