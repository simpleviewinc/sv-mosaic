import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import React, { act, useCallback, useId } from "react";
import userEvent from "@testing-library/user-event";

import type { DrawersProps } from "@root/components/Drawers";

import Drawers, { useDrawerContext } from "@root/components/Drawers";
import Top from "@root/components/Form/Top";
import testIds from "@root/utils/testIds";

const drawers = [{ title: "Drawer 1" }, { title: "Drawer 2" }];

function RegisteredHeading({ title }: { title: string }) {
	const drawer = useDrawerContext();
	const id = useId();
	const register = useCallback((element: HTMLHeadingElement | null) => {
		drawer?.registerTitle(element ? id : null);
		drawer?.registerInitialFocus(element);
	}, [drawer, id]);

	return <h2 id={id} tabIndex={-1} ref={register}>{title}</h2>;
}

function RegisteredButton() {
	const drawer = useDrawerContext();
	return <button ref={drawer?.registerInitialFocus}>Available</button>;
}

async function setup(props: Partial<DrawersProps<(typeof drawers)[number]>> = {}) {
	const renderResult = await act(async () => render(
		<Drawers
			drawers={drawers}
			children={(drawer) => <>{drawer.title}</>}
			{...props}
		/>,
	));

	return {
		...renderResult,
		user: userEvent.setup(),
	};
}

