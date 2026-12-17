import * as React from "react";
import type { ReactElement } from "react";
import { useState, useMemo } from "react";

// Utils
import type { SectionDef } from "#mosaic/components/Form";
import { useForm } from "#mosaic/components/Form";

// Components
import Form from "#mosaic/components/Form";
import type { ButtonProps } from "#mosaic/components/Button";
import Button from "#mosaic/components/Button";
import Drawer from "#mosaic/components/Drawer";

// Types
import type { FieldDef } from "#mosaic/components/Field";

import theme, { BREAKPOINTS } from "#mosaic/theme";
import uniqueId from "lodash/uniqueId";
import { Sizes } from "#mosaic/theme";
import { getOptionsCountries, getOptionsStates } from "#mosaic/mock";
import styled from "styled-components";
import AddCircleOutline from "@mui/icons-material/AddCircleOutline";
import { validateEmail } from "#mosaic/utils/form";

export default {
	title: "Components/Form",
};

const baseTextField = {
	type: "text",
	instructionText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras venenatis arcu sed rutrum maximus.",
	required: true,
	inputSettings: {
		maxCharacters: 20,
	},
};

const baseAddressField = {
	type: "address",
	required: true,
	inputSettings: {
		getOptionsCountries: getOptionsCountries,
		getOptionsStates: getOptionsStates,
	},
};

const baseMapCoordinatesField = {
	type: "mapCoordinates",
	instructionText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras venenatis arcu sed rutrum maximus.",
	inputSettings: {},
};

const Heading = styled.h2`
	font-size: 26px;
	font-weight: ${theme.weight.regular};
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
	color: ${theme.color.gray[600]};
	margin: 8px -12px 0;
	display: flex;
	align-items: center;

	&::after{
		content: " ";
		flex-grow: 1;
		border-top: 1px solid ${theme.color.gray[100]};
		margin-left: 16px;
		margin-top: 4px;
	}
`;

const sections: SectionDef[] = [
	{
		title: "Text field sizes",
		description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras venenatis arcu sed rutrum maximus.",
		fields: [
			[["text-xs"]],
			[["text-sm"]],
			[["text-md"]],
			[["text-lg"]],
		],
	},
	{
		title: "Fields with grid layout",
		fields: [
			[["firstName"], ["lastName"], ["dob"]],
			[["profilePicture"], ["biography"], []],
			[["homeAddress"], ["workAddress"], ["altAddress"]],
			[["petsHeading"]],
			[["favouritePet", "firstPet", "desiredPet"]],
			[["destinationsHeading"]],
			[["whereToGo"]],
			[["availableStart"], ["availableEnd"]],
			[["novaScotia"], ["eiffelTower"], ["lochNessMonster"]],
		],
	},
];

const options = {
	default: `${parseInt(BREAKPOINTS.sm, 10) - 160}px`,
	sm: BREAKPOINTS.sm,
	md: BREAKPOINTS.md,
	lg: BREAKPOINTS.lg,
	xl: BREAKPOINTS.xl,
	"2xl": BREAKPOINTS["2xl"],
};

