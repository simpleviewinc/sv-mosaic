import type { ReactElement } from "react";
import type { EditorOptions, Extensions } from "@tiptap/react";

import React, { useState, useMemo, useEffect, useRef, useCallback, memo } from "react";
import { useEditor } from "@tiptap/react";
import Skeleton from "@mui/material/Skeleton";

import type { SelectionType, FloatingToolbarState, EditorMode, NodeFormState, TextEditorInputSettings, TextEditorData } from "./FormFieldTextEditorTypes";
import type { MosaicFieldProps } from "../FieldTypes";

import { Editor, CodeView, StyledTextEditor } from "./FormFieldTextEditor.styled";
import { NodeForm } from "./NodeForm/NodeForm";
import { ToolbarControls, ModeSwitch } from "./Toolbar";
import { transformScriptTags } from "./Extensions/Script";
import { isEmptyDOM } from "@root/utils/dom/isEmptyDOM";
import { FloatingToolbar } from "./FloatingToolbar";
import { arrayDifference } from "@root/utils/array";
import { getDefaultExtensions } from "./Extensions/defaultExtensions";
import { escapeHtml } from "@root/utils/dom/escapeHtml";
import testIds from "@root/utils/testIds";
import { defaultControls, floatingControls, selectionVirtualElement } from "./textEditorUtils";
import PrimaryToolbar from "./Toolbar/PrimaryToolbar";
import MonacoCodeEditor from "../FormFieldCode/MonacoCodeEditor";

const defaultWordWrap = "on";

