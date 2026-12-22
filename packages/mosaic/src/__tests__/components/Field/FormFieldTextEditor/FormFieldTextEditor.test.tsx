import { render, screen, waitFor, within } from "@testing-library/react";
import React, { act } from "react";
import userEvent from "@testing-library/user-event";
import type { TestDef } from "@simpleview/mochalib";
import { testArray } from "@simpleview/mochalib";

import type { TextEditorData, TextEditorInputSettings } from "@root/components/Field/FormFieldTextEditor/FormFieldTextEditorTypes";
import type { FieldDefBase, MosaicFieldProps } from "@root/components";

import FormFieldTestType from "../FormFieldTestType";
import { FormFieldTextEditor } from "@root/components/Field/FormFieldTextEditor/FormFieldTextEditor";
import { getAriaKeyShortcuts } from "@root/components/Field/FormFieldTextEditor/Toolbar/Shortcut";
import Label from "@root/components/FieldWrapper/Label";
import testIds from "@root/utils/testIds";

/**
 * Monaco types into a `textarea.inputarea` (Firefox, Safari) or, where the
 * browser supports EditContext (Chrome, Edge), into `div.native-edit-context`
 * next to an inert, aria-hidden `textarea.ime-text-area`.
 */
const monacoMock = vi.hoisted(() => ({
	domMode: "textarea" as "textarea" | "editContext",
	configListeners: new Set<() => void>(),
}));

function fireMonacoConfigChange() {
	document.querySelectorAll(".native-edit-context, textarea.inputarea").forEach(input => {
		input.setAttribute("aria-label", "Editor content");
	});

	monacoMock.configListeners.forEach(listener => listener());
}

vi.mock("@monaco-editor/react", () => {
	const FakeEditor = vi.fn(props => {
		const wrapperRef = React.useRef<HTMLDivElement>(null);
		const mountedRef = React.useRef(false);

		React.useEffect(() => {
			// Like a real Monaco instance, mount once even when StrictMode replays effects.
			if (!props.onMount || !wrapperRef.current || mountedRef.current) {
				return;
			}

			mountedRef.current = true;

			props.onMount({
				getDomNode: () => wrapperRef.current,
				getModel: () => ({
					getLineCount: () => 4,
					setEOL: () => undefined,
				}),
				updateOptions: () => undefined,
				onDidChangeConfiguration: (listener: () => void) => {
					monacoMock.configListeners.add(listener);

					return { dispose: () => monacoMock.configListeners.delete(listener) };
				},
			}, {
				editor: {
					EndOfLineSequence: { LF: 0 },
					defineTheme: () => undefined,
					setTheme: () => undefined,
					setModelLanguage: () => undefined,
				},
			});
		}, []);

		return (
			<div ref={wrapperRef}>
				{monacoMock.domMode === "editContext" ? (
					<>
						<div
							className="native-edit-context"
							role="textbox"
							aria-multiline="true"
							aria-roledescription="editor"
							aria-label="Editor content"
							tabIndex={0}
						/>
						<textarea className="ime-text-area" readOnly tabIndex={-1} aria-hidden="true" />
					</>
				) : (
					<textarea
						className="inputarea"
						role="textbox"
						aria-roledescription="editor"
						aria-label="Editor content"
						onChange={e => props.onChange?.(e.target.value)}
						value={props.value}
					/>
				)}
			</div>
		);
	});

	return {
		default: FakeEditor,
	};
});

const defaultFieldDef: FieldDefBase<"textEditor", TextEditorInputSettings> = {
	name: "textEditor",
	label: "Text Editor",
	type: "textEditor",
};

async function setup(
	{ value = "<p>Test</p>", ...props }: Partial<MosaicFieldProps<"textEditor", TextEditorInputSettings, TextEditorData>> = {},
	{
		stateful = false,
		userEventOptions,
	}: {
		stateful?: boolean;
		userEventOptions?: Parameters<typeof userEvent.setup>[0];
	} = {},
) {
	const onChangeMock = props.onChange || vi.fn();

	const renderResult = await act(async () => render(
		<FormFieldTestType
			Component={FormFieldTextEditor}
			fieldDef={defaultFieldDef}
			onChange={onChangeMock}
			stateful={stateful}
			value={value}
			{...props}
		/>,
	));

	return {
		...renderResult,
		user: userEvent.setup(userEventOptions),
	};
}

