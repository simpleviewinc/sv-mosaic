import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{r as o}from"./index-wekxHvEx.js";import{u as _,F as u}from"./index-fUeg8i2w.js";import{r as S}from"./renderButtons-DP0bGf4C.js";import"./MosaicContext-Cf8QHMUu.js";import"./ButtonBase-KF-AXSLV.js";import"./mergeSlotProps-gC-aI9xF.js";import"./identifier-DTwONvcJ.js";import"./sizes-BeWafy6f.js";import"./generateUtilityClasses-9qetosTM.js";import"./emotion-react.browser.esm-CNecH22r.js";import"./TitleWrapper-CgoP9ljU.js";import"./styled-components.browser.esm-DDzsJbQW.js";import"./Button-CcdViSZ5.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./useId-69YouNVI.js";import"./CircularProgress-Ceo-AcHl.js";import"./index-BMiqk0dF.js";import"./useTooltip-BTvsaUjY.js";import"./index-DzOTb6QP.js";import"./index-gSqf9uqI.js";import"./Popover-Dt_bU2ft.js";import"./useTheme-BL4qfrf4.js";import"./useMountWarning-DGOMEmaY.js";import"./createChainedFunction-BO_9K8Jh.js";import"./containerQuery-DwQ6QvMu.js";import"./ChevronLeft-Cez0IQSw.js";import"./createSvgIcon-Bylug1cf.js";import"./Typography-ByjXglyy.js";import"./DisplayText-BWS-vBdr.js";import"./_arrayIncludes-BRwDpvgP.js";import"./ExpandMore-BSQZ6yV9.js";import"./Help-8Vhyq4CY.js";import"./Chip-BKwHUm4y.js";import"./Clear-Bz5yCvUh.js";import"./useMosaicTranslation-oL5qyplY.js";import"./testIds-B6Pox1zA.js";import"./DataViewFilterDropdownButtons-DFyY1fjJ.js";import"./StyledPopperPaper-DJgkvRN1.js";import"./TooltipIcon-C01PloGa.js";import"./ButtonRow-DmGVCDuC.js";import"./DataViewPrimaryFilter.styled-xIq3nM9W.js";import"./Badge-s3xa3C_L.js";import"./Text-CfL2WyGr.js";import"./PickerPanel-DEzqPaEr.js";import"./Add-Cw1G1bK5.js";import"./PageHeader-dY-C6Lag.js";import"./FormFieldText.styled-BRrZRWGn.js";import"./useFormControl-p_2RyLus.js";import"./formControlState-Dq1zat_P.js";import"./GlobalStyles-B8PFJfi-.js";import"./Spinner-BYBXBFu2.js";import"./CheckboxList-CbZORNbn.js";import"./Checkbox-B_c9ZHlJ.js";import"./SwitchBase-CKbjDE3x.js";import"./OptionField-CrCbz6Yw.js";import"./FormGroup-DxxeBiz-.js";import"./MoreVert-DmjRKMAf.js";import"./stable-BFc8HSVh.js";import"./Settings-CTNNu75u.js";import"./scrollbarStyles-Bppt0_t3.js";import"./useEnhancedEffect-CqQDwvBE.js";import"./Snackbar-ioPpkxHG.js";import"./Close-Dnk2-xa8.js";import"./ChipList-DKECqHvC.js";import"./RadioGroup-BUNtiyKo.js";import"./Toggle-_n8KOIuY.js";import"./Dialog-uQl6D4bK.js";import"./ThemeProvider-BEaXIgJE.js";import"./Link-B9gmn1F7.js";import"./Card.styled-D839QVba.js";import"./OpenInNew-DcD6F10g.js";import"./Delete-CzvF2flU.js";import"./CloudDownload-DrFlvQ_H.js";import"./InsertDriveFile-DhnPh48i.js";const Li={title:"Components/Form"},y=document.body.style.margin,t=({showState:p})=>{const r=_(),{state:m,handleSubmit:d}=r;o.useEffect(()=>(document.body.style.margin="0px",()=>{document.body.style.margin=y}),[]);const c=o.useMemo(()=>[...Array(80).fill(null).map((a,i)=>({name:`field_${i}`,label:`Field ${i}`,type:"text"}))],[]),f=o.useMemo(()=>[{title:"Section 1",description:"Description for section 1",collapsed:!0,fields:[[["field_1"]],[["field_2"]]]},{title:"Section 2",description:"Description for section 2",collapsed:!1,fields:[[["field_3"]]]},{title:"Section 3",description:"Description for section 3",collapsed:!1,fields:[[["field_4"]],[["field_5"]],[["field_6"]],[["field_7"]],[["field_8"]]]},...Array(10).fill(null).map((a,i)=>({title:`Section ${i+4}`,description:`Description for section ${i+4}`,collapsed:!0,fields:[[[`field_${i*5+9}`]],[[`field_${i*5+10}`]],[[`field_${i*5+11}`]],[[`field_${i*5+12}`]],[[`field_${i*5+13}`]]]})),{title:"Section 14",description:"Description for section 14",collapsed:!1,fields:[[["field_59"]],[["field_60"]],[["field_61"]],[["field_62"]],[["field_63"]]]},{title:"Section 15",description:"Description for section 15",collapsed:!1,fields:[[["field_64"]]]}],[]);return e.jsxs(e.Fragment,{children:[p&&e.jsx("pre",{children:JSON.stringify(m,null,"  ")}),e.jsx("div",{style:{height:"100vh"},children:e.jsx(u,{...r,buttons:S(d),title:"Varying Sections",fields:c,sections:f})})]})};t.args={showState:!1};t.argTypes={showState:{name:"Show state"}};var n,s,l;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`({
  showState
}: typeof VaryingSections.args): ReactElement => {
  const controller = useForm();
  const {
    state,
    handleSubmit
  } = controller;
  useEffect(() => {
    document.body.style.margin = "0px";
    return () => {
      document.body.style.margin = ORIGINAL_BODY_MARGIN;
    };
  }, []);
  const fields = useMemo((): FieldDef[] => [...Array(80).fill(null).map<FieldDef>((_, i) => ({
    name: \`field_\${i}\`,
    label: \`Field \${i}\`,
    type: "text"
  }))], []);
  const sections = useMemo(() => [{
    title: "Section 1",
    description: "Description for section 1",
    collapsed: true,
    fields: [
    // row 1
    [["field_1"]], [["field_2"]]]
  }, {
    title: "Section 2",
    description: "Description for section 2",
    collapsed: false,
    fields: [
    // row 1
    [["field_3"]]]
  }, {
    title: "Section 3",
    description: "Description for section 3",
    collapsed: false,
    fields: [
    // row 1
    [["field_4"]], [["field_5"]], [["field_6"]], [["field_7"]], [["field_8"]]]
  }, ...Array(10).fill(null).map((_, i) => ({
    title: \`Section \${i + 4}\`,
    description: \`Description for section \${i + 4}\`,
    collapsed: true,
    fields: [
    // row 1
    [[\`field_\${i * 5 + 9}\`]], [[\`field_\${i * 5 + 10}\`]], [[\`field_\${i * 5 + 11}\`]], [[\`field_\${i * 5 + 12}\`]], [[\`field_\${i * 5 + 13}\`]]]
  })), {
    title: "Section 14",
    description: "Description for section 14",
    collapsed: false,
    fields: [
    // row 1
    [["field_59"]], [["field_60"]], [["field_61"]], [["field_62"]], [["field_63"]]]
  }, {
    title: "Section 15",
    description: "Description for section 15",
    collapsed: false,
    fields: [
    // row 1
    [["field_64"]]]
  }], []);
  return <>
            {showState && <pre>{JSON.stringify(state, null, "  ")}</pre>}
            <div style={{
      height: "100vh"
    }}>
                <Form {...controller} buttons={renderButtons(handleSubmit)} title="Varying Sections" fields={fields} sections={sections} />
            </div>
        </>;
}`,...(l=(s=t.parameters)==null?void 0:s.docs)==null?void 0:l.source}}};const Yi=["VaryingSections"];export{t as VaryingSections,Yi as __namedExportsOrder,Li as default};
