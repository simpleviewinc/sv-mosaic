import{j as l}from"./jsx-runtime-D_zvdyIk.js";import{r as e}from"./index-wekxHvEx.js";import{u,F as d}from"./index-Cyzm4DhL.js";import{r as f}from"./renderButtons-DP0bGf4C.js";import"./MosaicContext-JkCIvr2z.js";import"./ButtonBase-C7cXrk-H.js";import"./mergeSlotProps-DU4484Lo.js";import"./identifier-DEb8G0aq.js";import"./sizes-BeWafy6f.js";import"./generateUtilityClasses-NbEjrlIW.js";import"./emotion-react.browser.esm-CeqoEiNQ.js";import"./TitleWrapper-BnhqbLhp.js";import"./styled-components.browser.esm-DDzsJbQW.js";import"./Button-CVcwTHzo.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./useId-69YouNVI.js";import"./CircularProgress-XoRRhNY7.js";import"./index-BMiqk0dF.js";import"./useTooltip-cTPx78SQ.js";import"./index-DzOTb6QP.js";import"./index-gSqf9uqI.js";import"./Popover-7KoQ-oCf.js";import"./useTheme-cEQ9eIsv.js";import"./useMountWarning-xu6cFXpq.js";import"./createChainedFunction-BO_9K8Jh.js";import"./containerQuery-DwQ6QvMu.js";import"./ChevronLeft-DroHY8JW.js";import"./createSvgIcon-TbZ0fr-h.js";import"./Typography-ByjXglyy.js";import"./DisplayText-BWS-vBdr.js";import"./_arrayIncludes-l5juYvOH.js";import"./ExpandMore-DMteFeWA.js";import"./Help-BqPVwWaf.js";import"./Chip-COYUys4e.js";import"./Clear-DlU6fmaM.js";import"./useMosaicTranslation-BO4v4EVh.js";import"./testIds-B6Pox1zA.js";import"./DataViewFilterDropdownButtons-Bobr6pek.js";import"./StyledPopperPaper-frelBIHs.js";import"./TooltipIcon-Bg32Lmm2.js";import"./ButtonRow-C9qYDzz0.js";import"./DataViewPrimaryFilter.styled-CI6uVOJU.js";import"./Badge-s3xa3C_L.js";import"./Text-CfL2WyGr.js";import"./PickerPanel-CBUkEpw1.js";import"./Add-VWMKePYD.js";import"./PageHeader-BEpivojx.js";import"./FormFieldText.styled-BWqfp1CY.js";import"./useFormControl-p_2RyLus.js";import"./formControlState-Dq1zat_P.js";import"./GlobalStyles-B7dp4lKd.js";import"./Spinner-CUCt3e5k.js";import"./CheckboxList-DYviyNYG.js";import"./Checkbox-7RCcsKkF.js";import"./SwitchBase-D6K8Fkjn.js";import"./OptionField-C367w353.js";import"./FormGroup-BOW51rb4.js";import"./MoreVert-Cw5dZkux.js";import"./stable-BFc8HSVh.js";import"./Settings-jBnAWEnT.js";import"./scrollbarStyles-BD9uVHrW.js";import"./useEnhancedEffect-CqQDwvBE.js";import"./Snackbar-UAQWIf7t.js";import"./Close-brVlBoUV.js";import"./ChipList-BFBj6G4n.js";import"./RadioGroup-CV5yzuwJ.js";import"./Toggle-BzDPQYH9.js";import"./Dialog-DKmfN8ie.js";import"./ThemeProvider-BUWLNaok.js";import"./Link-00vp88M7.js";import"./Card.styled-BstY07qW.js";import"./OpenInNew-B-tDM0BO.js";import"./Delete-Bi8a5FsZ.js";import"./CloudDownload-B1kX4zjH.js";import"./InsertDriveFile-benxu_XD.js";const Rt={title:"Components/Form"},t=()=>{const o=u({disabled:!0,skeleton:!0}),{methods:{setFormValues:r},handleSubmit:p}=o,n=e.useMemo(()=>[{name:"firstName",label:"First Name",type:"text"}],[]);return e.useEffect(()=>{(async()=>(await new Promise(a=>setTimeout(()=>a(null),2e3)),r({values:{firstName:"Fluffy"},skeleton:!1,disabled:!1})))()},[r]),l.jsx(d,{...o,buttons:f(p),title:"Profile",description:"Give us some information to understand a little more about you.",fields:n})};t.args={};t.argTypes={};var m,i,s;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`(): ReactElement => {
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
