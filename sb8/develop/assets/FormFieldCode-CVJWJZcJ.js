import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{useMDXComponents as t}from"./index-D24LeHLf.js";import{M as s}from"./index-BaYE1u_C.js";import{s as d}from"./FormFieldCode.stories-Dc_OfmNb.js";import{H as i}from"./Header-BozJw8-9.js";import"./index-wekxHvEx.js";import"./iframe-Dzb-dnNE.js";import"./index-DzOTb6QP.js";import"./index-gSqf9uqI.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";import"./index-fUeg8i2w.js";import"./MosaicContext-Cf8QHMUu.js";import"./ButtonBase-KF-AXSLV.js";import"./mergeSlotProps-gC-aI9xF.js";import"./identifier-DTwONvcJ.js";import"./sizes-BeWafy6f.js";import"./generateUtilityClasses-9qetosTM.js";import"./emotion-react.browser.esm-CNecH22r.js";import"./TitleWrapper-CgoP9ljU.js";import"./styled-components.browser.esm-DDzsJbQW.js";import"./Button-CcdViSZ5.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./useId-69YouNVI.js";import"./CircularProgress-Ceo-AcHl.js";import"./index-BMiqk0dF.js";import"./useTooltip-BTvsaUjY.js";import"./Popover-Dt_bU2ft.js";import"./useTheme-BL4qfrf4.js";import"./useMountWarning-DGOMEmaY.js";import"./createChainedFunction-BO_9K8Jh.js";import"./containerQuery-DwQ6QvMu.js";import"./ChevronLeft-Cez0IQSw.js";import"./createSvgIcon-Bylug1cf.js";import"./Typography-ByjXglyy.js";import"./DisplayText-BWS-vBdr.js";import"./_arrayIncludes-BRwDpvgP.js";import"./ExpandMore-BSQZ6yV9.js";import"./Help-8Vhyq4CY.js";import"./Chip-BKwHUm4y.js";import"./Clear-Bz5yCvUh.js";import"./useMosaicTranslation-oL5qyplY.js";import"./testIds-B6Pox1zA.js";import"./DataViewFilterDropdownButtons-DFyY1fjJ.js";import"./StyledPopperPaper-DJgkvRN1.js";import"./TooltipIcon-C01PloGa.js";import"./ButtonRow-DmGVCDuC.js";import"./DataViewPrimaryFilter.styled-xIq3nM9W.js";import"./Badge-s3xa3C_L.js";import"./Text-CfL2WyGr.js";import"./PickerPanel-DEzqPaEr.js";import"./Add-Cw1G1bK5.js";import"./PageHeader-dY-C6Lag.js";import"./FormFieldText.styled-BRrZRWGn.js";import"./useFormControl-p_2RyLus.js";import"./formControlState-Dq1zat_P.js";import"./GlobalStyles-B8PFJfi-.js";import"./Spinner-BYBXBFu2.js";import"./CheckboxList-CbZORNbn.js";import"./Checkbox-B_c9ZHlJ.js";import"./SwitchBase-CKbjDE3x.js";import"./OptionField-CrCbz6Yw.js";import"./FormGroup-DxxeBiz-.js";import"./MoreVert-DmjRKMAf.js";import"./stable-BFc8HSVh.js";import"./Settings-CTNNu75u.js";import"./scrollbarStyles-Bppt0_t3.js";import"./useEnhancedEffect-CqQDwvBE.js";import"./Snackbar-ioPpkxHG.js";import"./Close-Dnk2-xa8.js";import"./ChipList-DKECqHvC.js";import"./RadioGroup-BUNtiyKo.js";import"./Toggle-_n8KOIuY.js";import"./Dialog-uQl6D4bK.js";import"./ThemeProvider-BEaXIgJE.js";import"./Link-B9gmn1F7.js";import"./Card.styled-D839QVba.js";import"./OpenInNew-DcD6F10g.js";import"./Delete-CzvF2flU.js";import"./CloudDownload-DrFlvQ_H.js";import"./InsertDriveFile-DhnPh48i.js";import"./renderButtons-DP0bGf4C.js";import"./commonFieldControl-LQDYMh-C.js";function r(n){const o={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...t(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(s,{of:d}),`
`,e.jsx(o.h1,{id:"formfieldcode",children:"FormFieldCode"}),`
`,e.jsxs(o.p,{children:[e.jsx("strong",{children:"Field Type:"})," ",e.jsx(o.code,{children:"code"})]}),`
`,e.jsx(o.p,{children:"A form field component that provides a Monaco code editor for entering and editing code. Supports syntax highlighting, themes, and advanced Monaco editor features."}),`
`,e.jsx(o.p,{children:"This component wraps the Monaco editor with form field functionality, allowing it to be used within forms with validation, error handling, and standard field behavior."}),`
`,e.jsx(o.h2,{id:"input-settings",children:"Input Settings"}),`
`,e.jsx(o.p,{children:e.jsx(o.a,{href:"https://github.com/simpleviewinc/sv-mosaic/blob/develop/packages/mosaic/src/components/Field/FormFieldCode/FormFieldCodeTypes.tsx",rel:"nofollow",children:"GitHub Link to Types"})}),`
`,e.jsx(i,{title:"theme"}),`
`,e.jsx(o.p,{children:e.jsx(o.code,{children:'"light" | "dark" | Monaco.editor.IStandaloneThemeData'})}),`
`,e.jsx(o.p,{children:'Visual theme for the Monaco editor. Can be "light", "dark", or a custom theme object. Determines the color scheme and styling of the code editor.'}),`
`,e.jsxs(o.p,{children:[e.jsx(o.strong,{children:"Default:"})," ",e.jsx(o.code,{children:'"light"'})]}),`
`,e.jsx(i,{title:"language"}),`
`,e.jsx(o.p,{children:e.jsx(o.code,{children:"string"})}),`
`,e.jsx(o.p,{children:'Programming language for syntax highlighting and IntelliSense support. Supports any language identifier recognized by Monaco editor (e.g., "javascript", "typescript", "html", "css", "json").'}),`
`,e.jsxs(o.p,{children:[e.jsx(o.strong,{children:"Examples:"})," ",e.jsx(o.code,{children:'"javascript"'})," | ",e.jsx(o.code,{children:'"typescript"'})," | ",e.jsx(o.code,{children:'"html"'})," | ",e.jsx(o.code,{children:'"css"'})," | ",e.jsx(o.code,{children:'"json"'})," | ",e.jsx(o.code,{children:'"markdown"'})]}),`
`,e.jsx(i,{title:"onMount"}),`
`,e.jsx(o.p,{children:e.jsx(o.code,{children:"(editor: Monaco.editor.IStandaloneCodeEditor, monaco: typeof Monaco) => void"})}),`
`,e.jsx(o.p,{children:"Callback function executed when the Monaco editor is mounted and ready. Provides access to the editor instance and Monaco API for advanced configuration."}),`
`,e.jsx(o.p,{children:e.jsx(o.strong,{children:"Parameters:"})}),`
`,e.jsxs(o.ul,{children:[`
`,e.jsxs(o.li,{children:[e.jsx(o.code,{children:"editor"})," - The Monaco editor instance"]}),`
`,e.jsxs(o.li,{children:[e.jsx(o.code,{children:"monaco"})," - The Monaco editor API"]}),`
`]}),`
`,e.jsx(o.p,{children:e.jsx(o.strong,{children:"Example:"})}),`
`,e.jsx(o.pre,{children:e.jsx(o.code,{className:"language-typescript",children:`onMount: (editor, monaco) => {
  editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, () => {
    console.log('Save shortcut pressed');
  });
}
`})}),`
`,e.jsx(i,{title:"monacoOptions"}),`
`,e.jsx(o.p,{children:e.jsx(o.code,{children:"Monaco.editor.IStandaloneEditorConstructionOptions"})}),`
`,e.jsx(o.p,{children:"Advanced Monaco editor configuration options. Allows fine-tuning of editor behavior, appearance, and features."}),`
`,e.jsx(o.p,{children:e.jsx(o.strong,{children:"Example:"})}),`
`,e.jsx(o.pre,{children:e.jsx(o.code,{className:"language-typescript",children:`monacoOptions: {
  fontSize: 16,
  lineNumbers: "on",
  wordWrap: "on",
  minimap: { enabled: false },
  scrollBeyondLastLine: false
}
`})}),`
`,e.jsx(i,{title:"autogrow"}),`
`,e.jsx(o.p,{children:e.jsx(o.code,{children:"boolean"})}),`
`,e.jsx(o.p,{children:"Enables automatic height adjustment based on content. When true, the editor will grow and shrink dynamically."}),`
`,e.jsx(i,{title:"minHeight"}),`
`,e.jsx(o.p,{children:e.jsx(o.code,{children:"number"})}),`
`,e.jsx(o.p,{children:"Minimum height in pixels for the autogrow editor. The editor will never shrink below this height."}),`
`,e.jsxs(o.p,{children:[e.jsx(o.strong,{children:"Default:"})," ",e.jsx(o.code,{children:"100"})]}),`
`,e.jsx(i,{title:"maxHeight"}),`
`,e.jsx(o.p,{children:e.jsx(o.code,{children:"number"})}),`
`,e.jsx(o.p,{children:"Maximum height in pixels for the autogrow editor. The editor will never grow beyond this height and will show scrollbars if needed."}),`
`,e.jsxs(o.p,{children:[e.jsx(o.strong,{children:"Default:"})," ",e.jsx(o.code,{children:"500"})]}),`
`,e.jsx(i,{title:"height"}),`
`,e.jsx(o.p,{children:e.jsx(o.code,{children:"number"})}),`
`,e.jsx(o.p,{children:"Fixed height in pixels for the editor. When autogrow is disabled, the editor will maintain this exact height."}),`
`,e.jsxs(o.p,{children:[e.jsx(o.strong,{children:"Default:"})," ",e.jsx(o.code,{children:"300"})]}),`
`,e.jsx(o.h2,{id:"references",children:"References"}),`
`,e.jsxs(o.ul,{children:[`
`,e.jsx(o.li,{children:e.jsx(o.a,{href:"https://github.com/simpleviewinc/sv-mosaic/blob/develop/packages/mosaic/src/components/Field/FormFieldCode/FormFieldCodeTypes.tsx#L45",rel:"nofollow",children:"CodeFieldInputSettings"})}),`
`,e.jsx(o.li,{children:e.jsx(o.a,{href:"https://github.com/simpleviewinc/sv-mosaic/blob/develop/packages/mosaic/src/components/Field/FormFieldCode/FormFieldCodeTypes.tsx#L113",rel:"nofollow",children:"MonacoCodeEditorProps"})}),`
`,e.jsx(o.li,{children:e.jsx(o.a,{href:"https://github.com/simpleviewinc/sv-mosaic/blob/develop/packages/mosaic/src/components/Field/FormFieldCode/FormFieldCodeTypes.tsx#L160",rel:"nofollow",children:"CodeFieldData"})}),`
`,e.jsx(o.li,{children:e.jsx(o.a,{href:"https://microsoft.github.io/monaco-editor/",rel:"nofollow",children:"Monaco Editor Documentation"})}),`
`,e.jsx(o.li,{children:e.jsx(o.a,{href:"https://github.com/simpleviewinc/sv-mosaic/blob/develop/packages/mosaic/src/components/Field/FieldTypes.tsx",rel:"nofollow",children:"FieldDef Interface"})}),`
`]})]})}function Ne(n={}){const{wrapper:o}={...t(),...n.components};return o?e.jsx(o,{...n,children:e.jsx(r,{...n})}):r(n)}export{Ne as default};
