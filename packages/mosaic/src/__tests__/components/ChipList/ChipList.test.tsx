import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React, { act } from "react";

import type { ChipListProps } from "@root/components/ChipList";

import ChipList from "@root/components/ChipList";
import { mockOptions } from "@root/mock";
import testIds from "@root/utils/testIds";

async function setup(props: Partial<ChipListProps> = {}) {
	const renderResult = await act(() => render(
		<ChipList
			options={mockOptions}
			{...props}
		/>,
	));

	return {
		...renderResult,
		user: userEvent.setup(),
	};
}

describe(__dirname, () => {
	it("should render chips with title", async () => {
		await setup();

		expect(screen.getByText("Dog", { exact: true })).toBeInTheDocument();
		expect(screen.getByText("Cat", { exact: true })).toBeInTheDocument();
		expect(screen.getByText("Horse", { exact: true })).toBeInTheDocument();
	});

	it("should not throw an error when chips are undefined", async () => {
		expect(() => setup({
			options: undefined,
		})).not.toThrow();
	});

	it("should throw an error if a max initial chips number provided is less than 1", async () => {
		vi.spyOn(console, "error").mockImplementation(() => null);

		await expect(() => setup({
			maxInitialChips: 0,
		})).rejects.toThrow("ChipList `maxInitialChips` prop must be more than 0.");
	});

	it("should fire on delete handler with reduced chips when delete icon is clicked", async () => {
		const onDeleteMock = vi.fn();
		const { user } = await setup({
			onDelete: onDeleteMock,
			options: mockOptions.slice(0, 3),
		});

		const deleteIcon = screen.getAllByTestId(testIds.CHIP_DELETE_ICON);
		expect(deleteIcon).toHaveLength(3);
		const [firstDeleteIcon] = deleteIcon;
		await user.click(firstDeleteIcon);
		expect(onDeleteMock).toBeCalledWith(mockOptions.slice(1, 3));
	});

	it("should display all chips when show more button is clicked", async () => {
		const { user } = await setup();

		expect(screen.getAllByTestId(testIds.CHIP)).toHaveLength(8);
		const showMore = screen.getByRole("button", { name: "Show 23 More" });
		expect(showMore).toBeInTheDocument();
		await user.click(showMore);
		expect(screen.getAllByTestId(testIds.CHIP)).toHaveLength(31);
	});

	it("should display max chips when show less button is clicked", async () => {
		const { user } = await setup();

		expect(screen.getAllByTestId(testIds.CHIP)).toHaveLength(8);
		const showMore = screen.getByRole("button", { name: "Show 23 More" });
		expect(showMore).toBeInTheDocument();
		await user.click(showMore);
		expect(screen.getAllByTestId(testIds.CHIP)).toHaveLength(31);
		const showLess = screen.getByRole("button", { name: "Show Less" });
		expect(showLess).toBeInTheDocument();
		await user.click(showLess);
		expect(screen.getAllByTestId(testIds.CHIP)).toHaveLength(8);
	});

	it("should not set aria-selected on display-only chips", async () => {
		await setup({ options: mockOptions.slice(0, 3) });

		for (const chip of screen.getAllByTestId(testIds.CHIP)) {
			expect(chip).not.toHaveAttribute("aria-selected");
		}
	});

	it("should not set aria-selected on deletable chips and should name each delete button", async () => {
		await setup({
			onDelete: vi.fn(),
			options: mockOptions.slice(0, 3),
		});

		for (const chip of screen.getAllByTestId(testIds.CHIP)) {
			expect(chip).not.toHaveAttribute("aria-selected");
			expect(chip).not.toHaveAttribute("aria-pressed");
		}

		for (const option of mockOptions.slice(0, 3)) {
			expect(screen.getByRole("button", { name: `Remove ${option.label}` })).toBeInTheDocument();
		}
	});
});
