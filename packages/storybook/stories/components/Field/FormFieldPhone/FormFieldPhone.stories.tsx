import * as React from "react";
import type { ReactElement } from "react";
import { useMemo } from "react";
import type { FieldDef } from "#mosaic/components/Field";
import Form, { useForm } from "#mosaic/components/Form";
import { commonFieldControls, renderButtons } from "@utils";

export default {
	title: "FormFields/FormFieldPhone",
};

export const Playground = ({
	label,
	hideLabel,
	required,
	prepop,
	prepopData,
	disabled,
	instructionText,
	forceInstructionTooltip,
	helperText,
	provideSize,
	size,
	country,
	provideInternational,
	international,
}: typeof Playground.args): ReactElement => {
	const controller = useForm({ data: prepop ? prepopData : {} });
	const { state, handleSubmit } = controller;

	const fields = useMemo(
		(): FieldDef[] =>
			[
				{
					name: "phone",
					label,
					hideLabel,
					type: "phone",
					required,
					disabled,
					inputSettings: {
						country,
						international: provideInternational ? international : undefined,
					},
					helperText,
					size: provideSize ? size : undefined,
					instructionText,
					forceInstructionTooltip,
				},
			],
		[label, hideLabel, required, disabled, country, provideInternational, international, helperText, provideSize, size, instructionText, forceInstructionTooltip],
	);

	return (
		<>
			<Form
				{...controller}
				buttons={renderButtons(handleSubmit)}
				title="Phone Field"
				fields={fields}
			/>
			<pre>{JSON.stringify(state, null, "  ")}</pre>
		</>
	);
};

Playground.args = {
	...commonFieldControls.args({
		prepopData: {
			phone: "+15205302271",
		},
	}),
	provideSize: false,
	size: undefined,
	country: "",
	provideInternational: false,
	international: false,
};

Playground.argTypes = {
	...commonFieldControls.argTypes,
	provideSize: {
		name: "Provide Size",
	},
	size: {
		name: "Size",
		control: { type: "select" },
		options: ["xs", "sm", "md", "lg", "full"],
		if: { arg: "provideSize" },
	},
	country: {
		name: "Initial Country",
	},
	provideInternational: {
		name: "Provide International",
	},
	international: {
		name: "International",
		if: { arg: "provideInternational" },
	},
};

export const KitchenSink = (): ReactElement => {
	const controller = useForm();
	const { state, handleSubmit } = controller;

	const fields: FieldDef[] = useMemo(
		() =>
			[
				{
					name: "phone",
					label: "Regular example",
					type: "phone",
					required: false,
					disabled: false,
					helperText: "Helper text",
					instructionText: 'Default country code is "US"',
				},
				{
					name: "countryCode",
					label: "With a country code provided",
					type: "phone",
					required: false,
					disabled: false,
					inputSettings: {
						country: "AR",
					},
					helperText: "Helper text",
					instructionText: 'The country code of "AR" was provided',
				},
				{
					name: "international",
					label: "International formatting",
					type: "phone",
					required: false,
					disabled: false,
					inputSettings: {
						international: true,
					},
					helperText: "Helper text",
					instructionText: "Type a phone number to see the international format",
				},
			],
		[],
	);

	return (
		<>
			<pre>{JSON.stringify(state, null, "  ")}</pre>
			<Form
				{...controller}
				buttons={renderButtons(handleSubmit)}
				title="Form Title"
				description="Form description"
				fields={fields}
			/>
		</>
	);
};
