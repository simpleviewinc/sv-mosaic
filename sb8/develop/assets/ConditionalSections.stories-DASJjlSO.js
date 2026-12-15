import{j as o}from"./jsx-runtime-D_zvdyIk.js";import{r}from"./index-wekxHvEx.js";import{u as h,F as y}from"./index-Cyzm4DhL.js";import{r as f}from"./renderButtons-DP0bGf4C.js";import{O as S}from"./dom-BR2PSRFh.js";import"./MosaicContext-JkCIvr2z.js";import"./ButtonBase-C7cXrk-H.js";import"./mergeSlotProps-DU4484Lo.js";import"./identifier-DEb8G0aq.js";import"./sizes-BeWafy6f.js";import"./generateUtilityClasses-NbEjrlIW.js";import"./emotion-react.browser.esm-CeqoEiNQ.js";import"./TitleWrapper-BnhqbLhp.js";import"./styled-components.browser.esm-DDzsJbQW.js";import"./Button-CVcwTHzo.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./useId-69YouNVI.js";import"./CircularProgress-XoRRhNY7.js";import"./index-BMiqk0dF.js";import"./useTooltip-cTPx78SQ.js";import"./index-DzOTb6QP.js";import"./index-gSqf9uqI.js";import"./Popover-7KoQ-oCf.js";import"./useTheme-cEQ9eIsv.js";import"./useMountWarning-xu6cFXpq.js";import"./createChainedFunction-BO_9K8Jh.js";import"./containerQuery-DwQ6QvMu.js";import"./ChevronLeft-DroHY8JW.js";import"./createSvgIcon-TbZ0fr-h.js";import"./Typography-ByjXglyy.js";import"./DisplayText-BWS-vBdr.js";import"./_arrayIncludes-l5juYvOH.js";import"./ExpandMore-DMteFeWA.js";import"./Help-BqPVwWaf.js";import"./Chip-COYUys4e.js";import"./Clear-DlU6fmaM.js";import"./useMosaicTranslation-BO4v4EVh.js";import"./testIds-B6Pox1zA.js";import"./DataViewFilterDropdownButtons-Bobr6pek.js";import"./StyledPopperPaper-frelBIHs.js";import"./TooltipIcon-Bg32Lmm2.js";import"./ButtonRow-C9qYDzz0.js";import"./DataViewPrimaryFilter.styled-CI6uVOJU.js";import"./Badge-s3xa3C_L.js";import"./Text-CfL2WyGr.js";import"./PickerPanel-CBUkEpw1.js";import"./Add-VWMKePYD.js";import"./PageHeader-BEpivojx.js";import"./FormFieldText.styled-BWqfp1CY.js";import"./useFormControl-p_2RyLus.js";import"./formControlState-Dq1zat_P.js";import"./GlobalStyles-B7dp4lKd.js";import"./Spinner-CUCt3e5k.js";import"./CheckboxList-DYviyNYG.js";import"./Checkbox-7RCcsKkF.js";import"./SwitchBase-D6K8Fkjn.js";import"./OptionField-C367w353.js";import"./FormGroup-BOW51rb4.js";import"./MoreVert-Cw5dZkux.js";import"./stable-BFc8HSVh.js";import"./Settings-jBnAWEnT.js";import"./scrollbarStyles-BD9uVHrW.js";import"./useEnhancedEffect-CqQDwvBE.js";import"./Snackbar-UAQWIf7t.js";import"./Close-brVlBoUV.js";import"./ChipList-BFBj6G4n.js";import"./RadioGroup-CV5yzuwJ.js";import"./Toggle-BzDPQYH9.js";import"./Dialog-DKmfN8ie.js";import"./ThemeProvider-BUWLNaok.js";import"./Link-00vp88M7.js";import"./Card.styled-BstY07qW.js";import"./OpenInNew-B-tDM0BO.js";import"./Delete-Bi8a5FsZ.js";import"./CloudDownload-B1kX4zjH.js";import"./InsertDriveFile-benxu_XD.js";const qt={title:"Components/Form"},e=({showState:c})=>{const i=h(),{state:d,handleSubmit:l}=i,n="SHOW";r.useEffect(()=>(document.body.style.margin="0px",()=>{document.body.style.margin=S}),[]);const a=r.useMemo(()=>[{title:"Section 1",description:"Description for section 1",fields:[[["dependency"]],[["section_show"]]]},{title:"Section 2",description:"Description for section 2",fields:[[["dependent"]]],show:({data:t})=>(t==null?void 0:t.dependency)===n&&(t==null?void 0:t.section_show)}],[]),u=r.useMemo(()=>[{name:"dependency",label:"Dependency",type:"text",instructionText:`Type "${n}" to show another field`,required:!0},{name:"section_show",label:"Show another section",type:"toggle",show:({data:t})=>(t==null?void 0:t.dependency)===n},{name:"dependent",label:"Dependent",type:"text",required:!0}],[]);return o.jsxs(o.Fragment,{children:[c&&o.jsx("pre",{children:JSON.stringify(d,null,"  ")}),o.jsx("div",{style:{height:"100vh"},children:o.jsx(y,{...i,buttons:f(l),title:"Runtime behaviors",fields:u,sections:a})})]})};e.args={showState:!1};e.argTypes={showState:{name:"Show state"}};var s,p,m;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`({
  showState
}: typeof ConditionalSections.args): ReactElement => {
  const controller = useForm();
  const {
    state,
    handleSubmit
  } = controller;
  const KEY_PHRASE = "SHOW";
  useEffect(() => {
    document.body.style.margin = "0px";
    return () => {
      document.body.style.margin = ORIGINAL_BODY_MARGIN;
    };
  }, []);
  const sections = useMemo<SectionDef[]>(() => {
    return [{
      title: "Section 1",
      description: "Description for section 1",
      fields: [
      // row 1
      [["dependency"]],
      // row 2
      [["section_show"]]]
    }, {
      title: "Section 2",
      description: "Description for section 2",
      fields: [[["dependent"]]],
      show: ({
        data
      }) => data?.dependency === KEY_PHRASE && data?.section_show
    }];
  }, []);
  const fields = useMemo((): FieldDef[] => [{
    name: "dependency",
    label: "Dependency",
    type: "text",
    instructionText: \`Type "\${KEY_PHRASE}" to show another field\`,
    required: true
  }, {
    name: "section_show",
    label: "Show another section",
    type: "toggle",
    show: ({
      data
    }) => {
      return data?.dependency === KEY_PHRASE;
    }
  }, {
    name: "dependent",
    label: "Dependent",
    type: "text",
    required: true
  }], []);
  return <>
            {showState && <pre>{JSON.stringify(state, null, "  ")}</pre>}
            <div style={{
      height: "100vh"
    }}>
                <Form {...controller} buttons={renderButtons(handleSubmit)} title="Runtime behaviors" fields={fields} sections={sections} />
            </div>
        </>;
}`,...(m=(p=e.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};const Bt=["ConditionalSections"];export{e as ConditionalSections,Bt as __namedExportsOrder,qt as default};
