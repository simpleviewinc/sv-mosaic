import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{r as O}from"./index-wekxHvEx.js";import{r as C}from"./renderButtons-DP0bGf4C.js";import{c as f}from"./commonFieldControl-LQDYMh-C.js";import{u as h,F as P}from"./index-CGueuAAe.js";import{a as E,b as _}from"./options-DEOzrsxm.js";const I=[{address1:"81 Sussex Gardens",address2:"Hucclecote",country:{label:"United Kingdom",value:"GB"},city:"Gloucester",state:{label:"Gloucestershire",value:"GLS"},postalCode:"GL3 3SP",types:[{label:"Billing",value:"billing"}]},{address1:"81 Sussex Gardens",address2:"Hucclecote",country:{label:"United Kingdom",value:"GB"},city:"Gloucester",state:{label:"Gloucestershire",value:"GLS"},postalCode:"GL3 3SP",types:[{label:"Physical",value:"physical"}]},{address1:"81 Sussex Gardens",address2:"Hucclecote",country:{label:"United Kingdom",value:"GB"},city:"Gloucester",state:{label:"Gloucestershire",value:"GLS"},postalCode:"GL3 3SP",types:[{label:"Shipping",value:"shipping"}]}],q={title:"FormFields/FormFieldAddress"},y=["undefined",1,2,3,4,5,-1],o={getOptionsCountries:_,getOptionsStates:E},t=({label:n,hideLabel:r,disabled:a,required:c,prepop:b,prepopData:g,instructionText:i,forceInstructionTooltip:l,amountPerType:d,amountShipping:u,amountPhysical:p,amountBilling:S,googleKey:x})=>{const F=h({data:b?g:{}}),{state:D,handleSubmit:L}=F,k=O.useMemo(()=>[{disabled:a,label:n,hideLabel:r,required:c,instructionText:i,forceInstructionTooltip:l,name:"address",type:"address",inputSettings:{amountPerType:d==="undefined"?void 0:Number(d),amountShipping:u==="undefined"?void 0:Number(u),amountPhysical:p==="undefined"?void 0:Number(p),amountBilling:S==="undefined"?void 0:Number(S),googleMapsApiKey:x,...o}}],[a,n,r,c,i,l,d,u,p,S,x]);return e.jsxs(e.Fragment,{children:[e.jsx(P,{...F,buttons:C(L),title:"Address field",fields:k}),e.jsx("pre",{children:JSON.stringify(D,null,"  ")})]})};t.args={...f.args({prepopData:{address:I}}),amountPerType:"undefined",amountShipping:"undefined",amountPhysical:"undefined",amountBilling:"undefined",googleKey:""};t.argTypes={...f.argTypes,amountPerType:{name:"Maximum of Each Type",control:{type:"select"},options:y},amountShipping:{name:"Shipping Maximum",control:{type:"select"},options:y},amountPhysical:{name:"Physical Maximum",control:{type:"select"},options:y},amountBilling:{name:"Billing Maximum",control:{type:"select"},options:y},googleKey:{name:"Google API Key",description:"Provide your own Google Maps / Google Cloud API key. There is no committed default key."}};const s=({label:n,disabled:r,required:a,prepop:c,prepopData:b,subFields:g,googleKey:i})=>{const l=h({data:c?b:{}}),{state:d,handleSubmit:u}=l,p=O.useMemo(()=>[{disabled:r,label:n,required:a,name:"address",type:"addressSingle",inputSettings:{subFields:g,googleMapsApiKey:i,...o}}],[r,n,a,g,i]);return e.jsxs(e.Fragment,{children:[e.jsx(P,{...l,buttons:C(u),title:"Address Single field",fields:p}),e.jsx("pre",{children:JSON.stringify(d,null,"  ")})]})};s.args={...f.args({prepopData:{address:I[0]}}),subFields:["address1","address2","address3","country","city","state","postalCode"],googleKey:""};s.argTypes={...f.argTypes,subFields:{name:"Sub-Fields",control:{type:"object"}},googleKey:{name:"Google API Key",description:"Provide your own Google Maps / Google Cloud API key. There is no committed default key."}};const w=[{label:"Provide a physical address",name:"physicalOnly",type:"address",inputSettings:{amountPhysical:1,...o}},{label:"Provide 1 physical address and 1 shipping address",name:"physicalAndShipping",type:"address",inputSettings:{amountPhysical:1,amountShipping:1,...o}},{label:"Provide any combination of addresses with a maximum of 1 each",name:"anyCombinationMax1",type:"address",inputSettings:{...o}},{label:"Provide any combination of addresses with no maximum",name:"anyCombinationNoMax",type:"address",inputSettings:{amountPerType:-1,...o}}],m=()=>{const n=h();return e.jsx(P,{...n,title:"Address Field",fields:w})};var G,v,K;t.parameters={...t.parameters,docs:{...(G=t.parameters)==null?void 0:G.docs,source:{originalSource:`({
  label,
  hideLabel,
  disabled,
  required,
  prepop,
  prepopData,
  instructionText,
  forceInstructionTooltip,
  amountPerType,
  amountShipping,
  amountPhysical,
  amountBilling,
  googleKey
}: typeof Playground.args): ReactElement => {
  const controller = useForm({
    data: prepop ? prepopData : {}
  });
  const {
    state,
    handleSubmit
  } = controller;
  const fields = useMemo((): FieldDef[] => [{
    disabled,
    label,
    hideLabel,
    required,
    instructionText,
    forceInstructionTooltip,
    name: "address",
    type: "address",
    inputSettings: {
      amountPerType: amountPerType === "undefined" ? undefined : Number(amountPerType),
      amountShipping: amountShipping === "undefined" ? undefined : Number(amountShipping),
      amountPhysical: amountPhysical === "undefined" ? undefined : Number(amountPhysical),
      amountBilling: amountBilling === "undefined" ? undefined : Number(amountBilling),
      googleMapsApiKey: googleKey,
      ...commonInputSettings
    }
  }], [disabled, label, hideLabel, required, instructionText, forceInstructionTooltip, amountPerType, amountShipping, amountPhysical, amountBilling, googleKey]);
  return <>
            <Form {...controller} buttons={renderButtons(handleSubmit)} title="Address field" fields={fields} />
            <pre>{JSON.stringify(state, null, "  ")}</pre>
        </>;
}`,...(K=(v=t.parameters)==null?void 0:v.docs)==null?void 0:K.source}}};var T,A,M;s.parameters={...s.parameters,docs:{...(T=s.parameters)==null?void 0:T.docs,source:{originalSource:`({
  label,
  disabled,
  required,
  prepop,
  prepopData,
  subFields,
  googleKey
}: typeof Single.args): ReactElement => {
  const controller = useForm({
    data: prepop ? prepopData : {}
  });
  const {
    state,
    handleSubmit
  } = controller;
  const fields = useMemo((): FieldDef[] => [{
    disabled,
    label,
    required,
    name: "address",
    type: "addressSingle",
    inputSettings: {
      subFields,
      googleMapsApiKey: googleKey,
      ...commonInputSettings
    }
  }], [disabled, label, required, subFields, googleKey]);
  return <>
            <Form {...controller} buttons={renderButtons(handleSubmit)} title="Address Single field" fields={fields} />
            <pre>{JSON.stringify(state, null, "  ")}</pre>
        </>;
}`,...(M=(A=s.parameters)==null?void 0:A.docs)==null?void 0:M.source}}};var B,N,j;m.parameters={...m.parameters,docs:{...(B=m.parameters)==null?void 0:B.docs,source:{originalSource:`(): ReactElement => {
  const controller = useForm();
  return <Form {...controller} title="Address Field" fields={fields} />;
}`,...(j=(N=m.parameters)==null?void 0:N.docs)==null?void 0:j.source}}};const J=["Playground","Single","KitchenSink"],W=Object.freeze(Object.defineProperty({__proto__:null,KitchenSink:m,Playground:t,Single:s,__namedExportsOrder:J,default:q},Symbol.toStringTag,{value:"Module"}));export{W as s};
