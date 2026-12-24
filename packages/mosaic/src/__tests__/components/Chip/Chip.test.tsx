import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React, { act } from "react";

import type { ChipsProps } from "@root/components/Chip";

import Chip from "@root/components/Chip";
import testIds from "@root/utils/testIds";

async function setup(props: Partial<ChipsProps> = {}) {
	const renderResult = await act(() => render(
		<Chip
			label="My Chip"
			{...props}
		/>,
	));

	return {
		...renderResult,
		user: userEvent.setup(),
	};
}

describe(__dirname, () => {
	it("should render a chip with title", async () => {
		await setup();

		const chip = screen.queryByText("My Chip");

		expect(chip).toBeInTheDocument();
		expect(chip.parentNode).toHaveAttribute("title", "My Chip");
	});

	it("should render a deletable chip", async () => {
		const onDeleteMock = vi.fn();

		await setup({ onDelete: onDeleteMock });

		expect(screen.queryByText("My Chip")).toBeInTheDocument();
		expect(screen.queryByTestId(testIds.CHIP_DELETE_ICON)).toBeInTheDocument();

		// TODO: assert background colour when we've migrated to emotion
	});

	it("should render the correct background for a deletable disabled chip", async () => {
		const onDeleteMock = vi.fn();

		await setup({ onDelete: onDeleteMock, disabled: true });

		// TODO: assert background colour when we've migrated to emotion
	});

	it("should render the correct background for a selected chip", async () => {
		await setup({ selected: true });

		// TODO: assert background colour when we've migrated to emotion
	});

	it("should render the correct background for a clickable chip", async () => {
		const onClickMock = vi.fn();

		await setup({ onClick: onClickMock });

		// TODO: assert background colour when we've migrated to emotion
	});

	it("should render the correct background for a selected, clickable chip", async () => {
		const onClickMock = vi.fn();

		await setup({ selected: true, onClick: onClickMock });

		// TODO: assert background colour when we've migrated to emotion
	});

	it("should render the correct background for a selected, disabled chip", async () => {
		await setup({ selected: true, disabled: true });

		// TODO: assert background colour when we've migrated to emotion
	});

	it("should not set aria-selected or aria-pressed on a display-only chip", async () => {
		await setup();

		const chip = screen.getByTestId(testIds.CHIP);
		expect(chip).not.toHaveAttribute("aria-selected");
		expect(chip).not.toHaveAttribute("aria-pressed");
	});

	it("should not set aria-selected or aria-pressed on a deletable non-clickable chip and should name the delete button", async () => {
		await setup({ onDelete: vi.fn() });

		const chip = screen.getByTestId(testIds.CHIP);
		expect(chip).not.toHaveAttribute("aria-selected");
		expect(chip).not.toHaveAttribute("aria-pressed");
		expect(screen.getByRole("button", { name: "Remove My Chip" })).toBeInTheDocument();
	});

	it("should set aria-pressed=false and omit aria-selected on an unselected clickable chip", async () => {
		await setup({ onClick: vi.fn() });

		const chip = screen.getByRole("button", { name: "My Chip" });
		expect(chip).toHaveAttribute("aria-pressed", "false");
		expect(chip).not.toHaveAttribute("aria-selected");
	});

	it("should set aria-pressed=true and omit aria-selected on a selected clickable chip", async () => {
		await setup({ onClick: vi.fn(), selected: true });

		const chip = screen.getByRole("button", { name: "My Chip" });
		expect(chip).toHaveAttribute("aria-pressed", "true");
		expect(chip).not.toHaveAttribute("aria-selected");
	});

	it("should announce selected via visually hidden text and omit aria-selected on an explicitly selected display-only chip", async () => {
		await setup({ selected: true });

		const chip = screen.getByTestId(testIds.CHIP);
		expect(chip).not.toHaveAttribute("aria-selected");
		expect(chip).not.toHaveAttribute("aria-pressed");
		expect(chip).toHaveTextContent("My Chip, selected");
	});

	it("should keep the visually hidden selected text in the inline flow, next to the label", async () => {
		await setup({ selected: true });

		const hiddenText = screen.getByText(", selected");
		expect(hiddenText).toHaveStyle({ display: "inline-block" });
		expect(hiddenText).not.toHaveStyle({ position: "absolute" });
		expect(hiddenText.previousElementSibling).toHaveTextContent(/^My Chip$/);
	});

	it("should keep aria-selected and omit aria-pressed when role is option", async () => {
		await setup({ onClick: vi.fn(), role: "option", selected: true });

		const chip = screen.getByRole("option", { name: "My Chip" });
		expect(chip).toHaveAttribute("aria-selected", "true");
		expect(chip).not.toHaveAttribute("aria-pressed");
	});
});