export const DrawerForm = ({
	showSections,
	drawWidth,
	googleMapsApiKey,
}: typeof DrawerForm.args): ReactElement => {
	const controller = useForm({ data: {
		petsHeading: <Heading>Pets</Heading>,
		destinationsHeading: <Heading>Destinations</Heading>,
		novaScotia: { lat: 44.64933472911243, lng: -63.615047475871876 },
		eiffelTower: { lat: 48.858348895100555, lng: 2.294492026111051 },
		lochNessMonster: { lat: 57.27050873488408, lng: -4.493444954407284 },
	} });
	const { handleSubmit } = controller;

	const fields = useMemo<FieldDef[]>(() => [
		{
			...baseTextField,
			name: "text-xs",
			label: "Extra small text",
			size: Sizes.xs,
		},
		{
			...baseTextField,
			name: "text-sm",
			label: "Small text",
			size: Sizes.sm,
		},
		{
			...baseTextField,
			name: "text-md",
			label: "Medium text",
			size: Sizes.md,
		},
		{
			...baseTextField,
			name: "text-lg",
			label: "Email address",
			size: Sizes.lg,
			validators: [validateEmail],
		},
		{
			...baseTextField,
			name: "firstName",
			label: "First Name",
		},
		{
			...baseTextField,
			name: "lastName",
			label: "Last Name",
		},
		{
			type: "date",
			name: "dob",
			label: "Date of Birth",
		},
		{
			name: "profilePicture",
			label: "Profile Picture",
			type: "upload",
			inputSettings: {
				onFileAdd: async ({ onUploadComplete }) => {
					onUploadComplete({ name: "Test", fileUrl: "https://www.google.com", id: uniqueId(), size: 1098 });
				},
				onFileDelete: async () => {
					// This is fine
				},
			},
			required: true,
		},
		{
			...baseTextField,
			name: "biography",
			label: "Biography",
			size: Sizes.lg,
			inputSettings: {
				multiline: true,
				minRows: 8,
			},
		},
		{
			name: "phone",
			label: "Phone",
			type: "phone",
		},
		{
			name: "petsHeading",
			type: "raw",
		},
		{
			label: "Favourite Pet",
			name: "favouritePet",
			required: true,
			type: "dropdown",
			inputSettings: {
				options: [{ value: "dog", label: "Dog" }, { value: "cat", label: "Cat" }, { value: "rabbit", label: "Rabbit" }],
			},
		},
		{
			label: "First Pet",
			name: "firstPet",
			required: true,
			type: "dropdown",
			inputSettings: {
				options: [{ value: "dog", label: "Dog" }, { value: "cat", label: "Cat" }, { value: "rabbit", label: "Rabbit" }],
			},
		},
		{
			label: "Desired Pet",
			name: "desiredPet",
			required: true,
			type: "chip",
			inputSettings: {
				options: [{ value: "kangaroo", label: "Kangaroo" }, { value: "cow", label: "Cow" }, { value: "duckbillPlatypus", label: "Duckbill Platypus" }, { value: "raccoon", label: "Raccoon" }, { value: "hog", label: "Hog" }, { value: "madagascarHissingCockroach", label: "Madagascar Hissing Cockroach" }, { value: "pronghorn", label: "Pronghorn" }, { value: "alligator", label: "Alligator" }],
			},
		},
		{
			...baseAddressField,
			name: "homeAddress",
			label: "Home address",
			inputSettings: {
				...baseAddressField.inputSettings,
				googleMapsApiKey,
			},
		},
		{
			...baseAddressField,
			name: "workAddress",
			label: "Work address",
			inputSettings: {
				...baseAddressField.inputSettings,
				googleMapsApiKey,
			},
		},
		{
			...baseAddressField,
			name: "altAddress",
			label: "Alternative address",
			inputSettings: {
				...baseAddressField.inputSettings,
				googleMapsApiKey,
			},
		},
		{
			name: "mostVisitedLocations",
			label: "Most visited locations",
			type: "advancedSelection",
		},
		{
			name: "booksRead",
			label: "Books read",
			type: "advancedSelection",
			inputSettings: {
				options: [{ value: "the", label: "The Great Gatsby" }, { value: "cow", label: "To Kill a Mockingbird" }, { value: "duckbillPlatypus", label: "Pride and Prejudice" }, { value: "raccoon", label: "The Book Thief" }, { value: "hog", label: "Lord of the Flies" }, { value: "madagascarHissingCockroach", label: "The Catcher in the Rye" }],
			},
		},
		({
			name: "destinationsHeading",
			type: "raw",

		} as any),
		{
			name: "whereToGo",
			label: "Where do you want to go?",
			type: "matrix",
			instructionText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras venenatis arcu sed rutrum maximus.",
			inputSettings: {
				dataView: {
					columns: [{
						name: "name",
						label: "Name",
					}],
					data: [{ id: 1, name: "Australia" }, { id: 2, name: "Japan" }],
				},
				buttons: [
					{
						label: "Add",
						onClick: () => null,
						intent: "info",
						variant: "text",
						mIcon: AddCircleOutline,
					},
				],
			},
		},
		{
			name: "availableStart",
			label: "When are you available?",
			type: "date",
			instructionText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras venenatis arcu sed rutrum maximus.",
			inputSettings: {
				showTime: true,
			},
		},
		{
			name: "availableEnd",
			label: " ",
			type: "date",
			instructionText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras venenatis arcu sed rutrum maximus.",
			inputSettings: {
				showTime: true,
			},
		},
		{
			...baseMapCoordinatesField,
			name: "eiffelTower",
			label: "Where is the Eiffel tower?",
			inputSettings: {
				...baseMapCoordinatesField.inputSettings,
				googleMapsApiKey,
				initialCenter: { lat: 57.27050873488408, lng: -4.493444954407284 },
			},
		},
		{
			...baseMapCoordinatesField,
			name: "lochNessMonster",
			label: "Where's the Loch Ness monster?",
			inputSettings: {
				...baseMapCoordinatesField.inputSettings,
				googleMapsApiKey,
				initialCenter: { lat: 48.858348895100555, lng: 2.294492026111051 },
			},
		},
		{
			...baseMapCoordinatesField,
			name: "novaScotia",
			label: "Where is Nova Scotia?",
			inputSettings: {
				...baseMapCoordinatesField.inputSettings,
				googleMapsApiKey,
				initialCenter: { lat: 48.858348895100555, lng: 2.294492026111051 },
			},
		},
	], [googleMapsApiKey]);

	const [open, setOpen] = useState(false);

	const onCancel = () => setOpen(false);

	const onDrawerSubmit = handleSubmit((data) => {
		setOpen(false);
		alert("Form submitted with the following data: " + JSON.stringify(data, null, " "));
	});

	const buttons: ButtonProps[] = [
		{
			label: "Save",
			onClick: onDrawerSubmit,
			intent: "primary",
			variant: "contained",
		},
	];

	return (
		<>
			<Drawer
				open={open}
				onClose={onCancel}
				PaperProps={{
					sx: { width: "90%" },
				}}
			>
				<div style={{ width: drawWidth, height: "100vh" }}>
					<Form
						{...controller}
						buttons={buttons}
						title="Drawer form example"
						fields={fields}
						onBack={onCancel}
						sections={showSections ? sections : undefined}
					/>
				</div>
			</Drawer>
			<div style={{ margin: 20 }}>
				<Button
					onClick={() => setOpen(true)}
					label="Open Drawer"
					intent="primary"
					variant="contained"
				/>
			</div>
		</>
	);
};

DrawerForm.args = {
	showSections: false,
	drawWidth: options.default,
	googleMapsApiKey: "",
};

DrawerForm.argTypes = {
	showSections: {
		name: "Show Sections",
	},
	drawWidth: {
		name: "Draw Width",
		control: { type: "select" },
		options,
	},
	googleMapsApiKey: {
		name: "Google Maps API Key",
		description: "Provide your own Google Maps / Google Cloud API key. There is no committed default key.",
	},
};
