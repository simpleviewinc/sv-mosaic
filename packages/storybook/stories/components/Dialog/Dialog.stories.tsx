import * as React from "react";
import type { ReactElement } from "react";
import { useId, useState } from "react";

// Components
import Dialog from "#mosaic/components/Dialog";
import type { ButtonProps } from "#mosaic/components/Button";
import Button from "#mosaic/components/Button";

export default {
	title: "Components/Dialog",
};

export const Playground = ({
	dialogContent,
	dialogTitle,
	primaryBtnLabel,
	secondaryBtnLabel,
	linkDescription,
}: typeof Playground.args): ReactElement => {
	const [open, setOpen] = useState(false);
	const [primaryClicked, setPrimaryClicked] = useState(false);
	const dialogDescriptionId = useId();

	const handleClickOpen = () => {
		setPrimaryClicked(false);
		setOpen(true);
	};

	const handleClose = () => {
		setOpen(false);
	};

	// A blocking alert() here steals window focus in Firefox, so focus is not restored to Open Dialog.
	const primaryAction = () => {
		setPrimaryClicked(true);
		setOpen(false);
	};

	const buttons: ButtonProps[] = [
		{
			label: secondaryBtnLabel,
			onClick: handleClose,
			intent: "secondary",
			variant: "contained",
		},
		{
			label: primaryBtnLabel,
			onClick: primaryAction,
			intent: "primary",
			variant: "contained",
		},
	];

	return (
		<>
			<Button
				intent="primary"
				variant="contained"
				onClick={handleClickOpen}
				label="Open Dialog"
				muiAttrs={{ disableRipple: true }}
			/>
			{primaryClicked && <p>The primary button was clicked.</p>}
			<Dialog
				dialogTitle={dialogTitle}
				open={open}
				buttons={buttons}
				onClose={handleClose}
				aria-describedby={linkDescription ? dialogDescriptionId : undefined}
			>
				{linkDescription ? (
					<p id={dialogDescriptionId}>{dialogContent}</p>
				) : (
					dialogContent
				)}
			</Dialog>
		</>
	);
};

Playground.args = {
	dialogContent: 	`Assumenda maiores aut laudantium earum nesciunt. Nihil et deserunt in
sed numquam. Sed ut ex ex et eius sunt nisi eum adipisci. Animi quaerat
expedita. Aut quis quas minus sed asperiores dolores asperiores
excepturi. Non corporis qui doloremque ea voluptas voluptatem repellat.
Address Information`,
	dialogTitle: "Dialog title",
	primaryBtnLabel: "Apply",
	secondaryBtnLabel: "Cancel",
	linkDescription: false,
};

Playground.argTypes = {
	dialogContent: {
		name: "Dialog Content",
	},
	dialogTitle: {
		name: "Dialog Title",
	},
	primaryBtnLabel: {
		name: "Primary Button Label",
	},
	secondaryBtnLabel: {
		name: "Secondary Button Label",
	},
	linkDescription: {
		name: "Link Description (aria-describedby)",
	},
};
