import{j as r}from"./jsx-runtime-D_zvdyIk.js";import{r as o}from"./index-wekxHvEx.js";import{u as f,F as h}from"./index-CGueuAAe.js";import{r as g}from"./renderButtons-DP0bGf4C.js";import"./MosaicContext-Cf8QHMUu.js";import"./ButtonBase-KF-AXSLV.js";import"./mergeSlotProps-gC-aI9xF.js";import"./identifier-DTwONvcJ.js";import"./sizes-BeWafy6f.js";import"./generateUtilityClasses-9qetosTM.js";import"./emotion-react.browser.esm-CNecH22r.js";import"./TitleWrapper-CgoP9ljU.js";import"./styled-components.browser.esm-DDzsJbQW.js";import"./Button-CcdViSZ5.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./useId-69YouNVI.js";import"./CircularProgress-Ceo-AcHl.js";import"./index-BMiqk0dF.js";import"./useTooltip-BTvsaUjY.js";import"./index-DzOTb6QP.js";import"./index-gSqf9uqI.js";import"./Popover-Dt_bU2ft.js";import"./useTheme-BL4qfrf4.js";import"./useMountWarning-DGOMEmaY.js";import"./createChainedFunction-BO_9K8Jh.js";import"./containerQuery-DwQ6QvMu.js";import"./ChevronLeft-Cez0IQSw.js";import"./createSvgIcon-Bylug1cf.js";import"./Typography-ByjXglyy.js";import"./DisplayText-BWS-vBdr.js";import"./_arrayIncludes-BRwDpvgP.js";import"./ExpandMore-BSQZ6yV9.js";import"./Help-8Vhyq4CY.js";import"./Chip-BKwHUm4y.js";import"./Clear-Bz5yCvUh.js";import"./useMosaicTranslation-oL5qyplY.js";import"./testIds-B6Pox1zA.js";import"./DataViewFilterDropdownButtons-DFyY1fjJ.js";import"./StyledPopperPaper-DJgkvRN1.js";import"./TooltipIcon-C01PloGa.js";import"./ButtonRow-DmGVCDuC.js";import"./DataViewPrimaryFilter.styled-xIq3nM9W.js";import"./Badge-s3xa3C_L.js";import"./Text-CfL2WyGr.js";import"./PickerPanel-DEzqPaEr.js";import"./Add-Cw1G1bK5.js";import"./PageHeader-dY-C6Lag.js";import"./FormFieldText.styled-BRrZRWGn.js";import"./useFormControl-p_2RyLus.js";import"./formControlState-Dq1zat_P.js";import"./GlobalStyles-B8PFJfi-.js";import"./Spinner-BYBXBFu2.js";import"./CheckboxList-CbZORNbn.js";import"./Checkbox-B_c9ZHlJ.js";import"./SwitchBase-CKbjDE3x.js";import"./OptionField-CrCbz6Yw.js";import"./FormGroup-DxxeBiz-.js";import"./MoreVert-DmjRKMAf.js";import"./stable-BFc8HSVh.js";import"./Settings-CTNNu75u.js";import"./scrollbarStyles-Bppt0_t3.js";import"./useEnhancedEffect-CqQDwvBE.js";import"./Snackbar-ioPpkxHG.js";import"./Close-Dnk2-xa8.js";import"./ChipList-DKECqHvC.js";import"./RadioGroup-BUNtiyKo.js";import"./Toggle-_n8KOIuY.js";import"./Dialog-uQl6D4bK.js";import"./ThemeProvider-BEaXIgJE.js";import"./Link-B9gmn1F7.js";import"./Card.styled-D839QVba.js";import"./OpenInNew-DcD6F10g.js";import"./Delete-CzvF2flU.js";import"./CloudDownload-DrFlvQ_H.js";import"./InsertDriveFile-DhnPh48i.js";const Mt={title:"Components/Form"},y=document.body.style.margin,t=({showState:n})=>{const i=f(),{state:e,methods:{setFieldValue:m},handleSubmit:d}=i;o.useEffect(()=>(document.body.style.margin="0px",()=>{document.body.style.margin=y}),[]);const u=o.useMemo(()=>[{name:"name",label:"Name",type:"text",required:!0},{name:"slug",label:"Slug",type:"text",required:!0,helperText:"The text for this field will be populated with a slugified version the name field, but only if this field hasn't been touched"}],[]);return o.useEffect(()=>{var s;if(!e.touched.slug){const c=(s=e.data.name)==null?void 0:s.trim().toLowerCase().replace(/ {1,}/g,"_").replace(/[^a-z_]/g,"");m({name:"slug",value:c})}},[m,e.data.name,e.touched]),r.jsxs(r.Fragment,{children:[n&&r.jsx("pre",{children:JSON.stringify(e,null,"  ")}),r.jsx("div",{style:{height:"100vh"},children:r.jsx(h,{...i,buttons:g(d),title:"Validators story",fields:u})})]})};t.args={showState:!1};t.argTypes={showState:{name:"Show state"}};var p,a,l;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`({
  showState
}: typeof CopyField.args): ReactElement => {
  const controller = useForm();
  const {
    state,
    methods: {
      setFieldValue
    },
    handleSubmit
  } = controller;
  useEffect(() => {
    document.body.style.margin = "0px";
    return () => {
      document.body.style.margin = ORIGINAL_BODY_MARGIN;
    };
  }, []);
  const fields = useMemo((): FieldDef[] => [{
    name: "name",
    label: "Name",
    type: "text",
    required: true
  }, {
    name: "slug",
    label: "Slug",
    type: "text",
    required: true,
    helperText: "The text for this field will be populated with a slugified version the name field, but only if this field hasn't been touched"
  }], []);
  useEffect(() => {
    if (!state.touched.slug) {
      const transformedLabel = state.data.name?.trim().toLowerCase().replace(/ {1,}/g, "_").replace(/[^a-z_]/g, "");
      setFieldValue({
        name: "slug",
        value: transformedLabel
      });
    }
  }, [setFieldValue, state.data.name, state.touched]);
  return <>
            {showState && <pre>{JSON.stringify(state, null, "  ")}</pre>}
            <div style={{
      height: "100vh"
    }}>
                <Form {...controller} buttons={renderButtons(handleSubmit)} title="Validators story" fields={fields} />
            </div>
        </>;
}`,...(l=(a=t.parameters)==null?void 0:a.docs)==null?void 0:l.source}}};const Dt=["CopyField"];export{t as CopyField,Dt as __namedExportsOrder,Mt as default};
