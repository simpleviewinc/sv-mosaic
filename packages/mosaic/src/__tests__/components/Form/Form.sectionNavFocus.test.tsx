import * as React from "react";
import { act, render, screen, cleanup, fireEvent, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Form, { useForm } from "@root/components/Form";
import type { SectionDef } from "@root/components/Form";
import type { FieldDef } from "@root/components/Field";

afterEach(cleanup);

const fields: FieldDef[] = [
	{
		name: "fieldA",
		label: "Field A",
		type: "text",
	},
	{
		name: "fieldB",
		label: "Field B",
		type: "text",
	},
];

const sections: SectionDef[] = [
	{
		id: "section-a",
		title: "Section A",
		description: "Description for section A",
		fields: [[["fieldA"]]],
	},
	{
		id: "section-b",
		title: "Section B",
		description: "Description for section B",
		collapsed: true,
		fields: [[["fieldB"]]],
	},
];

function TestForm() {
	const controller = useForm();

	return (
		<Form
			{...controller}
			title="Test Form"
			fields={fields}
			sections={sections}
		/>
	);
}

function getSectionToggle(title: string) {
	const heading = screen.getByRole("heading", { level: 3, name: title });
	const button = within(heading).getByRole("button", { name: title });
	return button;
}

/**
 * Finds the SideNav link for the given label, scoped to the nav
 * so it isn't confused with the section heading that shares the same text.
 */
function getNavLink(label: string) {
	const nav = screen.getByRole("navigation", { hidden: true });
	const link = within(nav).getByText(label).closest("a");

	if (!link) {
		throw new Error(`could not find a nav link for "${label}"`);
	}

	return link;
}

describe("Form section nav focus management", () => {
	it("uses the entire header, including its title, as the accordion button", async () => {
		const user = userEvent.setup();
		render(<TestForm />);

		const heading = screen.getByRole("heading", { level: 3, name: "Section A" });
		const toggle = getSectionToggle("Section A");
		expect(heading.children).toHaveLength(1);
		expect(heading.firstElementChild).toBe(toggle);
		expect(toggle).toHaveAttribute("type", "button");
		expect(toggle).toHaveAttribute("aria-expanded", "true");

		await user.click(within(toggle).getByText("Section A"));
		expect(toggle).toHaveAttribute("aria-expanded", "false");
		expect(toggle).toHaveAccessibleName("Section A");

		toggle.focus();
		await user.keyboard("{Enter}");
		expect(toggle).toHaveAttribute("aria-expanded", "true");
		await user.keyboard(" ");
		expect(toggle).toHaveAttribute("aria-expanded", "false");
	});

	it("keeps focus on the nav control before activation is the failing state we're fixing", () => {
		render(<TestForm />);

		const navLink = getNavLink("Section B");

		navLink.focus();
		expect(document.activeElement).toBe(navLink);
	});

	it("moves focus to the target section's header button when a section nav link is activated", () => {
		render(<TestForm />);

		const navLink = getNavLink("Section B");

		fireEvent.click(navLink);

		const heading = screen.getByRole("heading", { level: 3, name: "Section B" });

		expect(document.activeElement).toBe(getSectionToggle("Section B"));
		expect(heading.children).toHaveLength(1);
		expect(heading.firstElementChild).toBe(getSectionToggle("Section B"));

		// Focus actually left the nav control and landed in the section.
		expect(document.activeElement).not.toBe(navLink);
	});

	it("moves focus to the target section's header button when a section nav link is activated via the keyboard", async () => {
		const user = userEvent.setup();
		render(<TestForm />);

		const navLink = getNavLink("Section B");

		// The SideNav item is a real <a href>, so Enter is its native
		// activation key — pin the keyboard path, not just fireEvent.click.
		navLink.focus();
		expect(document.activeElement).toBe(navLink);

		await user.keyboard("{Enter}");

		expect(document.activeElement).toBe(getSectionToggle("Section B"));
		expect(document.activeElement).not.toBe(navLink);
	});

	it("renders section nav items as anchor links inside a list within a named navigation landmark", () => {
		render(<TestForm />);

		const nav = screen.getByRole("navigation", { hidden: true });
		expect(nav).toHaveAttribute("aria-label", "Form sections");
		const list = within(nav).getByRole("list", { hidden: true });
		const listItems = within(list).getAllByRole("listitem", { hidden: true });
		expect(listItems).toHaveLength(2);

		const linkA = getNavLink("Section A");
		const linkB = getNavLink("Section B");

		const hrefA = linkA.getAttribute("href");
		const hrefB = linkB.getAttribute("href");

		expect(hrefA).toMatch(/^#section-.*-section-a$/);
		expect(hrefB).toMatch(/^#section-.*-section-b$/);
		expect(document.getElementById(hrefA.slice(1))).toBeInTheDocument();
		expect(document.getElementById(hrefB.slice(1))).toBeInTheDocument();
	});

	it("updates aria-current='true' on the active section link on click and keyboard Enter", async () => {
		const user = userEvent.setup();
		render(<TestForm />);

		const linkA = getNavLink("Section A");
		const linkB = getNavLink("Section B");

		expect(linkA).not.toHaveAttribute("aria-current");
		expect(linkB).not.toHaveAttribute("aria-current");

		fireEvent.click(linkA);
		expect(linkA).toHaveAttribute("aria-current", "true");
		expect(linkB).not.toHaveAttribute("aria-current");

		linkB.focus();
		await user.keyboard("{Enter}");
		expect(linkB).toHaveAttribute("aria-current", "true");
		expect(linkA).not.toHaveAttribute("aria-current");
	});

	it("updates aria-current='true' when scroll-spy changes the active section", () => {
		let intersectionCallback: IntersectionObserverCallback | undefined;
		const OriginalIntersectionObserver = window.IntersectionObserver;

		class MockIntersectionObserver implements IntersectionObserver {
			readonly root = null;
			readonly rootMargin = "0px";
			readonly thresholds = [0, 0.1, 1];
			constructor(cb: IntersectionObserverCallback) {
				intersectionCallback = cb;
			}
			observe = vi.fn();
			unobserve = vi.fn();
			disconnect = vi.fn();
			takeRecords = vi.fn(() => []);
		}

		window.IntersectionObserver = MockIntersectionObserver;

		try {
			render(<TestForm />);

			const linkA = getNavLink("Section A");
			const linkB = getNavLink("Section B");
			const sectionA = document.getElementById(linkA.getAttribute("href").slice(1));
			const sectionB = document.getElementById(linkB.getAttribute("href").slice(1));

			expect(intersectionCallback).toBeDefined();

			act(() => {
				intersectionCallback(
					[
						{ target: sectionA, intersectionRatio: 0.8 } as IntersectionObserverEntry,
						{ target: sectionB, intersectionRatio: 0 } as IntersectionObserverEntry,
					],
					{} as IntersectionObserver,
				);
			});

			expect(linkA).toHaveAttribute("aria-current", "true");
			expect(linkB).not.toHaveAttribute("aria-current");

			act(() => {
				intersectionCallback(
					[
						{ target: sectionA, intersectionRatio: 0 } as IntersectionObserverEntry,
						{ target: sectionB, intersectionRatio: 0.8 } as IntersectionObserverEntry,
					],
					{} as IntersectionObserver,
				);
			});

			expect(linkB).toHaveAttribute("aria-current", "true");
			expect(linkA).not.toHaveAttribute("aria-current");
		} finally {
			window.IntersectionObserver = OriginalIntersectionObserver;
		}
	});

	it("expands a collapsed section before moving focus to its header button", async () => {
		const user = userEvent.setup();
		render(<TestForm />);

		expect(getSectionToggle("Section B")).toHaveAttribute("aria-expanded", "false");

		const navLink = getNavLink("Section B");
		navLink.focus();
		await user.keyboard("{Enter}");

		expect(getSectionToggle("Section B")).toHaveAttribute("aria-expanded", "true");
		expect(document.activeElement).toBe(getSectionToggle("Section B"));

		await user.tab();
		expect(document.activeElement).toBe(screen.getByRole("textbox", { name: "Field B" }));
	});

	it("moves focus to a different header button for each section, matching the activated link", () => {
		render(<TestForm />);

		fireEvent.click(getNavLink("Section A"));
		expect(document.activeElement).toBe(getSectionToggle("Section A"));

		fireEvent.click(getNavLink("Section B"));
		expect(document.activeElement).toBe(getSectionToggle("Section B"));
	});

	it("does not submit the form when a section nav link is activated with Enter", async () => {
		const user = userEvent.setup();
		const onSubmit = vi.fn();

		function TestFormWithSubmit() {
			const controller = useForm();

			return (
				<Form
					{...controller}
					title="Test Form"
					fields={fields}
					sections={sections}
					onSubmit={onSubmit}
				/>
			);
		}

		render(<TestFormWithSubmit />);

		const navLink = getNavLink("Section B");
		navLink.focus();
		await user.keyboard("{Enter}");

		expect(document.activeElement).toBe(getSectionToggle("Section B"));
		expect(navLink.tagName).toBe("A");
		expect(onSubmit).not.toHaveBeenCalled();

		await user.keyboard("{Enter}");
		expect(getSectionToggle("Section B")).toHaveAttribute("aria-expanded", "false");
		expect(onSubmit).not.toHaveBeenCalled();
	});

	it("wires each section's aria-controls to its own real, unique content id instead of the hardcoded placeholder", () => {
		render(<TestForm />);

		const headingA = getSectionToggle("Section A");
		const headingB = getSectionToggle("Section B");

		const controlsA = headingA.getAttribute("aria-controls");
		const controlsB = headingB.getAttribute("aria-controls");

		expect(controlsA).toBeTruthy();
		expect(controlsB).toBeTruthy();
		expect(controlsA).not.toBe("panel1a-content");
		expect(controlsB).not.toBe("panel1a-content");
		expect(controlsA).not.toBe(controlsB);

		expect(document.getElementById(controlsA)).toHaveTextContent("Description for section A");
		expect(document.getElementById(controlsB)).toHaveTextContent("Description for section B");
	});
});
