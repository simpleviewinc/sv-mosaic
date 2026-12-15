import * as React from "react";
import type { ReactElement } from "react";
import { useState } from "react";
import { screen, cleanup, render, fireEvent } from "@testing-library/react";

// Components
import type { Item, SideNavArgs } from "@root/components/SideNav";
import SideNav from "@root/components/SideNav";
import HomeIcon from "@mui/icons-material/Home";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import FolderIcon from "@mui/icons-material/Folder";

afterEach(cleanup);

const addTaskMock = vi.fn();

export const SideNavExample = (): ReactElement => {
	const [content, setContent] = useState<JSX.Element>(<h1>Accounts Content</h1>);
	const [active, setActive] = useState("accounts");

	const onNav = (args: SideNavArgs) => {
		setActive(args.item.name);
		setContent(<h1>{`${args.item.label} Content`}</h1>);
	};

	const items: Item[][] = [
		[
			{
				label: "Home",
				name: "home",
				icon: HomeIcon,
			},
			{
				label: "Accounts",
				name: "accounts",
				icon: AccountCircleIcon,
				onNav: (args) => {
					setActive(args.item.name);
					setContent(<h1>Accounts Content</h1>);
				},
			},
		],
		[
			{
				label: "Assets",
				name: "assets",
				badge: "00",
				onNav: (args) => {
					setActive(args.item.name);
					setContent(<h1>Assets Content</h1>);
				},
			},
		],
		[
			{
				label: "Tasks",
				name: "tasks",
				badge: "10",
				icon: TaskAltIcon,
				onNav: (args) => {
					setActive(args.item.name);
					setContent(<h1>Tasks Content</h1>);
				},
				action: {
					icon: AddCircleOutlineIcon,
					onClick: () => addTaskMock(),
				},
			},
			{
				label: "Documents",
				name: "documents",
				badge: "5",
				icon: FolderIcon,
				onNav: (args) => {
					setActive(args.item.name);
					setContent(<h1>Documents Content</h1>);
				},
			},
		],
	];

	return (
		<div style={{ display: "flex" }}>
			<SideNav items={items} active={active} onNav={onNav} />
			<div>{content}</div>
		</div>
	);
};

const { getByText, getByTestId, getAllByTestId } = screen;

describe("SideNav component", () => {
	beforeEach(() => {
		render(<SideNavExample />);
	});

	it("should displays the items labels", () => {
		expect(getByText("Home"));
		expect(getByText("Accounts"));
		expect(getByText("Assets"));
		expect(getByText("Tasks"));
		expect(getByText("Documents"));
	});

	it("should provide an accessible navigation name when labeled", () => {
		render(<SideNav items={[[{ label: "Section", name: "section" }]]} label="Account sections" />);
		expect(screen.getByRole("navigation", { name: "Account sections" }));
	});

	it("should displays the Accounts content by default", () => {
		expect(getByText("Accounts Content"));
	});

	it("should displays the content selected", () => {
		fireEvent.click(getByText("Home"));
		expect(getByText("Home Content"));

		fireEvent.click(getByText("Accounts"));
		expect(getByText("Accounts Content"));

		fireEvent.click(getByText("Documents"));
		expect(getByText("Documents Content"));
	});

	it("should displays the items icons", () => {
		expect(getByTestId("HomeIcon"));
		expect(getByTestId("TaskAltIcon"));
		expect(getByTestId("AddCircleOutlineIcon"));
		expect(getByTestId("FolderIcon"));
	});

	it("should execute the action of the 'Tasks' item", () => {
		fireEvent.click(getByTestId("AddCircleOutlineIcon"));

		expect(addTaskMock).toHaveBeenCalled();
	});

	it("should show three actions since three lists of items are defined", () => {
		expect(getAllByTestId("section-wrapper").length).toBe(3);
	});

	it("should display the badge counters", () => {
		expect(getByText("00")).toBeDefined();
		expect(getByText("10")).toBeDefined();
		expect(getByText("5")).toBeDefined();
	});

	it("should set aria-current='true' only on the active item and update when selection changes", () => {
		const accountsButton = screen.getByRole("button", { name: "Accounts" });
		const homeButton = screen.getByRole("button", { name: "Home" });

		expect(accountsButton).toHaveAttribute("aria-current", "true");
		expect(homeButton).not.toHaveAttribute("aria-current");

		fireEvent.click(homeButton);

		expect(homeButton).toHaveAttribute("aria-current", "true");
		expect(accountsButton).not.toHaveAttribute("aria-current");
	});

	it("should render items with attrs.href as anchor links with aria-current when active", () => {
		render(
			<SideNav
				label="Sections"
				active="sec-1"
				items={[[
					{ label: "Section 1", name: "sec-1", attrs: { href: "#sec-1" } },
					{ label: "Section 2", name: "sec-2", attrs: { href: "#sec-2" } },
				]]}
			/>,
		);

		const nav = screen.getByRole("navigation", { name: "Sections" });
		const link1 = screen.getByRole("link", { name: "Section 1" });
		const link2 = screen.getByRole("link", { name: "Section 2" });

		expect(nav).toContainElement(link1);
		expect(link1).toHaveAttribute("href", "#sec-1");
		expect(link1).toHaveAttribute("aria-current", "true");
		expect(link2).toHaveAttribute("href", "#sec-2");
		expect(link2).not.toHaveAttribute("aria-current");
	});
});