describe(__dirname, () => {
	it("should render the text editor form field", async () => {
		await setup();

		expect(screen.queryByTestId("mos:TextEditor:canvas")).toBeInTheDocument();
	});

	it("should associate the field id with the canvas and omit aria-label", async () => {
		const id = "textEditor-input";

		await act(async () => render(
			<>
				<Label name="textEditor" as="label">Text Editor</Label>
				<FormFieldTestType
					Component={FormFieldTextEditor}
					fieldDef={defaultFieldDef}
					id={id}
					onChange={vi.fn()}
					value="<p>Test</p>"
				/>
			</>,
		));

		const canvas = screen.getByRole("textbox", { name: "Text Editor" });

		expect(canvas).toHaveAttribute("id", id);
		expect(canvas).toHaveAttribute("aria-labelledby", "textEditor-label");
		expect(canvas).not.toHaveAttribute("aria-label");
	});

	it("should focus the canvas when the visible field label is clicked", async () => {
		const id = "textEditor-input";
		const user = userEvent.setup();

		await act(async () => render(
			<>
				<Label name="textEditor" as="label">Text Editor</Label>
				<FormFieldTestType
					Component={FormFieldTextEditor}
					fieldDef={defaultFieldDef}
					id={id}
					onChange={vi.fn()}
					value="<p>Test</p>"
				/>
			</>,
		));

		await user.click(screen.getByTestId(`${testIds.FORM_FIELD_LABEL}:textEditor`));

		await waitFor(() => expect(screen.getByTestId(testIds.TEXT_EDITOR_CANVAS)).toHaveFocus());
	});

	describe.each([
		{ domMode: "textarea" as const, inputSelector: "textarea.inputarea" },
		{ domMode: "editContext" as const, inputSelector: ".native-edit-context" },
	])("source view with Monaco $domMode input", ({ domMode, inputSelector }) => {
		beforeEach(() => {
			monacoMock.domMode = domMode;
		});

		afterEach(() => {
			monacoMock.domMode = "textarea";
		});

		async function renderSourceView({ hideLabel = false, disabled = false } = {}) {
			const user = userEvent.setup();

			await act(async () => render(
				<>
					{!hideLabel && <Label name="textEditor" as="label">Text Editor</Label>}
					<FormFieldTestType
						Component={FormFieldTextEditor}
						fieldDef={defaultFieldDef}
						disabled={disabled}
						id="textEditor-input"
						onChange={vi.fn()}
						value="<p>Test</p>"
					/>
				</>,
			));

			await user.click(screen.getByRole("button", { name: "Source" }));

			return { user, input: await findInput() };
		}

		function findInput() {
			return waitFor(() => {
				const el = document.querySelector<HTMLElement>(inputSelector);
				expect(el).toBeInTheDocument();

				return el as HTMLElement;
			});
		}

		it("should name the input Monaco types into from the visible label", async () => {
			const { input } = await renderSourceView();

			await waitFor(() => expect(input).toHaveAccessibleName("Text Editor"));
			expect(input).toHaveAttribute("id", "textEditor-input");
			expect(input).toHaveAttribute("aria-labelledby", "textEditor-label");
			expect(input).not.toHaveAttribute("aria-label");
			expect(screen.getByRole("textbox", { name: "Text Editor" })).toBe(input);
		});

		it("should focus the input Monaco types into when the label is clicked", async () => {
			const { user, input } = await renderSourceView();

			await user.click(screen.getByTestId(`${testIds.FORM_FIELD_LABEL}:textEditor`));

			await waitFor(() => expect(input).toHaveFocus());
		});

		it("should keep the field id off any other Monaco element", async () => {
			const { input } = await renderSourceView();

			await waitFor(() => expect(input).toHaveAttribute("id", "textEditor-input"));
			expect(document.querySelectorAll("#textEditor-input")).toHaveLength(1);
		});

		it("should remove Monaco's default aria-label again after a configuration change", async () => {
			const { input } = await renderSourceView();

			await waitFor(() => expect(input).not.toHaveAttribute("aria-label"));
			act(() => fireMonacoConfigChange());

			await waitFor(() => expect(input).not.toHaveAttribute("aria-label"));
			expect(input).toHaveAccessibleName("Text Editor");
		});

		it("should keep Monaco's default name when the field label is not rendered", async () => {
			const { input } = await renderSourceView({ hideLabel: true });

			await waitFor(() => expect(input).toHaveAttribute("id", "textEditor-input"));
			expect(input).toHaveAccessibleName("Editor content");
		});

		it.each([
			{ name: "a character limit", labelProps: { limit: [4, 10] as [number, number] } },
			{ name: "instruction text", labelProps: { instructionText: "Use HTML" } },
			{ name: "instruction text on a required field", labelProps: { instructionText: "Use HTML", required: true } },
		])("should keep Monaco's name when the field has no label text but has $name", async ({ labelProps }) => {
			const user = userEvent.setup();

			await act(async () => render(
				<>
					<Label name="textEditor" as="label" {...labelProps} />
					<FormFieldTestType
						Component={FormFieldTextEditor}
						fieldDef={{ ...defaultFieldDef, label: "" }}
						id="textEditor-input"
						onChange={vi.fn()}
						value="<p>Test</p>"
					/>
				</>,
			));

			expect(document.getElementById("textEditor-label")).toBeInTheDocument();
			await user.click(screen.getByRole("button", { name: "Source" }));
			const input = await findInput();

			await waitFor(() => expect(input).toHaveAttribute("id", "textEditor-input"));
			expect(input).not.toHaveAttribute("aria-labelledby");
			expect(input).toHaveAccessibleName("Editor content");
		});

		it("should restore Monaco's name when the label is hidden while Source view is open", async () => {
			const user = userEvent.setup();
			const SourceField = ({ showLabel }: { showLabel: boolean }) => (
				<>
					{showLabel && <Label name="textEditor" as="label">Text Editor</Label>}
					<FormFieldTestType
						Component={FormFieldTextEditor}
						fieldDef={{ ...defaultFieldDef, hideLabel: !showLabel }}
						id="textEditor-input"
						onChange={vi.fn()}
						value="<p>Test</p>"
					/>
				</>
			);

			const { rerender } = await act(async () => render(<SourceField showLabel />));
			await user.click(screen.getByRole("button", { name: "Source" }));
			const input = await findInput();
			await waitFor(() => expect(input).toHaveAccessibleName("Text Editor"));

			await act(async () => rerender(<SourceField showLabel={false} />));
			expect(input).not.toHaveAttribute("aria-labelledby");
			expect(input).toHaveAccessibleName("Editor content");

			await act(async () => rerender(<SourceField showLabel />));
			expect(input).toHaveAttribute("aria-labelledby", "textEditor-label");
			expect(input).toHaveAccessibleName("Text Editor");
		});

		it("should still remove Monaco's aria-label after a configuration change under StrictMode", async () => {
			const user = userEvent.setup();

			await act(async () => render(
				<React.StrictMode>
					<Label name="textEditor" as="label">Text Editor</Label>
					<FormFieldTestType
						Component={FormFieldTextEditor}
						fieldDef={defaultFieldDef}
						id="textEditor-input"
						onChange={vi.fn()}
						value="<p>Test</p>"
					/>
				</React.StrictMode>,
			));

			await user.click(screen.getByRole("button", { name: "Source" }));
			const input = await findInput();
			await waitFor(() => expect(input).not.toHaveAttribute("aria-label"));

			act(() => fireMonacoConfigChange());

			await waitFor(() => expect(input).not.toHaveAttribute("aria-label"));
			expect(input).toHaveAccessibleName("Text Editor");
		});

		it("should keep the visible label name for a disabled editor", async () => {
			const { input } = await renderSourceView({ disabled: true });

			await waitFor(() => expect(input).toHaveAccessibleName("Text Editor"));
		});

		it("should focus each source editor from its own label when multiple editors are present", async () => {
			const user = userEvent.setup();

			await act(async () => render(
				<>
					<Label name="description" as="label">Description</Label>
					<FormFieldTestType
						Component={FormFieldTextEditor}
						fieldDef={{ ...defaultFieldDef, name: "description", label: "Description" }}
						id="description-input"
						onChange={vi.fn()}
						value="<p>One</p>"
					/>
					<Label name="summary" as="label">Summary</Label>
					<FormFieldTestType
						Component={FormFieldTextEditor}
						fieldDef={{ ...defaultFieldDef, name: "summary", label: "Summary" }}
						id="summary-input"
						onChange={vi.fn()}
						value="<p>Two</p>"
					/>
				</>,
			));

			for (const source of screen.getAllByRole("button", { name: "Source" })) {
				await user.click(source);
			}

			const description = await screen.findByRole("textbox", { name: "Description" });
			const summary = await screen.findByRole("textbox", { name: "Summary" });
			expect(description).toHaveAttribute("id", "description-input");
			expect(summary).toHaveAttribute("id", "summary-input");

			await user.click(screen.getByTestId(`${testIds.FORM_FIELD_LABEL}:description`));
			await waitFor(() => expect(description).toHaveFocus());

			await user.click(screen.getByTestId(`${testIds.FORM_FIELD_LABEL}:summary`));
			await waitFor(() => expect(summary).toHaveFocus());
		});
	});

	it("should keep the accessible name for a disabled editor via the visible label", async () => {
		const id = "textEditor-input";

		await act(async () => render(
			<>
				<Label name="textEditor" as="label">Disabled text editor</Label>
				<FormFieldTestType
					Component={FormFieldTextEditor}
					fieldDef={defaultFieldDef}
					disabled
					id={id}
					onChange={vi.fn()}
					value="<p>Test</p>"
				/>
			</>,
		));

		const canvas = screen.getByRole("textbox", { name: "Disabled text editor" });

		expect(canvas).toHaveAttribute("id", id);
		expect(canvas).not.toHaveAttribute("aria-label");
		expect(canvas).toHaveAttribute("contenteditable", "false");
	});

	it("should focus each editor from its own label when multiple editors are present", async () => {
		const user = userEvent.setup();
		const firstDef: FieldDefBase<"textEditor", TextEditorInputSettings> = {
			...defaultFieldDef,
			name: "description",
			label: "Description",
		};
		const secondDef: FieldDefBase<"textEditor", TextEditorInputSettings> = {
			...defaultFieldDef,
			name: "summary",
			label: "Summary",
		};

		await act(async () => render(
			<>
				<Label name="description" as="label">Description</Label>
				<FormFieldTestType
					Component={FormFieldTextEditor}
					fieldDef={firstDef}
					id="description-input"
					onChange={vi.fn()}
					value="<p>One</p>"
				/>
				<Label name="summary" as="label">Summary</Label>
				<FormFieldTestType
					Component={FormFieldTextEditor}
					fieldDef={secondDef}
					id="summary-input"
					onChange={vi.fn()}
					value="<p>Two</p>"
				/>
			</>,
		));

		const editors = screen.getAllByTestId(testIds.TEXT_EDITOR_CANVAS);
		expect(editors).toHaveLength(2);
		expect(editors[0]).toHaveAttribute("id", "description-input");
		expect(editors[1]).toHaveAttribute("id", "summary-input");

		await user.click(screen.getByTestId(`${testIds.FORM_FIELD_LABEL}:description`));
		await waitFor(() => expect(editors[0]).toHaveFocus());

		await user.click(screen.getByTestId(`${testIds.FORM_FIELD_LABEL}:summary`));
		await waitFor(() => expect(editors[1]).toHaveFocus());
	});

	type FormattingTest = {
		value?: string;
		controlTestId: string;
		menuTestId?: string;
	} & ({
		/**
		 * This formatting option mutates an inline-level element like `<strong></strong>`
		 */
		inline: true;
		result: {
			formatAndType: string;
			selectAndFormat: string;
		};
	} | {
		/**
		 * This formatting option mutates a block-level element like `<h1></h1>`
		 */
		inline: false;
		result: string;
	})

	const formattingTests: TestDef<FormattingTest>[] = [
		{
			name: "should render the correct elements when bold is chosen",
			args: {
				controlTestId: `${testIds.TEXT_EDITOR_CONTROL}:bold`,
				inline: true,
				result: {
					formatAndType: "<p>Test<strong>A</strong></p>",
					selectAndFormat: "<p><strong>TestA</strong></p>",
				},
			},
		},
		{
			name: "should render the correct elements when italic is chosen",
			args: {
				controlTestId: `${testIds.TEXT_EDITOR_CONTROL}:italic`,
				inline: true,
				result: {
					formatAndType: "<p>Test<em>A</em></p>",
					selectAndFormat: "<p><em>TestA</em></p>",
				},
			},
		},
		{
			name: "should render the correct elements when underline is chosen",
			args: {
				controlTestId: `${testIds.TEXT_EDITOR_CONTROL}:underline`,
				menuTestId: `${testIds.TEXT_EDITOR_CONTROL}:menu-1-2`,
				inline: true,
				result: {
					formatAndType: "<p>Test<u>A</u></p>",
					selectAndFormat: "<p><u>TestA</u></p>",
				},
			},
		},
		{
			name: "should render the correct elements when strikethrough is chosen",
			args: {
				controlTestId: `${testIds.TEXT_EDITOR_CONTROL}:strike`,
				menuTestId: `${testIds.TEXT_EDITOR_CONTROL}:menu-1-2`,
				inline: true,
				result: {
					formatAndType: "<p>Test<s>A</s></p>",
					selectAndFormat: "<p><s>TestA</s></p>",
				},
			},
		},
		{
			name: "should render the correct elements when superscript is chosen",
			args: {
				controlTestId: `${testIds.TEXT_EDITOR_CONTROL}:superscript`,
				menuTestId: `${testIds.TEXT_EDITOR_CONTROL}:menu-1-2`,
				inline: true,
				result: {
					formatAndType: "<p>Test<sup>A</sup></p>",
					selectAndFormat: "<p><sup>TestA</sup></p>",
				},
			},
		},
		{
			name: "should render the correct elements when subscript is chosen",
			args: {
				controlTestId: `${testIds.TEXT_EDITOR_CONTROL}:subscript`,
				menuTestId: `${testIds.TEXT_EDITOR_CONTROL}:menu-1-2`,
				inline: true,
				result: {
					formatAndType: "<p>Test<sub>A</sub></p>",
					selectAndFormat: "<p><sub>TestA</sub></p>",
				},
			},
		},
		{
			name: "should strip formatting elements when clear formatting is chosen",
			args: {
				controlTestId: `${testIds.TEXT_EDITOR_CONTROL}:clear`,
				menuTestId: `${testIds.TEXT_EDITOR_CONTROL}:menu-1-2`,
				inline: false,
				value: "<p><em><strong>Test</strong></em></p>",
				result: "<p>Test</p>",
			},
		},
		{
			name: "should render the correct elements when heading 1 is chosen",
			args: {
				controlTestId: `${testIds.TEXT_EDITOR_CONTROL}:heading-1`,
				menuTestId: testIds.TEXT_EDITOR_HEADING_MENU,
				inline: false,
				result: "<h1>Test</h1>",
			},
		},
		{
			name: "should render the correct elements when heading 2 is chosen",
			args: {
				controlTestId: `${testIds.TEXT_EDITOR_CONTROL}:heading-2`,
				menuTestId: testIds.TEXT_EDITOR_HEADING_MENU,
				inline: false,
				result: "<h2>Test</h2>",
			},
		},
		{
			name: "should render the correct elements when heading 3 is chosen",
			args: {
				controlTestId: `${testIds.TEXT_EDITOR_CONTROL}:heading-3`,
				menuTestId: testIds.TEXT_EDITOR_HEADING_MENU,
				inline: false,
				result: "<h3>Test</h3>",
			},
		},
		{
			name: "should render the correct elements when heading 4 is chosen",
			args: {
				controlTestId: `${testIds.TEXT_EDITOR_CONTROL}:heading-4`,
				menuTestId: testIds.TEXT_EDITOR_HEADING_MENU,
				inline: false,
				result: "<h4>Test</h4>",
			},
		},
		{
			name: "should render the correct elements when heading 5 is chosen",
			args: {
				controlTestId: `${testIds.TEXT_EDITOR_CONTROL}:heading-5`,
				menuTestId: testIds.TEXT_EDITOR_HEADING_MENU,
				inline: false,
				result: "<h5>Test</h5>",
			},
		},
		{
			name: "should render the correct elements when heading 6 is chosen",
			args: {
				controlTestId: `${testIds.TEXT_EDITOR_CONTROL}:heading-6`,
				menuTestId: testIds.TEXT_EDITOR_HEADING_MENU,
				inline: false,
				result: "<h6>Test</h6>",
			},
		},
	];

	testArray(formattingTests, async ({ controlTestId, menuTestId, inline, result, value }) => {
		const onChangeMock = vi.fn();

		const { user } = await setup({
			onChange: onChangeMock,
			value,
		});

		const canvas = screen.getByTestId(testIds.TEXT_EDITOR_CANVAS);
		const menu = menuTestId && screen.getByTestId(menuTestId);

		if (inline) {
			if (menu) {
				await user.click(menu);
			}

			const { formatAndType, selectAndFormat } = result;

			await user.click(screen.getByTestId(controlTestId));
			await waitFor(() => expect(canvas).toHaveFocus());
			await user.type(canvas, "A");

			expect(onChangeMock).toBeCalledWith(formatAndType);

			await user.tripleClick(canvas);
			if (menu) {
				await user.click(menu);
			}
			const [control] = screen.getAllByTestId(controlTestId);
			await user.click(control);

			expect(onChangeMock).toBeCalledWith(selectAndFormat);
		} else {
			await user.tripleClick(canvas);

			if (menu) {
				await user.click(menu);
			}

			await user.click(screen.getByTestId(controlTestId));

			expect(onChangeMock).toBeCalledWith(result);
		}
	});

	it("should render the correct elements when an image is added", async () => {
		const onChangeMock = vi.fn();

		const { user } = await setup({ value: "", onChange: onChangeMock });

		await user.click(screen.getByTestId(`${testIds.TEXT_EDITOR_CONTROL}:menu-4-1`));
		await user.click(screen.getAllByTestId(`${testIds.TEXT_EDITOR_CONTROL}:image`)[0]);

		const source = screen.getByLabelText("Source*");
		const submit = screen.getByRole("button", { name: "Submit" });

		await user.type(source, "https://www.placehold.it/200");
		await user.click(submit);

		expect(onChangeMock).toBeCalledWith("<p><img src=\"https://www.placehold.it/200\"></p>");
		await waitFor(() => expect(screen.getByTestId(testIds.TEXT_EDITOR_CANVAS)).toHaveFocus());
	});

	it("should cancel the image form with the keyboard and restore editor focus", async () => {
		const onChangeMock = vi.fn();
		const { user } = await setup({ value: "", onChange: onChangeMock });

		await user.click(screen.getByTestId(`${testIds.TEXT_EDITOR_CONTROL}:menu-4-1`));
		await user.click(screen.getAllByTestId(`${testIds.TEXT_EDITOR_CONTROL}:image`)[0]);

		const canvas = screen.getByTestId(testIds.TEXT_EDITOR_CANVAS);
		const dialog = screen.getByRole("dialog", { name: "Edit image" });
		const source = screen.getByLabelText("Source*");
		const cancel = within(dialog).getByRole("button", { name: "Cancel" });

		expect(dialog).toHaveAttribute("aria-modal", "true");
		await waitFor(() => expect(source).toHaveFocus());
		await user.type(source, "https://example.com/cancelled.png");
		await user.tab();
		await user.tab();
		await user.tab();
		expect(cancel).toHaveFocus();

		await user.keyboard("{Enter}");

		expect(dialog).not.toBeInTheDocument();
		await waitFor(() => expect(canvas).toHaveFocus());
		expect(onChangeMock).not.toBeCalled();
	});

	it("should close the image form with Escape without requiring a source", async () => {
		const onChangeMock = vi.fn();
		const { user } = await setup({ value: "", onChange: onChangeMock });

		await user.click(screen.getByTestId(`${testIds.TEXT_EDITOR_CONTROL}:menu-4-1`));
		await user.click(screen.getAllByTestId(`${testIds.TEXT_EDITOR_CONTROL}:image`)[0]);

		const canvas = screen.getByTestId(testIds.TEXT_EDITOR_CANVAS);
		const source = screen.getByLabelText("Source*");
		await waitFor(() => expect(source).toHaveFocus());
		await user.keyboard("{Escape}");

		expect(screen.queryByRole("dialog", { name: "Edit image" })).not.toBeInTheDocument();
		await waitFor(() => expect(canvas).toHaveFocus());
		expect(onChangeMock).not.toBeCalled();
	});

	it("should render the correct elements when an image is added using custom image handler", async () => {
		const onImageMock = vi.fn<TextEditorInputSettings["onImage"]>(({ updateImage }) => updateImage({
			src: "https://www.placehold.it/200",
			alt: "Placeholder Image",
		}));

		const onChangeMock = vi.fn();

		const { user } = await setup({
			value: "",
			onChange: onChangeMock,
			fieldDef: {
				...defaultFieldDef,
				inputSettings: {
					...defaultFieldDef.inputSettings,
					onImage: onImageMock,
				},
			},
		});

		await user.click(screen.getByTestId(`${testIds.TEXT_EDITOR_CONTROL}:menu-4-1`));
		await user.click(screen.getAllByTestId(`${testIds.TEXT_EDITOR_CONTROL}:image`)[0]);

		expect(onChangeMock).toBeCalledWith("<p><img src=\"https://www.placehold.it/200\" alt=\"Placeholder Image\"></p>");
	});

	it("should show the link control in the floating toolbar if a link is active in the current selection", async () => {
		const { user } = await setup({ value: "<p><a href=\"https://www.example.com\">Test Link</a></p>" });

		const canvas = screen.getByTestId(testIds.TEXT_EDITOR_CANVAS);
		await user.click(canvas);
		expect(canvas).toHaveFocus();
		await user.keyboard("{ArrowLeft}");
		const toolbar = screen.getByTestId(testIds.TEXT_EDITOR_FLOATING_TOOLBAR);
		expect(toolbar).toBeInTheDocument();
		const control = within(toolbar).getByTestId(`${testIds.TEXT_EDITOR_CONTROL}:link`);
		expect(control).toBeInTheDocument();
	});

	it("should render the correct elements when a link is added", async () => {
		const onChangeMock = vi.fn();

		const { user } = await setup({ value: "", onChange: onChangeMock });

		await user.click(screen.getByTestId(`${testIds.TEXT_EDITOR_CONTROL}:link`));

		const url = screen.getByLabelText("URL*");
		const text = screen.getByLabelText("Text*");

		await user.type(url, "example.com");
		await user.type(text, "Test Link");
		await user.click(screen.getByRole("button", { name: "Submit" }));

		expect(onChangeMock).toBeCalledWith("<p><a target=\"\" rel=\"noopener noreferrer nofollow\" href=\"https://example.com\">Test Link</a></p>");
		await waitFor(() => expect(screen.getByTestId(testIds.TEXT_EDITOR_CANVAS)).toHaveFocus());
	});

	it("should cancel the link form with the keyboard and restore editor focus", async () => {
		const onChangeMock = vi.fn();
		const { user } = await setup({ value: "", onChange: onChangeMock });

		await user.click(screen.getByTestId(`${testIds.TEXT_EDITOR_CONTROL}:link`));

		const canvas = screen.getByTestId(testIds.TEXT_EDITOR_CANVAS);
		const dialog = screen.getByRole("dialog", { name: "Edit link" });
		const url = screen.getByLabelText("URL*");
		const cancel = within(dialog).getByRole("button", { name: "Cancel" });

		await waitFor(() => expect(url).toHaveFocus());
		await user.tab();
		await user.tab();
		await user.tab();
		await user.tab();
		expect(cancel).toHaveFocus();

		await user.keyboard("{Enter}");

		expect(dialog).not.toBeInTheDocument();
		await waitFor(() => expect(canvas).toHaveFocus());
		expect(onChangeMock).not.toBeCalled();
	});

	it("should preserve an existing link when its form is closed with Escape", async () => {
		const value = "<p><a href=\"https://www.example.com\">Test Link</a></p>";
		const onChangeMock = vi.fn();
		const { user } = await setup({ value, onChange: onChangeMock });
		const canvas = screen.getByTestId(testIds.TEXT_EDITOR_CANVAS);

		await user.click(canvas);
		await user.keyboard("{ArrowLeft}");
		const toolbar = screen.getByTestId(testIds.TEXT_EDITOR_FLOATING_TOOLBAR);
		await user.click(within(toolbar).getByTestId(`${testIds.TEXT_EDITOR_CONTROL}:link`));

		const url = screen.getByLabelText("URL*");
		await waitFor(() => expect(url).toHaveFocus());
		await user.clear(url);
		await user.type(url, "https://example.com/changed");
		await user.keyboard("{Escape}");

		expect(screen.queryByRole("dialog", { name: "Edit link" })).not.toBeInTheDocument();
		await waitFor(() => expect(canvas).toHaveFocus());
		expect(canvas.querySelector("a")).toHaveAttribute("href", "https://www.example.com");
		expect(onChangeMock).not.toBeCalled();
	});

	it("should still remove an existing link from the node form", async () => {
		const onChangeMock = vi.fn();
		const { user } = await setup({
			value: "<p><a href=\"https://www.example.com\">Test Link</a></p>",
			onChange: onChangeMock,
		});
		const canvas = screen.getByTestId(testIds.TEXT_EDITOR_CANVAS);

		await user.click(canvas);
		await user.keyboard("{ArrowLeft}");
		const toolbar = screen.getByTestId(testIds.TEXT_EDITOR_FLOATING_TOOLBAR);
		await user.click(within(toolbar).getByTestId(`${testIds.TEXT_EDITOR_CONTROL}:link`));
		await user.click(screen.getByRole("button", { name: "Remove" }));

		expect(screen.queryByRole("dialog", { name: "Edit link" })).not.toBeInTheDocument();
		await waitFor(() => expect(canvas).toHaveFocus());
		expect(onChangeMock).toBeCalledWith("<p>Test Link</p>");
	});

	it("should close a new link form with Escape without submitting it", async () => {
		const onChangeMock = vi.fn();
		const { user } = await setup({ value: "", onChange: onChangeMock });

		await user.click(screen.getByTestId(`${testIds.TEXT_EDITOR_CONTROL}:link`));
		await waitFor(() => expect(screen.getByLabelText("URL*")).toHaveFocus());
		await user.keyboard("{Escape}");

		expect(screen.queryByRole("dialog", { name: "Edit link" })).not.toBeInTheDocument();
		await waitFor(() => expect(screen.getByTestId(testIds.TEXT_EDITOR_CANVAS)).toHaveFocus());
		expect(onChangeMock).not.toBeCalled();
	});

	it("should render the correct elements when a link is added using custom link handler", async () => {
		const onLinkMock = vi.fn<TextEditorInputSettings["onLink"]>(({ updateLink }) => updateLink({
			url: "example.com",
			text: "Test Link",
		}));

		const onChangeMock = vi.fn();

		const { user } = await setup({
			value: "",
			onChange: onChangeMock,
			fieldDef: {
				...defaultFieldDef,
				inputSettings: {
					...defaultFieldDef.inputSettings,
					onLink: onLinkMock,
				},
			},
		});

		await user.click(screen.getByTestId(`${testIds.TEXT_EDITOR_CONTROL}:link`));

		expect(onChangeMock).toBeCalledWith("<p><a target=\"\" rel=\"noopener noreferrer nofollow\" href=\"https://example.com\">Test Link</a></p>");
	});

	it("should hide the floating toolbar if there are no selection types", async () => {
		const { user } = await setup({ value: "<p><a href=\"https://www.example.com\">Test Link</a></p>" });

		const canvas = screen.getByTestId(testIds.TEXT_EDITOR_CANVAS);

		await user.click(canvas);
		expect(canvas).toHaveFocus();
		await user.keyboard("{ArrowLeft}");
		const toolbar = screen.getByTestId(testIds.TEXT_EDITOR_FLOATING_TOOLBAR);
		expect(toolbar).toBeInTheDocument();
		await user.tripleClick(canvas);
		await user.keyboard("{Backspace}");
		expect(toolbar).not.toBeInTheDocument();
	});

	it("should close the node form when user clicks outside", async () => {
		const { user } = await setup();

		const canvas = screen.getByTestId(testIds.TEXT_EDITOR_CANVAS);
		await user.click(screen.getByTestId(`${testIds.TEXT_EDITOR_CONTROL}:link`));
		const nodeForm = screen.getByTestId(testIds.TEXT_EDITOR_NODE_FORM);
		expect(nodeForm).toBeInTheDocument();
		await user.click(canvas);
		expect(nodeForm).not.toBeInTheDocument();
		await waitFor(() => expect(canvas).toHaveFocus());
	});

	it("should fire the on blur handler when the date picker is closed", async () => {
		const onBlurMock = vi.fn();

		const { user } = await setup({ onBlur: onBlurMock });

		const canvas = screen.getByTestId(testIds.TEXT_EDITOR_CANVAS);
		await user.click(canvas);
		expect(canvas).toHaveFocus();
		await user.keyboard("{Tab}");
		expect(onBlurMock).toBeCalled();
	});

	it("should not get caught in an update loop when controlled", async () => {
		const { user } = await setup(undefined, { stateful: true });

		const canvas = screen.getByTestId(testIds.TEXT_EDITOR_CANVAS);
		await user.click(canvas);
		await user.keyboard("abc");
	});

	it("should not throw an error but warn when malformed HTML is provided in the source tab", async () => {
		const warnMock = vi.spyOn(console, "warn").mockImplementation(() => null);
		const { user } = await setup(undefined, { stateful: true });

		const source = screen.getByRole("button", { name: "Source" });
		const visual = screen.getByRole("button", { name: "Visual" });
		expect(source).toBeInTheDocument();
		expect(visual).toBeInTheDocument();
		await user.click(source);
		const textArea = screen.getByRole("textbox");
		await user.click(textArea);
		await user.paste("<Foo<>>");
		await user.click(visual);
		expect(warnMock).toBeCalled();
	});

	it("should render the skeleton components if skeleton is truthy", async () => {
		await setup({ skeleton: true });

		expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
		expect(screen.queryByTestId(testIds.FORM_FIELD_SKELETON)).toBeInTheDocument();
	});

	it("should accept script in HTML content without executing it", async () => {
		const alertMock = vi.spyOn(window, "alert");

		await setup({ value: "<p>Test!</p><script>alert(\"Test\");</script>" });

		expect(screen.getByTestId(testIds.TEXT_EDITOR_SCRIPT_NODE)).toBeInTheDocument();
		expect(alertMock).not.toBeCalled();
	});

	it("should expose accessible name, aria-haspopup, and aria-expanded on toolbar menu triggers", async () => {
		const { user } = await setup();

		const moreFormatting = screen.getByRole("button", { name: "More formatting" });
		const moreAlignment = screen.getByRole("button", { name: "More alignment" });
		const moreBlocks = screen.getByRole("button", { name: "More blocks" });
		const headings = screen.getByRole("button", { name: "Normal Text" });

		for (const trigger of [moreFormatting, moreAlignment, moreBlocks, headings]) {
			expect(trigger).toHaveAttribute("aria-haspopup", "menu");
			expect(trigger).toHaveAttribute("aria-expanded", "false");
		}

		await user.click(moreFormatting);
		expect(moreFormatting).toHaveAttribute("aria-expanded", "true");
		expect(screen.getByRole("menu")).toBeInTheDocument();

		await user.keyboard("{Escape}");
		expect(moreFormatting).toHaveAttribute("aria-expanded", "false");

		await user.click(headings);
		expect(headings).toHaveAttribute("aria-expanded", "true");
		expect(screen.getByRole("menu")).toBeInTheDocument();

		await user.keyboard("{Escape}");
		expect(headings).toHaveAttribute("aria-expanded", "false");
	});

	it("should fall back to 'More options' aria-label for unnamed array-shorthand menus", async () => {
		await setup({
			fieldDef: {
				...defaultFieldDef,
				inputSettings: {
					controls: [
						[[["underline", "strike"]]],
					],
				},
			},
		});

		const moreOptions = screen.getByRole("button", { name: "More options" });
		expect(moreOptions).toHaveAttribute("aria-haspopup", "menu");
		expect(moreOptions).toHaveAttribute("aria-expanded", "false");
	});

	it("should omit aria-selected and expose aria-keyshortcuts without embedding shortcuts in menuitem names", async () => {
		const { user } = await setup();

		await user.click(screen.getByRole("button", { name: "More alignment" }));
		const alignRight = screen.getByRole("menuitem", { name: "Align Right" });
		expect(alignRight).not.toHaveAttribute("aria-selected");
		expect(alignRight).toHaveAttribute("aria-keyshortcuts", "Control+Shift+R");
		await user.keyboard("{Escape}");

		await user.click(screen.getByRole("button", { name: "Normal Text" }));
		const heading1 = screen.getByRole("menuitem", { name: "Heading 1" });
		const normalText = screen.getByRole("menuitem", { name: "Normal Text" });
		expect(heading1).not.toHaveAttribute("aria-selected");
		expect(heading1).toHaveAttribute("aria-keyshortcuts", "Control+Alt+1");
		expect(normalText).not.toHaveAttribute("aria-selected");
		expect(normalText).toHaveAttribute("aria-keyshortcuts", "Control+Alt+0");
	});

	it("should map shortcut definitions to canonical aria-keyshortcuts names for PC and Mac", () => {
		const userAgentSpy = vi.spyOn(window.navigator, "userAgent", "get");
		try {
			userAgentSpy.mockReturnValue("Mozilla/5.0 (Windows NT 10.0; Win64; x64)");
			expect(getAriaKeyShortcuts({ pc: "Ctrl+Shift+R", mac: "Cmd+Shift+R" })).toBe("Control+Shift+R");
			expect(getAriaKeyShortcuts({ pc: "Ctrl+Alt+0", mac: "Cmd+Alt+0" })).toBe("Control+Alt+0");

			userAgentSpy.mockReturnValue("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)");
			expect(getAriaKeyShortcuts({ pc: "Ctrl+Shift+R", mac: "Cmd+Shift+R" })).toBe("Meta+Shift+R");
			expect(getAriaKeyShortcuts({ pc: "Ctrl+Shift+R", mac: "⌘+⇧+R" })).toBe("Meta+Shift+R");
			expect(getAriaKeyShortcuts({ pc: "Ctrl+Alt+0", mac: "⌃+⌥+0" })).toBe("Control+Alt+0");
		} finally {
			userAgentSpy.mockRestore();
		}
	});

	// TODO: assert styles when we've migrated to emotion

	// TODO I can't get this passing and I have no idea why.
	// it("should show the image control in the floating toolbar if an image is active in the current selection", async () => {
	// 	const { user } = await setup({ value: "<p><img src=\"https://placehold.co/100x100\"></p>" });

	// 	const canvas = screen.getByTestId(testIds.TEXT_EDITOR_CANVAS);
	// 	const image = canvas.querySelector("img");
	// 	expect(image).toBeInTheDocument();
	// 	await user.click(canvas);
	// 	expect(canvas).toHaveFocus();
	// 	await user.keyboard("{ArrowLeft}");
	// 	await new Promise((resolve) => setTimeout(() => resolve(null), 1000));
	// 	const toolbar = screen.getByTestId(testIds.TEXT_EDITOR_FLOATING_TOOLBAR);
	// 	expect(toolbar).toBeInTheDocument();
	// 	const control = within(toolbar).getByTestId(`${testIds.TEXT_EDITOR_CONTROL}:image`);
	// 	expect(control).toBeInTheDocument();
	// });
});
