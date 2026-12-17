import{j as n}from"./jsx-runtime-D_zvdyIk.js";import{r as F}from"./index-wekxHvEx.js";import{r as x}from"./renderButtons-DP0bGf4C.js";import{c as K}from"./commonFieldControl-LQDYMh-C.js";import{u as T,F as k}from"./index-CGueuAAe.js";const q={title:"FormFields/FormFieldMapCoordinates"},t=({label:e,hideLabel:a,required:i,prepop:r,prepopData:s,instructionText:l,forceInstructionTooltip:p,disabled:d,initialCenterKnob:m,zoom:u,focusZoom:c,googleMapsApiKey:g})=>{const f=T({data:r?s:{}}),{state:A,handleSubmit:P}=f,j=F.useMemo(()=>[{name:"map",label:e,hideLabel:a,type:"mapCoordinates",required:i,disabled:d,instructionText:l,forceInstructionTooltip:p,inputSettings:{googleMapsApiKey:g,initialCenter:m,zoom:u,focusZoom:c}}],[e,a,i,d,l,p,m,u,c,g]);return n.jsxs(n.Fragment,{children:[n.jsx(k,{...f,buttons:x(P),title:"Map Coordinates Field",fields:j}),n.jsx("pre",{children:JSON.stringify(A,null,"  ")})]})};t.args={...K.args({prepopData:{map:{lat:32.369247319672866,lng:-110.96678114089914}}}),initialCenterKnob:{lat:48.858321470423576,lng:2.2945004162050564},zoom:7,focusZoom:11,googleMapsApiKey:""};t.argTypes={...K.argTypes,initialCenterKnob:{name:"Initial Center"},zoom:{name:"Zoom",control:{type:"range",min:0,max:18}},focusZoom:{name:"Focus Zoom",control:{type:"range",min:0,max:18}},googleMapsApiKey:{name:"Google Maps API Key",description:"Provide your own Google Maps / Google Cloud API key. There is no committed default key."}};const o=({googleMapsApiKey:e})=>{const a=T(),{state:i,handleSubmit:r}=a,s=F.useMemo(()=>[{name:"mapStandard",label:"Standard map",type:"mapCoordinates",required:!1,disabled:!1,inputSettings:{googleMapsApiKey:e}},{name:"mapZoom",label:"Map with zoom set to 8",type:"mapCoordinates",required:!1,disabled:!1,inputSettings:{googleMapsApiKey:e,zoom:8,initialCenter:{lat:40.7127753,lng:-74.0059728}}},{name:"mapWithInitalPosition",label:"Map with an inital map position set",type:"mapCoordinates",required:!1,disabled:!1,inputSettings:{googleMapsApiKey:e,initialCenter:{lat:19.3884403,lng:-99.1747252}}},{name:"mapDisabled",label:"Map disabled",type:"mapCoordinates",required:!1,disabled:!0,inputSettings:{googleMapsApiKey:e}}],[e]);return n.jsxs(n.Fragment,{children:[n.jsx("pre",{children:JSON.stringify(i,null,"  ")}),n.jsx(k,{...a,buttons:x(r),title:"Form Title",description:"This is a description example",fields:s})]})};o.args={googleMapsApiKey:""};o.argTypes={googleMapsApiKey:{name:"Google Maps API Key",description:"Provide your own Google Maps / Google Cloud API key. There is no committed default key."}};var b,y,S;t.parameters={...t.parameters,docs:{...(b=t.parameters)==null?void 0:b.docs,source:{originalSource:`({
  label,
  hideLabel,
  required,
  prepop,
  prepopData,
  instructionText,
  forceInstructionTooltip,
  disabled,
  initialCenterKnob,
  zoom,
  focusZoom,
  googleMapsApiKey
}: typeof Playground.args): ReactElement => {
  const controller = useForm({
    data: prepop ? prepopData : {}
  });
  const {
    state,
    handleSubmit
  } = controller;
  const fields = useMemo((): FieldDef[] => [{
    name: "map",
    label,
    hideLabel,
    type: "mapCoordinates",
    required,
    disabled,
    instructionText,
    forceInstructionTooltip,
    inputSettings: {
      googleMapsApiKey,
      initialCenter: initialCenterKnob,
      zoom,
      focusZoom
    }
  }], [label, hideLabel, required, disabled, instructionText, forceInstructionTooltip, initialCenterKnob, zoom, focusZoom, googleMapsApiKey]);
  return <>
            <Form {...controller} buttons={renderButtons(handleSubmit)} title="Map Coordinates Field" fields={fields} />
            <pre>{JSON.stringify(state, null, "  ")}</pre>
        </>;
}`,...(S=(y=t.parameters)==null?void 0:y.docs)==null?void 0:S.source}}};var h,C,M;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`({
  googleMapsApiKey
}: typeof KitchenSink.args): ReactElement => {
  const controller = useForm();
  const {
    state,
    handleSubmit
  } = controller;
  const kitchenSinkFields: FieldDef[] = useMemo(() => [{
    name: "mapStandard",
    label: "Standard map",
    type: "mapCoordinates",
    required: false,
    disabled: false,
    inputSettings: {
      googleMapsApiKey
    }
  }, {
    name: "mapZoom",
    label: "Map with zoom set to 8",
    type: "mapCoordinates",
    required: false,
    disabled: false,
    inputSettings: {
      googleMapsApiKey,
      zoom: 8,
      initialCenter: {
        lat: 40.7127753,
        lng: -74.0059728
      }
    }
  }, {
    name: "mapWithInitalPosition",
    label: "Map with an inital map position set",
    type: "mapCoordinates",
    required: false,
    disabled: false,
    inputSettings: {
      googleMapsApiKey,
      initialCenter: {
        lat: 19.3884403,
        lng: -99.1747252
      }
    }
  }, {
    name: "mapDisabled",
    label: "Map disabled",
    type: "mapCoordinates",
    required: false,
    disabled: true,
    inputSettings: {
      googleMapsApiKey
    }
  }], [googleMapsApiKey]);
  return <>
            <pre>{JSON.stringify(state, null, "  ")}</pre>
            <Form {...controller} buttons={renderButtons(handleSubmit)} title="Form Title" description="This is a description example" fields={kitchenSinkFields} />
        </>;
}`,...(M=(C=o.parameters)==null?void 0:C.docs)==null?void 0:M.source}}};const z=["Playground","KitchenSink"],w=Object.freeze(Object.defineProperty({__proto__:null,KitchenSink:o,Playground:t,__namedExportsOrder:z,default:q},Symbol.toStringTag,{value:"Module"}));export{w as s};
