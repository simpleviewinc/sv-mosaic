import type { ReactElement } from "react";
import type Monaco from "monaco-editor";

import React, { memo, useCallback, useEffect, useMemo, useRef } from "react";
import Editor from "@monaco-editor/react";

import type { MonacoCodeEditorProps } from "./FormFieldCodeTypes";

const verticalPadding = 8;
const scrollbarBuffer = 12;

const MonacoCodeEditor = ({
	theme = "light",
	language,
	autogrow,
	onMount,
	monacoOptions = {},
	disabled,
	id,
	value,
	onChange,
	...props
}: MonacoCodeEditorProps): ReactElement => {
	const editorRef = useRef<null | { editor: Monaco.editor.IStandaloneCodeEditor; monaco: typeof Monaco }>(null);

	const applyTextareaId = useCallback((editor: Monaco.editor.IStandaloneCodeEditor, nextId?: string) => {
		const textarea = editor.getDomNode()?.querySelector("textarea");

		if (!textarea) {
			return;
		}

		if (nextId) {
			textarea.id = nextId;
			const label = document.querySelector(`label[for="${CSS.escape(nextId)}"]`);
			const labelText = label?.textContent?.replace(/\*$/, "").trim();
			// Prefer the form field label over Monaco's default "Editor content" name.
			if (labelText) {
				editor.updateOptions({ ariaLabel: labelText });
			} else {
				textarea.removeAttribute("aria-label");
			}
		} else {
			textarea.removeAttribute("id");
		}
	}, []);
	const providedHeight = "height" in props ? props.height : 300;
	const minHeight = "minHeight" in props ? props.minHeight : 200;
	const maxHeight = "maxHeight" in props ? props.maxHeight : Infinity;

	const lineCount = editorRef.current?.editor?.getModel()?.getLineCount() ?? 4;
	const innerHeight = Math.max(lineCount * 19, minHeight);
	const height = autogrow ? Math.min(Math.max(lineCount * 19, minHeight), maxHeight) + verticalPadding * 2 + scrollbarBuffer : providedHeight;

	const options = useMemo<Monaco.editor.IStandaloneEditorConstructionOptions>(() => ({
		minimap: { enabled: false },
		...monacoOptions,
		// When a form field id is provided, the visible <label htmlFor> supplies the name.
		...(id ? { ariaLabel: "" } : {}),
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
	}), [autogrow, disabled, id, innerHeight, maxHeight, monacoOptions]);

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
		applyTextareaId(editor, id);

		if (onMount) {
			onMount(editor, monaco);
		}

		const model = editor.getModel();
		if (model) {
			model.setEOL(monaco.editor.EndOfLineSequence.LF);
		}

		setTheme(theme);
		setLanguage(language);
	}, [applyTextareaId, id, onMount, setTheme, theme, setLanguage, language]);

	useEffect(() => setTheme(theme), [setTheme, theme]);
	useEffect(() => setLanguage(language), [setLanguage, language]);
	useEffect(() => {
		if (!editorRef.current) {
			return;
		}

		applyTextareaId(editorRef.current.editor, id);
	}, [applyTextareaId, id]);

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
