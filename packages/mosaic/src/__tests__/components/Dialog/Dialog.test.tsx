import { render, screen, waitFor } from "@testing-library/react";
import React, { act } from "react";
import userEvent from "@testing-library/user-event";

import type { DialogProps } from "@root/components/Dialog";

import Dialog from "@root/components/Dialog";

async function setup(props: Partial<DialogProps> = {}) {
	const renderResult = await act(async () => render(
		<Dialog
			dialogTitle="My Dialog"
			children="My Content"
			open
			{...props}
		/>,
	));

	return {
		...renderResult,
		user: userEvent.setup(),
	};
}

describe(__dirname, () => {
	it("should render the dialog title and content", async () => {
		await setup();

		expect(screen.queryByRole("dialog")).toBeInTheDocument();
		expect(screen.queryByText("My Dialog")).toBeInTheDocument();
		expect(screen.queryByText("My Content")).toBeInTheDocument();
	});

	it("should name the dialog from its title via aria-labelledby", async () => {
		await setup();

		const dialog = screen.getByRole("dialog");
		const title = screen.getByRole("heading", { name: "My Dialog", level: 3 });
		expect(dialog).toHaveAttribute("aria-labelledby", title.id);
		expect(title.id).toBeTruthy();
		expect(dialog).toHaveAccessibleName("My Dialog");
		expect(dialog).not.toHaveAttribute("aria-describedby");
	});

	it("should forward aria-describedby when provided", async () => {
		await setup({
			"aria-describedby": "dialog-description",
			children: <p id="dialog-description">Describes the dialog.</p>,
		});

		const dialog = screen.getByRole("dialog");
		expect(dialog).toHaveAttribute("aria-describedby", "dialog-description");
		expect(dialog).toHaveAccessibleDescription("Describes the dialog.");
	});

	it("should give each dialog its own title id", async () => {
		await act(async () => render(
			<>
				<Dialog dialogTitle="First Dialog" open>
					First
				</Dialog>
				<Dialog dialogTitle="Second Dialog" open>
					Second
				</Dialog>
			</>,
		));

		// MUI hides the lower modal from the a11y tree while another is open;
		// include hidden nodes so both title ids can be compared.
		const firstTitle = screen.getByRole("heading", { name: "First Dialog", level: 3, hidden: true });
		const secondTitle = screen.getByRole("heading", { name: "Second Dialog", level: 3, hidden: true });
		expect(firstTitle.id).toBeTruthy();
		expect(secondTitle.id).toBeTruthy();
		expect(firstTitle.id).not.toBe(secondTitle.id);

		const dialogs = screen.getAllByRole("dialog", { hidden: true });
		expect(dialogs).toHaveLength(2);
		expect(dialogs[0]).toHaveAttribute("aria-labelledby", firstTitle.id);
		expect(dialogs[1]).toHaveAttribute("aria-labelledby", secondTitle.id);
	});

	it("should render a list of buttons", async () => {
		const onClickMock1 = vi.fn();
		const onClickMock2 = vi.fn();

		const { user } = await setup({
			buttons: [
				{
					intent: "primary",
					variant: "contained",
					label: "Action 1",
					onClick: onClickMock1,
				},
				{
					intent: "primary",
					variant: "contained",
					label: "Action 2",
					onClick: onClickMock2,
				},
			],
		});

		const button1 = screen.queryByRole("button", { name: "Action 1" });
		const button2 = screen.queryByRole("button", { name: "Action 2" });
		expect(button1).toBeInTheDocument();
		expect(button2).toBeInTheDocument();
		await user.click(button1);
		await user.click(button2);
		expect(onClickMock1).toBeCalled();
		expect(onClickMock2).toBeCalled();
	});

	it("should call onClose when the Escape key is pressed", async () => {
		const onCloseMock = vi.fn();

		const { user } = await setup({ onClose: onCloseMock });

		expect(screen.queryByRole("dialog")).toBeInTheDocument();
		await user.keyboard("{Escape}");

		expect(onCloseMock).toHaveBeenCalledWith();
	});

	it("should close and return focus to the invoker when Escape is pressed", async () => {
		function Harness() {
			const [open, setOpen] = React.useState(false);

			return (
				<>
					<button type="button" onClick={() => setOpen(true)}>
						Open Dialog
					</button>
					<Dialog
						dialogTitle="My Dialog"
						open={open}
						onClose={() => setOpen(false)}
					>
						My Content
					</Dialog>
				</>
			);
		}

		const user = userEvent.setup();
		await act(async () => render(<Harness />));

		const invoker = screen.getByRole("button", { name: "Open Dialog" });
		await user.click(invoker);

		const dialog = screen.getByRole("dialog");
		expect(dialog).toBeInTheDocument();
		const modalRoot = dialog.closest(".MuiDialog-container");
		expect(modalRoot).not.toBeNull();
		if (!modalRoot) {
			throw new Error("expected MUI dialog container");
		}
		expect(modalRoot.contains(document.activeElement)).toBe(true);
		await user.keyboard("{Escape}");

		await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
		expect(invoker).toHaveFocus();
	});
});
