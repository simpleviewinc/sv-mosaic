import{j as r}from"./jsx-runtime-D_zvdyIk.js";import{r as n}from"./index-wekxHvEx.js";import{u as c,F as y}from"./index-Cyzm4DhL.js";import{r as h}from"./renderButtons-DP0bGf4C.js";import{O as f}from"./dom-BR2PSRFh.js";import"./MosaicContext-JkCIvr2z.js";import"./ButtonBase-C7cXrk-H.js";import"./mergeSlotProps-DU4484Lo.js";import"./identifier-DEb8G0aq.js";import"./sizes-BeWafy6f.js";import"./generateUtilityClasses-NbEjrlIW.js";import"./emotion-react.browser.esm-CeqoEiNQ.js";import"./TitleWrapper-BnhqbLhp.js";import"./styled-components.browser.esm-DDzsJbQW.js";import"./Button-CVcwTHzo.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./useId-69YouNVI.js";import"./CircularProgress-XoRRhNY7.js";import"./index-BMiqk0dF.js";import"./useTooltip-cTPx78SQ.js";import"./index-DzOTb6QP.js";import"./index-gSqf9uqI.js";import"./Popover-7KoQ-oCf.js";import"./useTheme-cEQ9eIsv.js";import"./useMountWarning-xu6cFXpq.js";import"./createChainedFunction-BO_9K8Jh.js";import"./containerQuery-DwQ6QvMu.js";import"./ChevronLeft-DroHY8JW.js";import"./createSvgIcon-TbZ0fr-h.js";import"./Typography-ByjXglyy.js";import"./DisplayText-BWS-vBdr.js";import"./_arrayIncludes-l5juYvOH.js";import"./ExpandMore-DMteFeWA.js";import"./Help-BqPVwWaf.js";import"./Chip-COYUys4e.js";import"./Clear-DlU6fmaM.js";import"./useMosaicTranslation-BO4v4EVh.js";import"./testIds-B6Pox1zA.js";import"./DataViewFilterDropdownButtons-Bobr6pek.js";import"./StyledPopperPaper-frelBIHs.js";import"./TooltipIcon-Bg32Lmm2.js";import"./ButtonRow-C9qYDzz0.js";import"./DataViewPrimaryFilter.styled-CI6uVOJU.js";import"./Badge-s3xa3C_L.js";import"./Text-CfL2WyGr.js";import"./PickerPanel-CBUkEpw1.js";import"./Add-VWMKePYD.js";import"./PageHeader-BEpivojx.js";import"./FormFieldText.styled-BWqfp1CY.js";import"./useFormControl-p_2RyLus.js";import"./formControlState-Dq1zat_P.js";import"./GlobalStyles-B7dp4lKd.js";import"./Spinner-CUCt3e5k.js";import"./CheckboxList-DYviyNYG.js";import"./Checkbox-7RCcsKkF.js";import"./SwitchBase-D6K8Fkjn.js";import"./OptionField-C367w353.js";import"./FormGroup-BOW51rb4.js";import"./MoreVert-Cw5dZkux.js";import"./stable-BFc8HSVh.js";import"./Settings-jBnAWEnT.js";import"./scrollbarStyles-BD9uVHrW.js";import"./useEnhancedEffect-CqQDwvBE.js";import"./Snackbar-UAQWIf7t.js";import"./Close-brVlBoUV.js";import"./ChipList-BFBj6G4n.js";import"./RadioGroup-CV5yzuwJ.js";import"./Toggle-BzDPQYH9.js";import"./Dialog-DKmfN8ie.js";import"./ThemeProvider-BUWLNaok.js";import"./Link-00vp88M7.js";import"./Card.styled-BstY07qW.js";import"./OpenInNew-B-tDM0BO.js";import"./Delete-Bi8a5FsZ.js";import"./CloudDownload-B1kX4zjH.js";import"./InsertDriveFile-benxu_XD.js";const Gt={title:"Components/Form"},t=({showState:d})=>{const o=c(),{state:l,handleSubmit:a}=o,i="SHOW";n.useEffect(()=>(document.body.style.margin="0px",()=>{document.body.style.margin=f}),[]);const u=n.useMemo(()=>[{name:"dependency",label:"Dependency",type:"text",instructionText:`Type "${i}" to show another field`,required:!0},{name:"dependent",label:"Dependent",type:"text",show:({data:e})=>(e==null?void 0:e.dependency)===i,required:!0}],[]);return r.jsxs(r.Fragment,{children:[d&&r.jsx("pre",{children:JSON.stringify(l,null,"  ")}),r.jsx("div",{style:{height:"100vh"},children:r.jsx(y,{...o,buttons:h(a),title:"Runtime behaviors",fields:u})})]})};t.args={showState:!1};t.argTypes={showState:{name:"Show state"}};var m,p,s;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`({
  showState
}: typeof ConditionalFields.args): ReactElement => {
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
  const fields = useMemo((): FieldDef[] => [{
    name: "dependency",
    label: "Dependency",
    type: "text",
    instructionText: \`Type "\${KEY_PHRASE}" to show another field\`,
    required: true
  }, {
    name: "dependent",
    label: "Dependent",
    type: "text",
    show: ({
      data
    }) => {
      return data?.dependency === KEY_PHRASE;
    },
    required: true
  }], []);
  return <>
            {showState && <pre>{JSON.stringify(state, null, "  ")}</pre>}
            <div style={{
      height: "100vh"
    }}>
                <Form {...controller} buttons={renderButtons(handleSubmit)} title="Runtime behaviors" fields={fields} />
            </div>
        </>;
}`,...(s=(p=t.parameters)==null?void 0:p.docs)==null?void 0:s.source}}};const Kt=["ConditionalFields"];export{t as ConditionalFields,Kt as __namedExportsOrder,Gt as default};
