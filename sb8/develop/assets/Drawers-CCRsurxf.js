import{j as t}from"./jsx-runtime-D_zvdyIk.js";import{useMDXComponents as o}from"./index-D24LeHLf.js";import{M as a,C as i}from"./index-DCgLiEro.js";import{s,P as p}from"./Drawers.stories-DSc116Z5.js";import"./index-wekxHvEx.js";import"./iframe-BO0Tjc4s.js";import"./index-DzOTb6QP.js";import"./index-gSqf9uqI.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";import"./Drawers-CNFHK0Vw.js";import"./index-CGueuAAe.js";import"./MosaicContext-Cf8QHMUu.js";import"./ButtonBase-KF-AXSLV.js";import"./mergeSlotProps-gC-aI9xF.js";import"./identifier-DTwONvcJ.js";import"./sizes-BeWafy6f.js";import"./generateUtilityClasses-9qetosTM.js";import"./emotion-react.browser.esm-CNecH22r.js";import"./TitleWrapper-CgoP9ljU.js";import"./styled-components.browser.esm-DDzsJbQW.js";import"./Button-CcdViSZ5.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./useId-69YouNVI.js";import"./CircularProgress-Ceo-AcHl.js";import"./index-BMiqk0dF.js";import"./useTooltip-BTvsaUjY.js";import"./Popover-Dt_bU2ft.js";import"./useTheme-BL4qfrf4.js";import"./useMountWarning-DGOMEmaY.js";import"./createChainedFunction-BO_9K8Jh.js";import"./containerQuery-DwQ6QvMu.js";import"./ChevronLeft-Cez0IQSw.js";import"./createSvgIcon-Bylug1cf.js";import"./Typography-ByjXglyy.js";import"./DisplayText-BWS-vBdr.js";import"./_arrayIncludes-BRwDpvgP.js";import"./ExpandMore-BSQZ6yV9.js";import"./Help-8Vhyq4CY.js";import"./Chip-BKwHUm4y.js";import"./Clear-Bz5yCvUh.js";import"./useMosaicTranslation-oL5qyplY.js";import"./testIds-B6Pox1zA.js";import"./DataViewFilterDropdownButtons-DFyY1fjJ.js";import"./StyledPopperPaper-DJgkvRN1.js";import"./TooltipIcon-C01PloGa.js";import"./ButtonRow-DmGVCDuC.js";import"./DataViewPrimaryFilter.styled-xIq3nM9W.js";import"./Badge-s3xa3C_L.js";import"./Text-CfL2WyGr.js";import"./PickerPanel-DEzqPaEr.js";import"./Add-Cw1G1bK5.js";import"./PageHeader-dY-C6Lag.js";import"./FormFieldText.styled-BRrZRWGn.js";import"./useFormControl-p_2RyLus.js";import"./formControlState-Dq1zat_P.js";import"./GlobalStyles-B8PFJfi-.js";import"./Spinner-BYBXBFu2.js";import"./CheckboxList-CbZORNbn.js";import"./Checkbox-B_c9ZHlJ.js";import"./SwitchBase-CKbjDE3x.js";import"./OptionField-CrCbz6Yw.js";import"./FormGroup-DxxeBiz-.js";import"./MoreVert-DmjRKMAf.js";import"./stable-BFc8HSVh.js";import"./Settings-CTNNu75u.js";import"./scrollbarStyles-Bppt0_t3.js";import"./useEnhancedEffect-CqQDwvBE.js";import"./Snackbar-ioPpkxHG.js";import"./Close-Dnk2-xa8.js";import"./ChipList-DKECqHvC.js";import"./RadioGroup-BUNtiyKo.js";import"./Toggle-_n8KOIuY.js";import"./Dialog-uQl6D4bK.js";import"./ThemeProvider-BEaXIgJE.js";import"./Link-B9gmn1F7.js";import"./Card.styled-D839QVba.js";import"./OpenInNew-DcD6F10g.js";import"./Delete-CzvF2flU.js";import"./CloudDownload-DrFlvQ_H.js";import"./InsertDriveFile-DhnPh48i.js";function n(r){const e={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",ul:"ul",...o(),...r.components};return t.jsxs(t.Fragment,{children:[t.jsx(a,{of:s}),`
`,t.jsx(e.h1,{id:"drawers",children:"Drawers"}),`
`,t.jsxs(e.p,{children:["The ",t.jsx(e.code,{children:"Drawers"})," component is wrapper that generates several ",t.jsx(e.a,{href:"https://mui.com/material-ui/react-drawer/#main-content",rel:"nofollow",children:"Material-UI Drawers"})," but with SimpleView brand colors."]}),`
`,t.jsx(e.p,{children:`The component does not provide a mechanism for navigating between drawers, it only helps stacking one on top of another.
All the navgitation mechanism should be defined on the parent app creating the Drawers component.`}),`
`,t.jsxs(e.ul,{children:[`
`,t.jsx(e.li,{children:"While animating, the UI is locked to prevent race conditions with opening/closing new drawers."}),`
`,t.jsx(e.li,{children:"Can open infinite amount of stacked drawers."}),`
`,t.jsx(e.li,{children:"When a drawer is opened, the opener passes callbacks to it to execute when save() is clicked."}),`
`,t.jsx(e.li,{children:"Animations custom built via keyframes rather than using material-ui drawer defaults to handle stacking cleanly."}),`
`,t.jsx(e.li,{children:"App passes to Drawers a JSON Def for each drawer and passes a render prop. This separates the concerns of animating and displaying the drawer (Mosaic) from rendering the content of the drawer (App)."}),`
`]}),`
`,t.jsx(e.h2,{id:"props",children:"Props"}),`
`,t.jsx(e.p,{children:t.jsx(e.a,{href:"https://github.com/simpleviewinc/sv-mosaic/blob/develop/packages/mosaic/src/components/Drawers/DrawersTypes.ts",rel:"nofollow",children:"https://github.com/simpleviewinc/sv-mosaic/blob/develop/packages/mosaic/src/components/Drawers/DrawersTypes.ts"})}),`
`,t.jsx(e.h2,{id:"usage",children:"Usage"}),`
`,t.jsx(e.pre,{children:t.jsx(e.code,{className:"language-ts",children:`const App = (props) => {
	const [state, setState] = useState<AppState>({
		content: {},
		drawers: [],
	});

	const addDrawer = useCallback((drawerDef: DrawerDef) => {
		setState((state) => ({
			...state,
			drawers: [...state.drawers, drawerDef],
		}));
	}, []);

	const removeDrawer = useCallback(() => {
		setState((state) => ({
			...state,
			drawers: [...state.drawers.slice(0, -1)],
		}));
	}, []);

	const appContext = useMemo(
		() => ({
			addDrawer,
			removeDrawer,
		}),
		[addDrawer, removeDrawer]
	);

	return (
		<AppContext.Provider value={appContext}>
			<div className="App">
				<h1>Drawer Demo</h1>
				<p>From Form: {JSON.stringify(state.content)}</p>
				<button
					onClick={() =>
						addDrawer({
							config: {
								type: "form",
								title: "New Form",
								fields: [
									{
										name: "foo",
										label: "Foo",
										type: "text",
									},
									{
										name: "bar",
										label: "Bar",
										type: "text",
									},
									{
										name: "baz",
										label: "Baz",
										type: "text",
									},
									{
										name: "from_parent",
										label: "From Parent",
										type: "text",
									},
								],
							},
							callbacks: {
								save: (data) => {
									setState((state) => ({
										...state,
										content: data,
									}));

									removeDrawer();
								},
							},
						})
					}
				>
					Add Form
				</button>

				<Drawers drawers={state.drawers}>
					{(drawerDef) => {
						return (
							<Page
								config={drawerDef.config}
								callbacks={drawerDef.callbacks ?? {}}
							/>
						);
					}}
				</Drawers>
			</div>
		</AppContext.Provider>
	);
}
`})}),`
`,t.jsx(i,{of:p})]})}function zt(r={}){const{wrapper:e}={...o(),...r.components};return e?t.jsx(e,{...r,children:t.jsx(n,{...r})}):n(r)}export{zt as default};
