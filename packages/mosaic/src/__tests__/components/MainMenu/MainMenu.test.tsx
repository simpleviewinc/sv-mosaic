import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import * as React from "react";
import HomeIcon from "@mui/icons-material/Home";

import { MainMenu } from "@root/components/MainMenu";
import type { MainMenuItemRootDef } from "@root/components/MainMenu";

afterEach(cleanup);

const items: MainMenuItemRootDef[] = [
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

const renderMenu = (props: Partial<React.ComponentProps<typeof MainMenu>> = {}) => {
	const onNav = props.onNav ?? vi.fn();
	const onClose = props.onClose ?? vi.fn();
	const onVariantChange = props.onVariantChange ?? vi.fn();

	return render(
		<MainMenu
			open
			variant="full"
			items={items}
			active="home"
			onClose={onClose}
			onNav={onNav}
			onVariantChange={onVariantChange}
			{...props}
		/>,
	);
};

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
		render(
			<>
				<nav aria-label="Footer links">
					<a href="#footer">Footer</a>
				</nav>
				<MainMenu
					open
					variant="full"
					items={items}
					active="home"
					onClose={vi.fn()}
					onNav={vi.fn()}
					onVariantChange={vi.fn()}
				/>
			</>,
		);

		expect(screen.getByRole("navigation", { name: "Main Navigation" })).toBeTruthy();
		expect(screen.getByRole("navigation", { name: "Footer links" })).toBeTruthy();
	});
});
