import type { ReactElement } from "react";
import type Monaco from "monaco-editor";

import React, { memo, useCallback, useEffect, useMemo, useRef } from "react";
import Editor from "@monaco-editor/react";

import type { MonacoCodeEditorProps } from "./FormFieldCodeTypes";

const verticalPadding = 8;
const scrollbarBuffer = 12;

type InputAttributes = Pick<MonacoCodeEditorProps, "id" | "aria-labelledby">;

/**
 * With EditContext (Chrome, Edge) Monaco types into `.native-edit-context`
 * and its textarea is an inert, aria-hidden IME helper. Otherwise the
 * textarea is the input.
 */
const getInputElement = (domNode: HTMLElement): HTMLElement | null =>
	domNode.querySelector<HTMLElement>(".native-edit-context") ?? domNode.querySelector("textarea");

const applyInputAttributes = (editor: Monaco.editor.IStandaloneCodeEditor, { id, "aria-labelledby": labelledBy }: InputAttributes) => {
	const domNode = editor.getDomNode();
	const input = domNode && getInputElement(domNode);

	if (!domNode || !input) {
		return;
	}

	domNode.querySelectorAll(".native-edit-context, textarea").forEach(el => {
		if (el !== input && id && el.id === id) {
			el.removeAttribute("id");
		}
	});

	if (id) {
		input.id = id;
	} else {
		input.removeAttribute("id");
	}

	if (labelledBy) {
		input.setAttribute("aria-labelledby", labelledBy);
	} else {
		input.removeAttribute("aria-labelledby");
	}

	// Keep Monaco's "Editor content" name as a fallback when the label is not rendered.
	if (labelledBy && input.ownerDocument.getElementById(labelledBy)) {
		input.removeAttribute("aria-label");
	}
};

const MonacoCodeEditor = ({
	theme = "light",
	language,
	autogrow,
	onMount,
	monacoOptions = {},
	disabled,
	id,
	"aria-labelledby": ariaLabelledBy,
	value,
	onChange,
	...props
}: MonacoCodeEditorProps): ReactElement => {
	const editorRef = useRef<null | { editor: Monaco.editor.IStandaloneCodeEditor; monaco: typeof Monaco }>(null);
	const inputAttributesRef = useRef<InputAttributes>({ id, "aria-labelledby": ariaLabelledBy });
	inputAttributesRef.current = { id, "aria-labelledby": ariaLabelledBy };
	const configListenerRef = useRef<null | Monaco.IDisposable>(null);
	const providedHeight = "height" in props ? props.height : 300;
	const minHeight = "minHeight" in props ? props.minHeight : 200;
	const maxHeight = "maxHeight" in props ? props.maxHeight : Infinity;

	const lineCount = editorRef.current?.editor?.getModel()?.getLineCount() ?? 4;
	const innerHeight = Math.max(lineCount * 19, minHeight);
	const height = autogrow ? Math.min(Math.max(lineCount * 19, minHeight), maxHeight) + verticalPadding * 2 + scrollbarBuffer : providedHeight;

	const options = useMemo<Monaco.editor.IStandaloneEditorConstructionOptions>(() => ({
		minimap: { enabled: false },
		...monacoOptions,
		fixedOverflowWidgets: true,
		readOnly: disabled,
		readOnlyMessage: { value: "Cannot edit disabled field" },
		...(autogrow ? {
			scrollbar: {
				alwaysConsumeMouseWheel: false,
				vertical: innerHeight < maxHeight ? "hidden" : "visible",
				handleMouseWheel: innerHeight < maxHeight ? false : true,
			},
			scrollBeyondLastLine: false,
		} : {
			scrollbar: {
				alwaysConsumeMouseWheel: false,
				vertical: "visible",
				handleMouseWheel: true,
			},
			scrollBeyondLastLine: true,
		}),
		padding: {
			top: verticalPadding,
			bottom: verticalPadding,
		},
	}), [autogrow, disabled, innerHeight, maxHeight, monacoOptions]);

	const setTheme = useCallback((theme: MonacoCodeEditorProps["theme"]) => {
		if (!editorRef?.current?.monaco) {
			return;
		}

		const { monaco } = editorRef.current;

		if (theme === "light") {
			monaco.editor.defineTheme("mosaic-light", {
				base: "vs",
				inherit: true,
				rules: [],
				colors: {
					"editor.background": "#fafafa",
				},
			});

			monaco.editor.setTheme("mosaic-light");
		} else if (theme === "dark") {
			monaco.editor.setTheme("vs-dark");
		} else {
			monaco.editor.defineTheme("custom", theme);
			monaco.editor.setTheme("custom");
		}
	}, []);

	const setLanguage = useCallback((language: string | undefined) => {
		if (!editorRef?.current?.monaco || !language) {
			return;
		}

		const { editor, monaco } = editorRef.current;
		const model = editor.getModel();

		if (model) {
			monaco.editor.setModelLanguage(model, language);
		}
	}, []);

	const handleEditorMount = useCallback((editor: Monaco.editor.IStandaloneCodeEditor, monaco: typeof Monaco) => {
		editorRef.current = { editor, monaco };
		applyInputAttributes(editor, inputAttributesRef.current);

		configListenerRef.current?.dispose();
		// Monaco restores its aria-label while handling an options change, so re-apply once it is done.
		configListenerRef.current = editor.onDidChangeConfiguration(() => {
			queueMicrotask(() => applyInputAttributes(editor, inputAttributesRef.current));
		});

		if (onMount) {
			onMount(editor, monaco);
		}

		const model = editor.getModel();
		if (model) {
			model.setEOL(monaco.editor.EndOfLineSequence.LF);
		}

		setTheme(theme);
		setLanguage(language);
	}, [onMount, setTheme, theme, setLanguage, language]);

	useEffect(() => setTheme(theme), [setTheme, theme]);
	useEffect(() => setLanguage(language), [setLanguage, language]);
	// Re-apply after id changes and after options/height sync so Monaco cannot restore its default aria-label.
	useEffect(() => {
		if (!editorRef.current) {
			return;
		}

		applyInputAttributes(editorRef.current.editor, { id, "aria-labelledby": ariaLabelledBy });
	}, [ariaLabelledBy, height, id, options]);

	useEffect(() => () => configListenerRef.current?.dispose(), []);

	return (
		<Editor
			height={height}
			defaultLanguage={language}
			options={options}
			value={value}
			onChange={onChange}
			onMount={handleEditorMount}
		/>
	);
};

export default memo(MonacoCodeEditor);
