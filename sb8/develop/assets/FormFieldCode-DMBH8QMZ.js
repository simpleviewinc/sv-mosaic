import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{useMDXComponents as t}from"./index-D24LeHLf.js";import{M as s}from"./index-3whYFUvq.js";import{s as d}from"./FormFieldCode.stories-BVnMDk3E.js";import{H as i}from"./Header-DcEeuZeB.js";import"./index-wekxHvEx.js";import"./iframe-DaiZs1h1.js";import"./index-DzOTb6QP.js";import"./index-gSqf9uqI.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";import"./index-RG34y3AR.js";import"./MosaicContext-JkCIvr2z.js";import"./ButtonBase-C7cXrk-H.js";import"./mergeSlotProps-DU4484Lo.js";import"./identifier-DEb8G0aq.js";import"./sizes-BeWafy6f.js";import"./generateUtilityClasses-NbEjrlIW.js";import"./emotion-react.browser.esm-CeqoEiNQ.js";import"./TitleWrapper-BxTttmN_.js";import"./styled-components.browser.esm-DDzsJbQW.js";import"./Button-QayZELNi.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./useId-69YouNVI.js";import"./CircularProgress-XoRRhNY7.js";import"./index-BMiqk0dF.js";import"./useTooltip-CO_soAtI.js";import"./Popover-C7i3nYv0.js";import"./useTheme-cEQ9eIsv.js";import"./useMountWarning-xu6cFXpq.js";import"./createChainedFunction-BO_9K8Jh.js";import"./containerQuery-DwQ6QvMu.js";import"./ChevronLeft-DroHY8JW.js";import"./createSvgIcon-TbZ0fr-h.js";import"./Typography-ByjXglyy.js";import"./DisplayText-BWS-vBdr.js";import"./_arrayIncludes-D0wytq_K.js";import"./ExpandMore-DMteFeWA.js";import"./Help-BqPVwWaf.js";import"./Chip-COYUys4e.js";import"./Clear-DlU6fmaM.js";import"./useMosaicTranslation-BO4v4EVh.js";import"./testIds-B6Pox1zA.js";import"./DataViewFilterDropdownButtons-Dwcbo0PV.js";import"./StyledPopperPaper-CgS0IPqK.js";import"./TooltipIcon-Bg32Lmm2.js";import"./ButtonRow-ClVZoy7U.js";import"./DataViewPrimaryFilter.styled-BsteT8H0.js";import"./Badge-s3xa3C_L.js";import"./Text-CfL2WyGr.js";import"./PickerPanel-7aJ2pIj6.js";import"./Add-VWMKePYD.js";import"./PageHeader-Be12fmeI.js";import"./FormFieldText.styled-BQWhdUWK.js";import"./useFormControl-p_2RyLus.js";import"./formControlState-Dq1zat_P.js";import"./GlobalStyles-B7dp4lKd.js";import"./Spinner-CUCt3e5k.js";import"./CheckboxList-DABvN1nz.js";import"./Checkbox-C781D4ZG.js";import"./SwitchBase-D6K8Fkjn.js";import"./OptionField-R5YykxyG.js";import"./FormGroup-BOW51rb4.js";import"./MoreVert-Cw5dZkux.js";import"./stable-BFc8HSVh.js";import"./Settings-jBnAWEnT.js";import"./scrollbarStyles-Bv9JpEGT.js";import"./useEnhancedEffect-CqQDwvBE.js";import"./Snackbar-BRCPByXe.js";import"./Close-brVlBoUV.js";import"./ChipList-Bifdh2WX.js";import"./RadioGroup-CR_TgkXs.js";import"./Toggle-DMHbru9x.js";import"./Dialog-DYJdj2bu.js";import"./ThemeProvider-BUWLNaok.js";import"./Link-Btuy2DXD.js";import"./Card.styled-Bn9KMwVN.js";import"./OpenInNew-B-tDM0BO.js";import"./Delete-Bi8a5FsZ.js";import"./CloudDownload-B1kX4zjH.js";import"./InsertDriveFile-benxu_XD.js";import"./renderButtons-DP0bGf4C.js";import"./commonFieldControl-LQDYMh-C.js";function r(n){const o={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...t(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(s,{of:d}),`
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
