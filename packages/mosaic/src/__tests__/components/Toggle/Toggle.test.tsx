import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import * as React from "react";
import { useState } from "react";
import Toggle from "@root/components/Toggle";

afterEach(cleanup);

const { getByRole, getByText } = screen;

const ToggleExample = ({
	disabled = false,
}: {
	disabled?: boolean;
}) => {
	const [isChecked, setIsChecked] = useState(false);

	const handleChange = async (checked: boolean) => {
		setIsChecked(checked);
	};

	return (
		<Toggle
			label="Label test"
			disabled={disabled}
			onChange={handleChange}
			checked={isChecked}
		/>
	);
};

describe("Toggle component", () => {
	it("should check the Toggle", () => {
		render(<ToggleExample />);
		const toggle = getByRole("switch") as HTMLInputElement;

		expect(getByText("Label test")).toBeTruthy();
		expect(toggle.checked).toEqual(false);

		fireEvent.click(toggle);
		expect(toggle.checked).toEqual(true);
	});

	it("should name the input directly and hide the duplicate visible text", () => {
		render(<ToggleExample />);

		const toggle = getByRole("switch", { name: "Label test" });

		expect(toggle).toHaveAttribute("aria-label", "Label test");
		expect(toggle).toHaveAttribute("role", "switch");
		expect(toggle.closest("label")).toBeNull();
		expect(getByText("Label test")).toHaveAttribute("aria-hidden", "true");
		expect(getByText("Label test").closest("label")).toBeNull();
	});

	it("should check the Toggle when the visible label is clicked", () => {
		render(<ToggleExample />);
		const toggle = getByRole("switch") as HTMLInputElement;

		fireEvent.click(getByText("Label test"));

		expect(toggle.checked).toEqual(true);
		expect(toggle).toHaveFocus();
	});

	it("should announce the provided id and keep disabled switches inert", () => {
		render(
			<Toggle
				id="featured-input"
				label="Featured"
				disabled
				checked={false}
			/>,
		);

		const toggle = getByRole("switch", { name: "Featured" }) as HTMLInputElement;

		expect(toggle).toHaveAttribute("id", "featured-input");
		expect(toggle.disabled).toBe(true);
		expect(toggle.checked).toBe(false);

		fireEvent.click(toggle);
		expect(toggle.checked).toBe(false);
	});

	it("should omit aria-label when applyLabelAsAriaLabel is false", () => {
		render(
			<Toggle
				id="featured-input"
				label="To the side"
				applyLabelAsAriaLabel={false}
				checked={false}
			/>,
		);

		const toggle = getByRole("switch");

		expect(toggle).not.toHaveAttribute("aria-label");
		expect(toggle).toHaveAttribute("id", "featured-input");
	});
});