function FormFieldTextEditorUnmemo({
	value = "",
	onChange,
	onBlur: onBlurProvided,
	fieldDef: {
		inputSettings: providedInputSettings = {},
		name: fieldName,
		label,
		hideLabel,
	},
	disabled,
	skeleton,
	error,
	id,
	instructionTextId,
}: MosaicFieldProps<"textEditor", TextEditorInputSettings, TextEditorData>): ReactElement {
	const {
		extensions: providedExtensions,
		controls = defaultControls,
		autolink = true,
		minHeight,
		maxHeight,
	} = providedInputSettings;
	const [mode, setMode] = useState<EditorMode>("visual");
	const [focus, setFocus] = useState(false);
	const floatingToolbarBusy = useRef(false);

	const monacoOptions = useMemo<TextEditorInputSettings["monacoOptions"]>(() => ({
		wordWrap: defaultWordWrap,
		...providedInputSettings.monacoOptions || {},
	}), [providedInputSettings.monacoOptions]);

	const [floatingToolbar, setFloatingToolbar] = useState<FloatingToolbarState>({
		open: false,
		selectionTypes: [],
	});
	const [nodeForm, _setNodeForm] = useState<NodeFormState | null>(null);
	const nodeFormWasOpen = useRef(false);

	const setNodeForm: typeof _setNodeForm = (value) => {
		floatingToolbarBusy.current = false;
		_setNodeForm(value);
	};

	const extensions = useMemo<Extensions>(() => providedExtensions || getDefaultExtensions({ autolink }), [autolink, providedExtensions]);

	const updatesBlocked = useRef(false);
	const lastValidContent = useRef<string>(value);

	const onSelectionUpdate: EditorOptions["onSelectionUpdate"] = useCallback(({ editor }) => {
		setFloatingToolbar((state) => {
			const { view } = editor;
			const { state: { selection: { from, to } } } = view;

			const selectionTypes: SelectionType[] = [];
			const linkActive = editor.isActive("link");
			const imageActive = editor.isActive("image");

			if (linkActive) {
				selectionTypes.push("link");
			}

			if (imageActive) {
				selectionTypes.push("image");
			} else if (from !== to) {
				selectionTypes.push("formatting");
			}

			const open = selectionTypes.length > 0;

			if (!open) {
				if (!state.open) {
					return state;
				}

				return {
					open: false,
					selectionTypes: [],
				};
			}

			return {
				open: true,
				anchor: selectionVirtualElement(editor),
				// Avoid a new array if it's the same to support downstream memoisation.
				selectionTypes: arrayDifference(state.selectionTypes, selectionTypes).length ? selectionTypes : state.selectionTypes,
			};
		});
	}, []);

	const onFocus = () => setFocus(true);

	const onBlur = () => {
		if (onBlurProvided) {
			onBlurProvided();
		}

		setFocus(false);
	};

	const editor = useEditor({
		content: String(value),
		extensions,
		onUpdate: ({ editor }) => {
			updatesBlocked.current = true;

			const content = isEmptyDOM(editor.view.dom) ? "" : escapeHtml(transformScriptTags(editor.getHTML()));
			lastValidContent.current = content;
			onChange(content);
		},
		onSelectionUpdate,
		editorProps: {
			attributes: {
				"data-testid": testIds.TEXT_EDITOR_CANVAS,
				role: "textbox",
				"aria-multiline": "true",
				...(id ? { id } : {}),
				...(fieldName ? { "aria-labelledby": `${fieldName}-label` } : {}),
				...(instructionTextId ? { "aria-describedby": instructionTextId } : {}),
			},
		},
		editable: !disabled,
	}, [disabled, extensions, fieldName, id, instructionTextId]);

	const inputSettings = useMemo<TextEditorInputSettings>(() => ({
		...providedInputSettings,
		onLink: providedInputSettings.onLink || (({ updateLink, isTextBased, ...values }) => setNodeForm({
			open: true,
			type: "link",
			values,
			anchorEl: selectionVirtualElement(editor),
			isTextBased,
			update: (...params) => {
				setNodeForm(null);
				updateLink(...params);
			},
		})),
		onImage: providedInputSettings.onImage || (({ updateImage, ...values }) => setNodeForm({
			open: true,
			type: "image",
			values,
			anchorEl: selectionVirtualElement(editor),
			update: (...params) => {
				setNodeForm(null);
				updateImage(...params);
			},
		})),
	}), [editor, providedInputSettings]);

	useEffect(() => {
		if (updatesBlocked.current) {
			updatesBlocked.current = false;
			return;
		}

		if (!editor) {
			return;
		}

		try {
			const content = String(value);
			editor.commands.setContent(content, false);
			lastValidContent.current = content;
		} catch (error) {
			editor.commands.setContent(lastValidContent.current, false);
			console.warn("Could not set rich text content for given value", { error, value });
		}
	}, [editor, value]);

	useEffect(() => {
		const nodeFormOpen = Boolean(nodeForm?.open);
		const restoreFocus = nodeFormWasOpen.current && !nodeFormOpen;
		nodeFormWasOpen.current = nodeFormOpen;

		if (!restoreFocus) {
			return;
		}

		const frame = window.requestAnimationFrame(() => {
			if (!editor.isDestroyed) {
				editor.chain().focus().run();
			}
		});

		return () => window.cancelAnimationFrame(frame);
	}, [editor, nodeForm?.open]);

	const closeNodeForm = () => {
		setNodeForm((state) => ({ ...state, open: false }));
	};

	if (skeleton) {
		return (
			<Skeleton
				variant="rectangular"
				width="100%"
				height={130}
				data-testid={testIds.FORM_FIELD_SKELETON}
			/>
		);
	}

	if (!editor) {
		return null;
	}

	return (
		<StyledTextEditor
			$focus={focus}
			$disabled={disabled}
			$error={Boolean(error)}
		>
			<ModeSwitch
				mode={mode}
				onChange={setMode}
				error={Boolean(error)}
			/>
			{mode === "visual" && (
				<PrimaryToolbar>
					<ToolbarControls
						editor={editor}
						controls={controls}
						inputSettings={inputSettings}
						disabled={disabled}
						horizontalSeparator
					/>
				</PrimaryToolbar>
			)}
			{mode === "code" ? (
				<CodeView>
					<MonacoCodeEditor
						id={id}
						aria-labelledby={fieldName && label?.trim() && !hideLabel ? `${fieldName}-label` : undefined}
						value={value}
						onChange={onChange}
						disabled={disabled}
						language="html"
						autogrow
						monacoOptions={monacoOptions}
					/>
				</CodeView>
			) : (
				<Editor
					editor={editor}
					onFocus={onFocus}
					onBlur={onBlur}
					disabled={disabled}
					$minHeight={minHeight}
					$maxHeight={maxHeight}
				/>
			)}
			{nodeForm && (
				<NodeForm
					{...nodeForm}
					editor={editor}
					onClose={closeNodeForm}
				/>
			)}
			{(focus || floatingToolbarBusy.current) && (!nodeForm || !nodeForm.open) && (
				<FloatingToolbar
					{...floatingToolbar}
					editor={editor}
					controls={floatingControls}
					inputSettings={inputSettings}
					isBusy={floatingToolbarBusy}
				/>
			)}
		</StyledTextEditor>
	);
}

export const FormFieldTextEditor = memo(FormFieldTextEditorUnmemo);