describe(__dirname, () => {
	it("should render the drawers", async () => {
		await setup();

		expect(await screen.findByText("Drawer 1")).toBeInTheDocument();
		expect(await screen.findByText("Drawer 2")).toBeInTheDocument();
	});

	it("focuses the registered heading after the drawer content renders", async () => {
		await setup({
			drawers: [drawers[0]],
			children: (drawer) => (
				<>
					<button>Before heading</button>
					<RegisteredHeading title={drawer.title} />
				</>
			),
		});

		const heading = await screen.findByRole("heading", { name: "Drawer 1" });
		await waitFor(() => expect(heading).toHaveFocus());
		const dialog = screen.getByRole("dialog", { name: "Drawer 1" });
		expect(dialog).toHaveAttribute("aria-modal", "true");
		expect(dialog).toHaveAttribute("aria-labelledby", heading.id);
		expect(dialog).toHaveAttribute("tabindex", "-1");
	});

	it("focuses a registered control when there is no heading", async () => {
		await setup({
			drawers: [drawers[0]],
			children: () => (
				<>
					<RegisteredButton />
				</>
			),
		});

		await waitFor(() => expect(screen.getByRole("button", { name: "Available" })).toHaveFocus());
	});

	it("uses the Form title as the dialog name and initial focus target", async () => {
		await setup({
			drawers: [drawers[0]],
			children: () => <Top title="New Form" />,
		});

		const dialog = await screen.findByRole("dialog", { name: "New Form" });
		const heading = screen.getByRole("heading", { name: "New Form" });
		await waitFor(() => expect(heading).toHaveFocus());
		expect(dialog).toHaveAttribute("aria-labelledby", heading.id);
	});

	describe("dialog name when focus enters the dialog", () => {
		function recordFocusEntry() {
			const entries: { name: string | null; from: Element | null; dialog: Element | null }[] = [];
			const onFocusIn = (event: FocusEvent) => {
				const dialog = (event.target as Element).closest("[role=\"dialog\"]");
				const titleId = dialog?.getAttribute("aria-labelledby");
				entries.push({
					name: titleId ? document.getElementById(titleId)?.textContent ?? null : dialog?.getAttribute("aria-label") ?? null,
					from: event.relatedTarget as Element | null,
					dialog,
				});
			};
			document.addEventListener("focusin", onFocusIn);
			onTestFinished(() => document.removeEventListener("focusin", onFocusIn));

			return entries;
		}

		it("does not expose an unnamed dialog while the drawer opens", async () => {
			const entries = recordFocusEntry();
			await setup({ drawers: [drawers[0]], children: () => <Top title="New Form" /> });

			const heading = await screen.findByRole("heading", { name: "New Form" });
			await waitFor(() => expect(heading).toHaveFocus());

			const dialogEntries = entries.filter((entry) => entry.dialog);
			expect(dialogEntries).toHaveLength(1);
			expect(dialogEntries[0].name).toBe("New Form");
			expect(dialogEntries[0].dialog?.contains(dialogEntries[0].from)).toBe(false);
		});

		it("names the nested dialog before focus enters it", async () => {
			const titled = [{ title: "New Form" }, { title: "Sub-Form" }];
			const { rerender } = await act(async () => render(
				<Drawers drawers={[titled[0]]}>
					{(drawer) => <Top title={drawer.title} />}
				</Drawers>,
			));
			await waitFor(() => expect(screen.getByRole("heading", { name: "New Form" })).toHaveFocus());

			const entries = recordFocusEntry();
			await act(async () => {
				rerender(
					<Drawers drawers={titled}>
						{(drawer) => <Top title={drawer.title} />}
					</Drawers>,
				);
			});

			const heading = await screen.findByRole("heading", { name: "Sub-Form" });
			await waitFor(() => expect(heading).toHaveFocus());

			const dialogEntries = entries.filter((entry) => entry.dialog);
			expect(dialogEntries).toHaveLength(1);
			expect(dialogEntries[0].name).toBe("Sub-Form");
			expect(dialogEntries[0].dialog?.contains(dialogEntries[0].from)).toBe(false);
		});
	});

	it("focuses the dialog when it has no focusable content", async () => {
		await setup({ drawers: [drawers[0]] });

		const dialog = await screen.findByRole("dialog", { name: "Drawer" });
		await waitFor(() => expect(dialog).toHaveFocus());
		expect(dialog).toHaveAttribute("tabindex", "-1");
	});

	it("only focuses and marks the topmost drawer as modal", async () => {
		await setup({ children: (drawer) => <RegisteredHeading title={drawer.title} /> });

		await waitFor(() => expect(screen.getByRole("heading", { name: "Drawer 2" })).toHaveFocus());
		expect(screen.getByText("Drawer 1")).not.toHaveFocus();
		expect(screen.getByRole("dialog", { name: "Drawer 2" })).toHaveAttribute("aria-modal", "true");
		expect(screen.getByRole("dialog", { name: "Drawer 1", hidden: true })).not.toHaveAttribute("aria-modal");
	});

	it("does not steal focus when drawer content rerenders", async () => {
		const { rerender } = await setup({
			drawers: [drawers[0]],
			children: () => (
				<>
					<RegisteredHeading title="Heading" />
					<button>Keep focus</button>
				</>
			),
		});
		const button = await screen.findByRole("button", { name: "Keep focus" });
		button.focus();

		rerender(
			<Drawers drawers={[drawers[0]]}>
				{() => (
					<>
						<RegisteredHeading title="Updated heading" />
						<button>Keep focus</button>
					</>
				)}
			</Drawers>,
		);

		expect(button).toHaveFocus();
	});

	it("does not refocus when async content arrives after the dialog fallback", async () => {
		const { rerender } = await setup({ drawers: [drawers[0]] });
		const dialog = await screen.findByRole("dialog");
		await waitFor(() => expect(dialog).toHaveFocus());
		await waitFor(() => expect(dialog.closest(".MuiDrawer-paper")).toHaveClass("open"));

		rerender(
			<Drawers drawers={[drawers[0]]}>
				{() => <RegisteredHeading title="Loaded heading" />}
			</Drawers>,
		);

		expect(await screen.findByRole("heading", { name: "Loaded heading" })).not.toHaveFocus();
		expect(dialog).toHaveFocus();
	});

	describe("focus wrapping past controls hidden with CSS", () => {
		async function setupWrap(children: React.ReactNode) {
			await setup({ drawers: [drawers[0]], children: () => children });

			const dialog = await screen.findByRole("dialog");
			await waitFor(() => expect(dialog).toHaveFocus());
			await waitFor(() => expect(dialog.closest(".MuiDrawer-paper")).toHaveClass("open"));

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

		it("moves focus to the named dialog when no control is rendered", async () => {
			await setupWrap(<button style={{ display: "none" }}>Hidden</button>);

			act(() => screen.getByTestId("sentinelEnd").focus());

			expect(screen.getByRole("dialog", { name: "Drawer" })).toHaveFocus();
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

	it("should not render any draws if there are none defined", async () => {
		await setup({ drawers: [] });

		expect(screen.queryByTestId(testIds.DRAWER_BACKDROP)).toBeNull();
	});

	it("should call onClose when Escape is pressed", async () => {
		const onClose = vi.fn();
		const { user } = await setup({ onClose });

		await screen.findByText("Drawer 2");
		await user.keyboard("{Escape}");

		expect(onClose).toHaveBeenCalledTimes(1);
	});

	it("should keep the drawer open when onClose is omitted", async () => {
		const { user } = await setup();
		await screen.findByText("Drawer 2");

		await user.keyboard("{Escape}");

		expect(screen.getByText("Drawer 2")).toBeInTheDocument();
	});

	it("should not call onClose for a backdrop click", async () => {
		const onClose = vi.fn();
		const { user } = await setup({ onClose });
		await screen.findByText("Drawer 2");

		const backdrops = screen.getAllByTestId(testIds.DRAWER_BACKDROP);
		await user.click(backdrops[backdrops.length - 1]);

		expect(onClose).not.toHaveBeenCalled();
		expect(screen.getByText("Drawer 2")).toBeInTheDocument();
	});

	it("should begin closing a draw once the definition is removed", async () => {
		const { rerender } = await setup();

		const drawer1 = await screen.findByText("Drawer 1");
		const drawer2 = (await screen.findByText("Drawer 2")).closest(".MuiDrawer-paper");

		expect(drawer1).toBeInTheDocument();
		expect(drawer2).toBeInTheDocument();

		rerender(
			<Drawers
				drawers={[drawers[0]]}
				children={(drawer) => <h3>{drawer.title}</h3>}
			/>,
		);

		expect(drawer1).toBeInTheDocument();
		expect(drawer2).toHaveClass("closing");
	});

	it("should remove the draw from the render entirely once the exiting animation has finished", async () => {
		const { rerender } = await setup();

		const drawer1 = await screen.findByText("Drawer 1");
		const drawer2 = await screen.findByText("Drawer 2");

		expect(drawer1).toBeInTheDocument();
		expect(drawer2).toBeInTheDocument();

		rerender(
			<Drawers
				drawers={[drawers[0]]}
				children={(drawer) => <h3>{drawer.title}</h3>}
			/>,
		);

		await waitFor(() => expect(screen.queryAllByTestId(testIds.DRAWER_BACKDROP)).toHaveLength(1));
	});

});
