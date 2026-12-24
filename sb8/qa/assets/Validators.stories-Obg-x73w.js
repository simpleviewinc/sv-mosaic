import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{r as n}from"./index-wekxHvEx.js";import{u as p,v as u,d as D,e as b,f as v,F as y}from"./index-HV_Q0AcK.js";import{r as c}from"./renderButtons-DP0bGf4C.js";import{O as h}from"./dom-BR2PSRFh.js";import"./MosaicContext-Cf8QHMUu.js";import"./ButtonBase-KF-AXSLV.js";import"./mergeSlotProps-gC-aI9xF.js";import"./identifier-DTwONvcJ.js";import"./sizes-BeWafy6f.js";import"./generateUtilityClasses-9qetosTM.js";import"./emotion-react.browser.esm-CNecH22r.js";import"./TitleWrapper-CgoP9ljU.js";import"./styled-components.browser.esm-DDzsJbQW.js";import"./Button-CcdViSZ5.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./useId-69YouNVI.js";import"./CircularProgress-Ceo-AcHl.js";import"./index-BMiqk0dF.js";import"./useTooltip-BTvsaUjY.js";import"./index-DzOTb6QP.js";import"./index-gSqf9uqI.js";import"./Popover-Dt_bU2ft.js";import"./useTheme-BL4qfrf4.js";import"./useMountWarning-DGOMEmaY.js";import"./createChainedFunction-BO_9K8Jh.js";import"./containerQuery-DwQ6QvMu.js";import"./ChevronLeft-Cez0IQSw.js";import"./createSvgIcon-Bylug1cf.js";import"./Typography-ByjXglyy.js";import"./DisplayText-BWS-vBdr.js";import"./_arrayIncludes-Cr6wNv1r.js";import"./ExpandMore-BSQZ6yV9.js";import"./Help-8Vhyq4CY.js";import"./Chip-BuInjQ1l.js";import"./Clear-Bz5yCvUh.js";import"./useMosaicTranslation-oL5qyplY.js";import"./testIds-B6Pox1zA.js";import"./DataViewFilterDropdownButtons-DFyY1fjJ.js";import"./StyledPopperPaper-DJgkvRN1.js";import"./TooltipIcon-C01PloGa.js";import"./ButtonRow-DmGVCDuC.js";import"./DataViewPrimaryFilter.styled-xIq3nM9W.js";import"./Badge-s3xa3C_L.js";import"./Text-CfL2WyGr.js";import"./PickerPanel-DEzqPaEr.js";import"./Add-Cw1G1bK5.js";import"./PageHeader-dY-C6Lag.js";import"./FormFieldText.styled-BRrZRWGn.js";import"./useFormControl-p_2RyLus.js";import"./formControlState-Dq1zat_P.js";import"./GlobalStyles-B8PFJfi-.js";import"./Spinner-BYBXBFu2.js";import"./CheckboxList-CbZORNbn.js";import"./Checkbox-B_c9ZHlJ.js";import"./SwitchBase-CKbjDE3x.js";import"./OptionField-CrCbz6Yw.js";import"./FormGroup-DxxeBiz-.js";import"./MoreVert-DmjRKMAf.js";import"./stable-BFc8HSVh.js";import"./Settings-CTNNu75u.js";import"./scrollbarStyles-Bppt0_t3.js";import"./useEnhancedEffect-CqQDwvBE.js";import"./Snackbar-ioPpkxHG.js";import"./Close-Dnk2-xa8.js";import"./ChipList-8FXr6f3e.js";import"./RadioGroup-BUNtiyKo.js";import"./Toggle-_n8KOIuY.js";import"./Dialog-uQl6D4bK.js";import"./ThemeProvider-BEaXIgJE.js";import"./Link-B9gmn1F7.js";import"./Card.styled-D839QVba.js";import"./OpenInNew-DcD6F10g.js";import"./Delete-CzvF2flU.js";import"./CloudDownload-DrFlvQ_H.js";import"./InsertDriveFile-DhnPh48i.js";const Gt={title:"Components/Form"},t=({showState:m})=>{const a=p(),{state:s,handleSubmit:l}=a;n.useEffect(()=>(document.body.style.margin="0px",()=>{document.body.style.margin=h}),[]);const d=n.useMemo(()=>[{name:"required",label:"Required",type:"text",required:!0},{name:"email",label:"Email",type:"text",validators:[u]},{name:"slow",label:"Slow",type:"text",validators:[D]},{name:"number",label:"Number",type:"text",validators:[b]},{name:"url",label:"URL",type:"text",validators:[v]},{name:"startDate",type:"date",label:"Start date",validators:[{fn:"validateDateRange",options:{endDateName:"endDate"}}],validates:["endDate"]},{name:"endDate",type:"date",label:"End date",validators:[{fn:"validateDateRange",options:{startDateName:"startDate"}}],validates:["startDate"]},{name:"startDateWithTime",type:"date",label:"Start date With Time",validators:[{fn:"validateDateRange",options:{endDateName:"endDateWithTime"}}],validates:["endDateWithTime"],inputSettings:{showTime:!0,defaultTime:"00:00"},required:!0},{name:"endDateWithTime",type:"date",label:"End date With Time",validators:[{fn:"validateDateRange",options:{startDateName:"startDateWithTime"}}],validates:["startDateWithTime"],inputSettings:{showTime:!0,defaultTime:"23:59"},required:!0},{name:"minDate",type:"date",label:"Minimum Date",instructionText:"Enter a date on or after 12 Feb 2024",inputSettings:{minDate:new Date(2024,1,12,0,0,0,0)}},{name:"maxDate",type:"date",label:"Maximum Date",instructionText:"Enter a date on or before 25 Jun 2024",inputSettings:{maxDate:new Date(2024,5,25,23,59,59,999)}},{name:"dateBounds",type:"date",label:"Date boundary",instructionText:"Enter a date between 1 Jan 2024 and 31 Dec 2024",inputSettings:{minDate:new Date(2024,0,1,0,0,0,0),maxDate:new Date(2024,11,31,23,59,59,999)}}],[]);return e.jsxs(e.Fragment,{children:[m&&e.jsx("pre",{children:JSON.stringify(s,null,"  ")}),e.jsx("div",{style:{height:"100vh"},children:e.jsx(y,{...a,buttons:c(l),title:"Validators story",fields:d})})]})};t.args={showState:!1};t.argTypes={showState:{name:"Show state"}};var i,r,o;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`({
  showState
}: typeof Validators.args): ReactElement => {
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
  const fields = useMemo((): FieldDef[] => [{
    name: "required",
    label: "Required",
    type: "text",
    required: true
  }, {
    name: "email",
    label: "Email",
    type: "text",
    validators: [validateEmail]
  }, {
    name: "slow",
    label: "Slow",
    type: "text",
    validators: [validateSlow]
  }, {
    name: "number",
    label: "Number",
    type: "text",
    validators: [validateNumber]
  }, {
    name: "url",
    label: "URL",
    type: "text",
    validators: [validateURL]
  }, {
    name: "startDate",
    type: "date",
    label: "Start date",
    validators: [{
      fn: "validateDateRange",
      options: {
        endDateName: "endDate"
      }
    }],
    validates: ["endDate"]
  }, {
    name: "endDate",
    type: "date",
    label: "End date",
    validators: [{
      fn: "validateDateRange",
      options: {
        startDateName: "startDate"
      }
    }],
    validates: ["startDate"]
  }, {
    name: "startDateWithTime",
    type: "date",
    label: "Start date With Time",
    validators: [{
      fn: "validateDateRange",
      options: {
        endDateName: "endDateWithTime"
      }
    }],
    validates: ["endDateWithTime"],
    inputSettings: {
      showTime: true,
      defaultTime: "00:00"
    },
    required: true
  }, {
    name: "endDateWithTime",
    type: "date",
    label: "End date With Time",
    validators: [{
      fn: "validateDateRange",
      options: {
        startDateName: "startDateWithTime"
      }
    }],
    validates: ["startDateWithTime"],
    inputSettings: {
      showTime: true,
      defaultTime: "23:59"
    },
    required: true
  }, {
    name: "minDate",
    type: "date",
    label: "Minimum Date",
    instructionText: "Enter a date on or after 12 Feb 2024",
    inputSettings: {
      minDate: new Date(2024, 1, 12, 0, 0, 0, 0)
    }
  }, {
    name: "maxDate",
    type: "date",
    label: "Maximum Date",
    instructionText: "Enter a date on or before 25 Jun 2024",
    inputSettings: {
      maxDate: new Date(2024, 5, 25, 23, 59, 59, 999)
    }
  }, {
    name: "dateBounds",
    type: "date",
    label: "Date boundary",
    instructionText: "Enter a date between 1 Jan 2024 and 31 Dec 2024",
    inputSettings: {
      minDate: new Date(2024, 0, 1, 0, 0, 0, 0),
      maxDate: new Date(2024, 11, 31, 23, 59, 59, 999)
    }
  }], []);
  return <>
            {showState && <pre>{JSON.stringify(state, null, "  ")}</pre>}
            <div style={{
      height: "100vh"
    }}>
                <Form {...controller} buttons={renderButtons(handleSubmit)} title="Validators story" fields={fields} />
            </div>
        </>;
}`,...(o=(r=t.parameters)==null?void 0:r.docs)==null?void 0:o.source}}};const Ut=["Validators"];export{t as Validators,Ut as __namedExportsOrder,Gt as default};
