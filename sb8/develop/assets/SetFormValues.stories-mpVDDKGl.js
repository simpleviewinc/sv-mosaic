import{j as l}from"./jsx-runtime-D_zvdyIk.js";import{r as e}from"./index-wekxHvEx.js";import{u,F as d}from"./index-RG34y3AR.js";import{r as f}from"./renderButtons-DP0bGf4C.js";import"./MosaicContext-JkCIvr2z.js";import"./ButtonBase-C7cXrk-H.js";import"./mergeSlotProps-DU4484Lo.js";import"./identifier-DEb8G0aq.js";import"./sizes-BeWafy6f.js";import"./generateUtilityClasses-NbEjrlIW.js";import"./emotion-react.browser.esm-CeqoEiNQ.js";import"./TitleWrapper-BxTttmN_.js";import"./styled-components.browser.esm-DDzsJbQW.js";import"./Button-QayZELNi.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./useId-69YouNVI.js";import"./CircularProgress-XoRRhNY7.js";import"./index-BMiqk0dF.js";import"./useTooltip-CO_soAtI.js";import"./index-DzOTb6QP.js";import"./index-gSqf9uqI.js";import"./Popover-C7i3nYv0.js";import"./useTheme-cEQ9eIsv.js";import"./useMountWarning-xu6cFXpq.js";import"./createChainedFunction-BO_9K8Jh.js";import"./containerQuery-DwQ6QvMu.js";import"./ChevronLeft-DroHY8JW.js";import"./createSvgIcon-TbZ0fr-h.js";import"./Typography-ByjXglyy.js";import"./DisplayText-BWS-vBdr.js";import"./_arrayIncludes-D0wytq_K.js";import"./ExpandMore-DMteFeWA.js";import"./Help-BqPVwWaf.js";import"./Chip-COYUys4e.js";import"./Clear-DlU6fmaM.js";import"./useMosaicTranslation-BO4v4EVh.js";import"./testIds-B6Pox1zA.js";import"./DataViewFilterDropdownButtons-Dwcbo0PV.js";import"./StyledPopperPaper-CgS0IPqK.js";import"./TooltipIcon-Bg32Lmm2.js";import"./ButtonRow-ClVZoy7U.js";import"./DataViewPrimaryFilter.styled-BsteT8H0.js";import"./Badge-s3xa3C_L.js";import"./Text-CfL2WyGr.js";import"./PickerPanel-7aJ2pIj6.js";import"./Add-VWMKePYD.js";import"./PageHeader-Be12fmeI.js";import"./FormFieldText.styled-BQWhdUWK.js";import"./useFormControl-p_2RyLus.js";import"./formControlState-Dq1zat_P.js";import"./GlobalStyles-B7dp4lKd.js";import"./Spinner-CUCt3e5k.js";import"./CheckboxList-DABvN1nz.js";import"./Checkbox-C781D4ZG.js";import"./SwitchBase-D6K8Fkjn.js";import"./OptionField-R5YykxyG.js";import"./FormGroup-BOW51rb4.js";import"./MoreVert-Cw5dZkux.js";import"./stable-BFc8HSVh.js";import"./Settings-jBnAWEnT.js";import"./scrollbarStyles-Bv9JpEGT.js";import"./useEnhancedEffect-CqQDwvBE.js";import"./Snackbar-BRCPByXe.js";import"./Close-brVlBoUV.js";import"./ChipList-Bifdh2WX.js";import"./RadioGroup-CR_TgkXs.js";import"./Toggle-DMHbru9x.js";import"./Dialog-DYJdj2bu.js";import"./ThemeProvider-BUWLNaok.js";import"./Link-Btuy2DXD.js";import"./Card.styled-Bn9KMwVN.js";import"./OpenInNew-B-tDM0BO.js";import"./Delete-Bi8a5FsZ.js";import"./CloudDownload-B1kX4zjH.js";import"./InsertDriveFile-benxu_XD.js";const Rt={title:"Components/Form"},t=()=>{const o=u({disabled:!0,skeleton:!0}),{methods:{setFormValues:r},handleSubmit:p}=o,n=e.useMemo(()=>[{name:"firstName",label:"First Name",type:"text"}],[]);return e.useEffect(()=>{(async()=>(await new Promise(a=>setTimeout(()=>a(null),2e3)),r({values:{firstName:"Fluffy"},skeleton:!1,disabled:!1})))()},[r]),l.jsx(d,{...o,buttons:f(p),title:"Profile",description:"Give us some information to understand a little more about you.",fields:n})};t.args={};t.argTypes={};var m,i,s;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`(): ReactElement => {
  const controller = useForm({
    disabled: true,
    skeleton: true
  });
  const {
    methods: {
      setFormValues
    },
    handleSubmit
  } = controller;
  const fields = useMemo((): FieldDef[] => [{
    name: "firstName",
    label: "First Name",
    type: "text"
  }], []);
  useEffect(() => {
    (async () => {
      await new Promise(resolve => setTimeout(() => resolve(null), 2000));
      setFormValues({
        values: {
          firstName: "Fluffy"
        },
        skeleton: false,
        disabled: false
      });
    })();
  }, [setFormValues]);
  return <Form {...controller} buttons={renderButtons(handleSubmit)} title="Profile" description="Give us some information to understand a little more about you." fields={fields} />;
}`,...(s=(i=t.parameters)==null?void 0:i.docs)==null?void 0:s.source}}};const Ct=["SetFormValues"];export{t as SetFormValues,Ct as __namedExportsOrder,Rt as default};
