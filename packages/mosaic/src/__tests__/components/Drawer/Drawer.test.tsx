import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import React, { act } from "react";
import userEvent from "@testing-library/user-event";

import type { DrawerProps } from "@root/components/Drawer";

import Drawer from "@root/components/Drawer";
import testIds from "@root/utils/testIds";

async function setup(props: Partial<DrawerProps> = {}) {
	const renderResult = await act(async () => render(
		<Drawer
			open
			children={<>My Drawer</>}
			{...props}
		/>,
	));

	return {
		...renderResult,
		user: userEvent.setup(),
	};
}

describe(__dirname, () => {
	it("should render the drawer", async () => {
		await setup();

		expect(screen.queryByTestId(testIds.DRAWER_BACKDROP)).toBeInTheDocument();
		expect(screen.queryByText("My Drawer")).toBeInTheDocument();
	});

	it("should not render the drawer if open is false", async () => {
		await setup({ open: false });

		expect(screen.queryByTestId(testIds.DRAWER_BACKDROP)).toBeNull();
		expect(screen.queryByText("My Drawer")).toBeNull();
	});

	it("should unrender the drawer and call the exit callback when the drawer finishes closing", async () => {
		const exitCBMock = vi.fn();

		const { rerender } = await setup({ exitCB: exitCBMock });

		rerender(
			<Drawer
				open={false}
				exitCB={exitCBMock}
				children={<>My Drawer</>}
			/>,
		);

		await waitFor(() => expect(screen.queryByText("My Drawer")).toBeNull());

		expect(exitCBMock).toHaveBeenCalled();
	});

	it("should fire the on close handler if provided when the backdrop is clicked", async () => {
		const onCloseMock = vi.fn();

		const { user } = await setup({ onClose: onCloseMock });

		const backdrop = screen.queryByTestId(testIds.DRAWER_BACKDROP);
		expect(backdrop).toBeInTheDocument();
		await user.click(backdrop);
		expect(onCloseMock).toBeCalled();
	});

	it("should not fire the on close handler when backdrop is clicked if backdrop close handler is false", async () => {
		const onCloseMock = vi.fn();

		const { user } = await setup({ onClose: onCloseMock, backdropCloseHandler: false });

		const backdrop = screen.queryByTestId(testIds.DRAWER_BACKDROP);
		expect(backdrop).toBeInTheDocument();
		await user.click(backdrop);
		expect(onCloseMock).not.toBeCalled();
	});

	describe("focus wrapping past controls hidden with CSS", () => {
		async function setupWrap(children: React.ReactNode) {
			await setup({ children });

			// Browsers refuse focus on display: none elements; jsdom does not.
			vi.spyOn(screen.getByText("Hidden"), "focus").mockImplementation(() => undefined);
		}

		it("moves focus from the end sentinel to the first rendered control", async () => {
			await setupWrap(
				<>
					<button style={{ display: "none" }}>Hidden</button>
					<button>First</button>
					<button>Last</button>
				</>,
			);

			screen.getByRole("button", { name: "Last" }).focus();
			act(() => screen.getByTestId("sentinelEnd").focus());

			expect(screen.getByRole("button", { name: "First" })).toHaveFocus();
		});

		it("moves focus to the checked radio when a radio group comes first", async () => {
			await setupWrap(
				<>
					<button style={{ display: "none" }}>Hidden</button>
					<input type="radio" name="size" aria-label="Small" />
					<input type="radio" name="size" aria-label="Large" defaultChecked />
					<button>Last</button>
				</>,
			);

			screen.getByRole("button", { name: "Last" }).focus();
			act(() => screen.getByTestId("sentinelEnd").focus());

			expect(screen.getByRole("radio", { name: "Large" })).toHaveFocus();
		});

		it("ignores radios with the same name outside the drawer", async () => {
			const outside = document.createElement("input");
			outside.type = "radio";
			outside.name = "size";
			document.body.appendChild(outside);

			try {
				await setupWrap(
					<>
						<button style={{ display: "none" }}>Hidden</button>
						<input type="radio" name="size" aria-label="Small" />
						<input type="radio" name="size" aria-label="Large" />
						<button>Last</button>
					</>,
				);

				screen.getByRole("button", { name: "Last" }).focus();
				act(() => screen.getByTestId("sentinelEnd").focus());

				expect(screen.getByRole("radio", { name: "Small" })).toHaveFocus();
			} finally {
				outside.remove();
			}
		});

		it("skips controls under aria-hidden or inert ancestors", async () => {
			await setupWrap(
				<>
					<button style={{ display: "none" }}>Hidden</button>
					<div aria-hidden="true">
						<button>Decorative</button>
					</div>
					<div inert>
						<button>Inert</button>
					</div>
					<button>First</button>
					<button>Last</button>
				</>,
			);

			screen.getByRole("button", { name: "Last" }).focus();
			act(() => screen.getByTestId("sentinelEnd").focus());

			expect(screen.getByRole("button", { name: "First" })).toHaveFocus();
		});

		it("moves focus to the drawer paper when no control is rendered", async () => {
			await setupWrap(<button style={{ display: "none" }}>Hidden</button>);

			act(() => screen.getByTestId("sentinelEnd").focus());

			expect(screen.getByText("Hidden").closest(".MuiDrawer-paper")).toHaveFocus();
		});

		it("moves focus from the start sentinel to the last rendered control", async () => {
			await setupWrap(
				<>
					<button>First</button>
					<button>Last</button>
					<span style={{ display: "none" }}>
						<button>Hidden</button>
					</span>
				</>,
			);

			const first = screen.getByRole("button", { name: "First" });
			first.focus();
			fireEvent.keyDown(first, { key: "Tab", shiftKey: true });
			act(() => screen.getByTestId("sentinelStart").focus());

			expect(screen.getByRole("button", { name: "Last" })).toHaveFocus();
		});
	});
});
