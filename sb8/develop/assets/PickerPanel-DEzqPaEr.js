import{r as C,R as n}from"./index-wekxHvEx.js";import{j as P}from"./jsx-runtime-D_zvdyIk.js";import{c as D}from"./createSvgIcon-Bylug1cf.js";import{A as V}from"./Add-Cw1G1bK5.js";import{P as J}from"./PageHeader-dY-C6Lag.js";import{t as d}from"./sizes-BeWafy6f.js";import{c as u}from"./styled-components.browser.esm-DDzsJbQW.js";import"./Typography-ByjXglyy.js";import{T as q}from"./Text-CfL2WyGr.js";import{C as j,R as B}from"./StyledPopperPaper-DJgkvRN1.js";import"./TooltipIcon-C01PloGa.js";import{B as M}from"./Button-CcdViSZ5.js";import{i as G,S as Q}from"./FormFieldText.styled-BRrZRWGn.js";import{S as X}from"./Spinner-BYBXBFu2.js";import{C as Y}from"./CheckboxList-CbZORNbn.js";import"./MosaicContext-Cf8QHMUu.js";import{u as Z}from"./useMosaicTranslation-oL5qyplY.js";import{t as tt}from"./testIds-B6Pox1zA.js";import{a as _}from"./identifier-DTwONvcJ.js";import{a as et,F as ot}from"./useFormControl-p_2RyLus.js";import{g as z,a as F,u as W,c as E,b as N,s as O,m as U}from"./generateUtilityClasses-9qetosTM.js";import{c as rt}from"./createSimplePaletteValueFilter-bm0fmN_7.js";function nt(e){return z("MuiTypography",e)}const Vt=F("MuiTypography",["root","h1","h2","h3","h4","h5","h6","subtitle1","subtitle2","body1","body2","inherit","button","caption","overline","alignLeft","alignRight","alignCenter","alignJustify","noWrap","gutterBottom","paragraph"]),at={primary:!0,secondary:!0,error:!0,info:!0,success:!0,warning:!0,textPrimary:!0,textSecondary:!0,textDisabled:!0},it=G(),st=e=>{const{align:o,gutterBottom:t,noWrap:r,paragraph:a,variant:s,classes:c}=e,i={root:["root",s,e.align!=="inherit"&&`align${E(o)}`,t&&"gutterBottom",r&&"noWrap",a&&"paragraph"]};return N(i,nt,c)},lt=O("span",{name:"MuiTypography",slot:"Root",overridesResolver:(e,o)=>{const{ownerState:t}=e;return[o.root,t.variant&&o[t.variant],t.align!=="inherit"&&o[`align${E(t.align)}`],t.noWrap&&o.noWrap,t.gutterBottom&&o.gutterBottom,t.paragraph&&o.paragraph]}})(U(({theme:e})=>{var o;return{margin:0,variants:[{props:{variant:"inherit"},style:{font:"inherit",lineHeight:"inherit",letterSpacing:"inherit"}},...Object.entries(e.typography).filter(([t,r])=>t!=="inherit"&&r&&typeof r=="object").map(([t,r])=>({props:{variant:t},style:r})),...Object.entries(e.palette).filter(rt()).map(([t])=>({props:{color:t},style:{color:(e.vars||e).palette[t].main}})),...Object.entries(((o=e.palette)==null?void 0:o.text)||{}).filter(([,t])=>typeof t=="string").map(([t])=>({props:{color:`text${E(t)}`},style:{color:(e.vars||e).palette.text[t]}})),{props:({ownerState:t})=>t.align!=="inherit",style:{textAlign:"var(--Typography-textAlign)"}},{props:({ownerState:t})=>t.noWrap,style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},{props:({ownerState:t})=>t.gutterBottom,style:{marginBottom:"0.35em"}},{props:({ownerState:t})=>t.paragraph,style:{marginBottom:16}}]}})),T={h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",h6:"h6",subtitle1:"h6",subtitle2:"h6",body1:"p",body2:"p",inherit:"p"},pt=C.forwardRef(function(o,t){const{color:r,...a}=W({props:o,name:"MuiTypography"}),s=!at[r],c=it({...a,...s&&{color:r}}),{align:i="inherit",className:x,component:h,gutterBottom:g=!1,noWrap:f=!1,paragraph:l=!1,variant:m="body1",variantMapping:b=T,...v}=c,w={...c,align:i,color:r,className:x,component:h,gutterBottom:g,noWrap:f,paragraph:l,variant:m,variantMapping:b},y=h||(l?"p":b[m]||T[m])||"span",S=st(w);return P.jsx(lt,{as:y,ref:t,className:_(S.root,x),...v,ownerState:w,style:{...i!=="inherit"&&{"--Typography-textAlign":i},...v.style}})});function ct(e){return z("MuiInputAdornment",e)}const A=F("MuiInputAdornment",["root","filled","standard","outlined","positionStart","positionEnd","disablePointerEvents","hiddenLabel","sizeSmall"]);var R;const mt=(e,o)=>{const{ownerState:t}=e;return[o.root,o[`position${E(t.position)}`],t.disablePointerEvents===!0&&o.disablePointerEvents,o[t.variant]]},dt=e=>{const{classes:o,disablePointerEvents:t,hiddenLabel:r,position:a,size:s,variant:c}=e,i={root:["root",t&&"disablePointerEvents",a&&`position${E(a)}`,c,r&&"hiddenLabel",s&&`size${E(s)}`]};return N(i,ct,o)},ut=O("div",{name:"MuiInputAdornment",slot:"Root",overridesResolver:mt})(U(({theme:e})=>({display:"flex",maxHeight:"2em",alignItems:"center",whiteSpace:"nowrap",color:(e.vars||e).palette.action.active,variants:[{props:{variant:"filled"},style:{[`&.${A.positionStart}&:not(.${A.hiddenLabel})`]:{marginTop:16}}},{props:{position:"start"},style:{marginRight:8}},{props:{position:"end"},style:{marginLeft:8}},{props:{disablePointerEvents:!0},style:{pointerEvents:"none"}}]}))),L=C.forwardRef(function(o,t){const r=W({props:o,name:"MuiInputAdornment"}),{children:a,className:s,component:c="div",disablePointerEvents:i=!1,disableTypography:x=!1,position:h,variant:g,...f}=r,l=et()||{};let m=g;g&&l.variant,l&&!m&&(m=l.variant);const b={...r,hiddenLabel:l.hiddenLabel,size:l.size,disablePointerEvents:i,position:h,variant:m},v=dt(b);return P.jsx(ot.Provider,{value:null,children:P.jsx(ut,{as:c,ownerState:b,className:_(v.root,s),ref:t,...f,children:typeof a=="string"&&!x?P.jsx(pt,{color:"textSecondary",children:a}):P.jsxs(C.Fragment,{children:[h==="start"?R||(R=P.jsx("span",{className:"notranslate","aria-hidden":!0,children:"​"})):null,a]})})})}),gt=D(P.jsx("path",{d:"M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14"})),ht=u(j)`
	${({$fullHeight:e})=>e&&`
		height: 100%;
	`}
`,ft=u(B)`
	flex-grow: 1;
	min-height: 0;

	@media (max-width: 540px) {
		flex-direction: column;
		overflow: auto;
	}
`,yt=u.div`
	padding: ${d.spacing(5,5,0)};
`,xt=u(j)`
	flex: 1;
	min-width: 0;

	@media (max-width: 540px) {
		flex: none;
	}
`,bt=u.div`
	padding: ${d.spacing(5)};
	flex: 1;
	overflow: auto;

	@media (max-width: 540px) {
		flex: none;
		overflow: visible;
	}
`,vt=u(q).attrs({size:"xl",weight:"medium",tag:"h3"})`
	margin-bottom: ${d.spacing(3)};
`,Pt=u(Q)`
	width: 100%;
`,wt=u(M).attrs({fullWidth:!0})`
	margin-top: ${d.spacing(3)};
`,Jt=u.div`
	background-color: ${d.color.gray[25]};
	background-image: linear-gradient(to right, rgba(0, 0, 0, 0.03), rgba(0, 0, 0, 0));
	background-size: 10px 100%;
	background-repeat: no-repeat;
	background-position: left top;
	border-left: 1px solid ${d.color.gray[300]};
	padding: ${d.spacing(5,6)};
	width: 50%;
	max-width: 380px;
	flex: none;
	overflow: auto;

	@media (max-width: 540px) {
		width: 100%;
		max-width: none;
		box-sizing: border-box;
		border-left: 0;
		border-top: 1px solid ${d.color.gray[300]};
		overflow: visible;
	}

	${({$rounded:e})=>e?`
		border-top-right-radius: ${d.rounded.md};
	`:""}
`,Ct=u(X)`
	margin: ${d.spacing(3,0)};
`;function qt({fullHeight:e=!0,className:o,options:t,checked:r,disabled:a,optionsSubtitle:s,activePanel:c,onLoadMore:i,onChange:x,onKeywordChange:h,onSave:g,onCancel:f,onCreateNew:l,isLoading:m,noOptions:b="No options to display",saveText:v="Save",...w}){const[y,S]=C.useState(""),{t:$}=Z(),k=C.useMemo(()=>y?t.filter(p=>p.label.toLowerCase().includes(y.toLowerCase())):t,[y,t]),H=p=>{x&&x(p)},I=C.useMemo(()=>{const p=[];return!g&&!f||(f&&p.push({label:"Cancel",onClick:f,intent:"secondary",variant:"contained"}),g&&p.push({label:v,onClick:()=>g(r),intent:"primary",variant:"contained"})),p},[r,f,g,v]),K=({target:{value:p}})=>{S(p),h&&h(p)};return n.createElement(ht,{$fullHeight:e,className:o},(w.title||I.length||w.onBack)&&n.createElement(J,{...w,buttons:I}),n.createElement(ft,null,n.createElement(xt,{"data-testid":tt.PICKER_PANEL_OPTIONS},n.createElement(yt,null,s&&n.createElement(vt,null,s),n.createElement(Pt,{onChange:K,value:y,placeholder:$("mosaic:common.keyword___"),autoFocus:!0,slotProps:{input:{inputProps:{"aria-label":$("mosaic:common.keyword___")},startAdornment:n.createElement(L,{position:"start"},n.createElement(gt,null)),endAdornment:l&&y&&n.createElement(L,{position:"end"},n.createElement(M,{label:"Create",variant:"text",intent:"secondary",mIcon:V,onClick:()=>l(y)}))}}})),n.createElement(bt,null,k.length?n.createElement(Y,{checked:r,options:k,onChange:H,itemsPerColumn:-1,disabled:a}):n.createElement(n.Fragment,null,b),m&&n.createElement(B,{$justify:"center"},n.createElement(Ct,null)),!m&&i&&n.createElement(wt,{intent:"secondary",variant:"contained",label:$("mosaic:common.load_more___"),onClick:i}))),c))}export{L as I,qt as P,gt as S,pt as T,Jt as a,vt as b,Vt as t};
