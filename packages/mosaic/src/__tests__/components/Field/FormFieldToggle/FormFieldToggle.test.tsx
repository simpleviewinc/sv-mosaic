import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import * as React from "react";
import { useState } from "react";
import FormFieldToggle from "@root/components/Field/FormFieldToggle";
import FieldWrapper from "@root/components/FieldWrapper/FieldWrapper";

afterEach(cleanup);

const { getByRole, getByText } = screen;

const FormFieldToggleExample = ({
	disabled = false,
	id = "toggle-input",
	label = "Field label",
	toggleLabel = "Toggle switch label",
	hideLabel,
}: {
	disabled?: boolean;
	id?: string;
	label?: string;
	toggleLabel?: string;
	hideLabel?: boolean;
}) => {
	const [isChecked, setIsChecked] = useState(false);

	const handleChange = async (value) => {
		setIsChecked(value);
	};

	const fieldDef = {
		label,
		type: "toggle" as const,
		name: "toggle",
		hideLabel,
		inputSettings: {
			toggleLabel,
		},
	};

	return (
		<FieldWrapper fieldDef={fieldDef} value={isChecked}>
			<FormFieldToggle
				fieldDef={fieldDef}
				disabled={disabled}
				onChange={handleChange}
				value={isChecked}
				id={id}
			/>
		</FieldWrapper>
	);
};

describe("FormFieldToggle component", () => {
	it("should check the FormFieldToggle", () => {
		render(<FormFieldToggleExample />);

		const toggle = getByRole("switch") as HTMLInputElement;

		expect(toggle.checked).toEqual(false);

		fireEvent.click(toggle);

		expect(toggle.checked).toEqual(true);
	});

	it("should contain the disabled attribute", () => {
		render(<FormFieldToggleExample disabled />);

		const toggle = getByRole("switch") as HTMLInputElement;

		expect(toggle.disabled).toBeTruthy();
	});

	it("should display the toggle switch label", () => {
		render(<FormFieldToggleExample />);

		expect(getByText("Toggle switch label")).toBeTruthy();
	});

	it("should associate the field label with the switch and use the field name", () => {
		render(<FormFieldToggleExample />);

		const toggle = getByRole("switch", { name: "Field label" }) as HTMLInputElement;

		expect(toggle).toHaveAttribute("id", "toggle-input");
		expect(toggle).toHaveAttribute("role", "switch");
		expect(toggle).not.toHaveAttribute("aria-label");
		expect(getByText("Field label").closest("label")).toHaveAttribute("for", "toggle-input");
	});

	it("should default the switch id from the field name when id is omitted", () => {
		const fieldDef = {
			label: "Field label",
			type: "toggle" as const,
			name: "toggle",
			inputSettings: {
				toggleLabel: "Toggle switch label",
			},
		};

		render(
			<FieldWrapper fieldDef={fieldDef} value={false}>
				<FormFieldToggle fieldDef={fieldDef} value={false} />
			</FieldWrapper>,
		);

		const toggle = getByRole("switch", { name: "Field label" }) as HTMLInputElement;

		expect(toggle).toHaveAttribute("id", "toggle-input");
		expect(toggle).not.toHaveAttribute("aria-label");
		expect(getByText("Field label").closest("label")).toHaveAttribute("for", "toggle-input");
	});

	it("should toggle when the field label is clicked", () => {
		render(<FormFieldToggleExample />);

		const toggle = getByRole("switch") as HTMLInputElement;

		fireEvent.click(getByText("Field label"));

		expect(toggle.checked).toEqual(true);
	});

	it("should name the switch from the toggle label when the field label is hidden", () => {
		render(
			<FormFieldToggleExample
				hideLabel
				toggleLabel="Featured"
			/>,
		);

		const toggle = getByRole("switch", { name: "Featured" });

		expect(toggle).toHaveAttribute("aria-label", "Featured");
	});

	it("should keep each field label operating only its own switch", () => {
		const MultiToggleExample = () => {
			const [featured, setFeatured] = useState(false);
			const [archived, setArchived] = useState(false);

			const featuredDef = {
				label: "Featured",
				type: "toggle" as const,
				name: "featured",
				inputSettings: { toggleLabel: "On" },
			};
			const archivedDef = {
				label: "Archived",
				type: "toggle" as const,
				name: "archived",
				inputSettings: { toggleLabel: "On" },
			};

			return (
				<>
					<FieldWrapper fieldDef={featuredDef} value={featured}>
						<FormFieldToggle
							fieldDef={featuredDef}
							onChange={async (value) => setFeatured(value)}
							value={featured}
							id="featured-input"
						/>
					</FieldWrapper>
					<FieldWrapper fieldDef={archivedDef} value={archived}>
						<FormFieldToggle
							fieldDef={archivedDef}
							onChange={async (value) => setArchived(value)}
							value={archived}
							id="archived-input"
						/>
					</FieldWrapper>
				</>
			);
		};

		render(<MultiToggleExample />);

		const featured = getByRole("switch", { name: "Featured" }) as HTMLInputElement;
		const archived = getByRole("switch", { name: "Archived" }) as HTMLInputElement;

		fireEvent.click(getByText("Featured"));

		expect(featured.checked).toEqual(true);
		expect(archived.checked).toEqual(false);
	});
});
