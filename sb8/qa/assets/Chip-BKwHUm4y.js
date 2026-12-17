import{r as u,R as k}from"./index-wekxHvEx.js";import{C as lo}from"./Clear-Bz5yCvUh.js";import{c as E}from"./styled-components.browser.esm-DDzsJbQW.js";import{t as n}from"./sizes-BeWafy6f.js";import{a as I}from"./identifier-DTwONvcJ.js";import{c as io}from"./createSvgIcon-Bylug1cf.js";import{j as S}from"./jsx-runtime-D_zvdyIk.js";import{g as no,a as co,u as so,c as l,b as po,s as B,m as uo}from"./generateUtilityClasses-9qetosTM.js";import{c as w}from"./createSimplePaletteValueFilter-bm0fmN_7.js";import{B as N,u as F}from"./ButtonBase-KF-AXSLV.js";import{u as go}from"./mergeSlotProps-gC-aI9xF.js";import"./MosaicContext-Cf8QHMUu.js";import{u as bo}from"./useMosaicTranslation-oL5qyplY.js";import{t as K}from"./testIds-B6Pox1zA.js";const vo=io(S.jsx("path",{d:"M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"}));function fo(o){return no("MuiChip",o)}const e=co("MuiChip",["root","sizeSmall","sizeMedium","colorDefault","colorError","colorInfo","colorPrimary","colorSecondary","colorSuccess","colorWarning","disabled","clickable","clickableColorPrimary","clickableColorSecondary","deletable","deletableColorPrimary","deletableColorSecondary","outlined","filled","outlinedPrimary","outlinedSecondary","filledPrimary","filledSecondary","avatar","avatarSmall","avatarMedium","avatarColorPrimary","avatarColorSecondary","icon","iconSmall","iconMedium","iconColorPrimary","iconColorSecondary","label","labelSmall","labelMedium","deleteIcon","deleteIconSmall","deleteIconMedium","deleteIconColorPrimary","deleteIconColorSecondary","deleteIconOutlinedColorPrimary","deleteIconOutlinedColorSecondary","deleteIconFilledColorPrimary","deleteIconFilledColorSecondary","focusVisible"]),$o=o=>{const{classes:r,disabled:a,size:t,color:c,iconColor:g,onDelete:d,clickable:s,variant:p}=o,v={root:["root",p,a&&"disabled",`size${l(t)}`,`color${l(c)}`,s&&"clickable",s&&`clickableColor${l(c)}`,d&&"deletable",d&&`deletableColor${l(c)}`,`${p}${l(c)}`],label:["label",`label${l(t)}`],avatar:["avatar",`avatar${l(t)}`,`avatarColor${l(c)}`],icon:["icon",`icon${l(t)}`,`iconColor${l(g)}`],deleteIcon:["deleteIcon",`deleteIcon${l(t)}`,`deleteIconColor${l(c)}`,`deleteIcon${l(p)}Color${l(c)}`]};return po(v,fo,r)},Co=B("div",{name:"MuiChip",slot:"Root",overridesResolver:(o,r)=>{const{ownerState:a}=o,{color:t,iconColor:c,clickable:g,onDelete:d,size:s,variant:p}=a;return[{[`& .${e.avatar}`]:r.avatar},{[`& .${e.avatar}`]:r[`avatar${l(s)}`]},{[`& .${e.avatar}`]:r[`avatarColor${l(t)}`]},{[`& .${e.icon}`]:r.icon},{[`& .${e.icon}`]:r[`icon${l(s)}`]},{[`& .${e.icon}`]:r[`iconColor${l(c)}`]},{[`& .${e.deleteIcon}`]:r.deleteIcon},{[`& .${e.deleteIcon}`]:r[`deleteIcon${l(s)}`]},{[`& .${e.deleteIcon}`]:r[`deleteIconColor${l(t)}`]},{[`& .${e.deleteIcon}`]:r[`deleteIcon${l(p)}Color${l(t)}`]},r.root,r[`size${l(s)}`],r[`color${l(t)}`],g&&r.clickable,g&&t!=="default"&&r[`clickableColor${l(t)}`],d&&r.deletable,d&&t!=="default"&&r[`deletableColor${l(t)}`],r[p],r[`${p}${l(t)}`]]}})(uo(({theme:o})=>{const r=o.palette.mode==="light"?o.palette.grey[700]:o.palette.grey[300];return{maxWidth:"100%",fontFamily:o.typography.fontFamily,fontSize:o.typography.pxToRem(13),display:"inline-flex",alignItems:"center",justifyContent:"center",height:32,lineHeight:1.5,color:(o.vars||o).palette.text.primary,backgroundColor:(o.vars||o).palette.action.selected,borderRadius:32/2,whiteSpace:"nowrap",transition:o.transitions.create(["background-color","box-shadow"]),cursor:"unset",outline:0,textDecoration:"none",border:0,padding:0,verticalAlign:"middle",boxSizing:"border-box",[`&.${e.disabled}`]:{opacity:(o.vars||o).palette.action.disabledOpacity,pointerEvents:"none"},[`& .${e.avatar}`]:{marginLeft:5,marginRight:-6,width:24,height:24,color:o.vars?o.vars.palette.Chip.defaultAvatarColor:r,fontSize:o.typography.pxToRem(12)},[`& .${e.avatarColorPrimary}`]:{color:(o.vars||o).palette.primary.contrastText,backgroundColor:(o.vars||o).palette.primary.dark},[`& .${e.avatarColorSecondary}`]:{color:(o.vars||o).palette.secondary.contrastText,backgroundColor:(o.vars||o).palette.secondary.dark},[`& .${e.avatarSmall}`]:{marginLeft:4,marginRight:-4,width:18,height:18,fontSize:o.typography.pxToRem(10)},[`& .${e.icon}`]:{marginLeft:5,marginRight:-6},[`& .${e.deleteIcon}`]:{WebkitTapHighlightColor:"transparent",color:o.alpha((o.vars||o).palette.text.primary,.26),fontSize:22,cursor:"pointer",margin:"0 5px 0 -6px","&:hover":{color:o.alpha((o.vars||o).palette.text.primary,.4)}},variants:[{props:{size:"small"},style:{height:24,[`& .${e.icon}`]:{fontSize:18,marginLeft:4,marginRight:-4},[`& .${e.deleteIcon}`]:{fontSize:16,marginRight:4,marginLeft:-4}}},...Object.entries(o.palette).filter(w(["contrastText"])).map(([a])=>({props:{color:a},style:{backgroundColor:(o.vars||o).palette[a].main,color:(o.vars||o).palette[a].contrastText,[`& .${e.deleteIcon}`]:{color:o.alpha((o.vars||o).palette[a].contrastText,.7),"&:hover, &:active":{color:(o.vars||o).palette[a].contrastText}}}})),{props:a=>a.iconColor===a.color,style:{[`& .${e.icon}`]:{color:o.vars?o.vars.palette.Chip.defaultIconColor:r}}},{props:a=>a.iconColor===a.color&&a.color!=="default",style:{[`& .${e.icon}`]:{color:"inherit"}}},{props:{onDelete:!0},style:{[`&.${e.focusVisible}`]:{backgroundColor:o.alpha((o.vars||o).palette.action.selected,`${(o.vars||o).palette.action.selectedOpacity} + ${(o.vars||o).palette.action.focusOpacity}`)}}},...Object.entries(o.palette).filter(w(["dark"])).map(([a])=>({props:{color:a,onDelete:!0},style:{[`&.${e.focusVisible}`]:{background:(o.vars||o).palette[a].dark}}})),{props:{clickable:!0},style:{userSelect:"none",WebkitTapHighlightColor:"transparent",cursor:"pointer","&:hover":{backgroundColor:o.alpha((o.vars||o).palette.action.selected,`${(o.vars||o).palette.action.selectedOpacity} + ${(o.vars||o).palette.action.hoverOpacity}`)},[`&.${e.focusVisible}`]:{backgroundColor:o.alpha((o.vars||o).palette.action.selected,`${(o.vars||o).palette.action.selectedOpacity} + ${(o.vars||o).palette.action.focusOpacity}`)},"&:active":{boxShadow:(o.vars||o).shadows[1]}}},...Object.entries(o.palette).filter(w(["dark"])).map(([a])=>({props:{color:a,clickable:!0},style:{[`&:hover, &.${e.focusVisible}`]:{backgroundColor:(o.vars||o).palette[a].dark}}})),{props:{variant:"outlined"},style:{backgroundColor:"transparent",border:o.vars?`1px solid ${o.vars.palette.Chip.defaultBorder}`:`1px solid ${o.palette.mode==="light"?o.palette.grey[400]:o.palette.grey[700]}`,[`&.${e.clickable}:hover`]:{backgroundColor:(o.vars||o).palette.action.hover},[`&.${e.focusVisible}`]:{backgroundColor:(o.vars||o).palette.action.focus},[`& .${e.avatar}`]:{marginLeft:4},[`& .${e.avatarSmall}`]:{marginLeft:2},[`& .${e.icon}`]:{marginLeft:4},[`& .${e.iconSmall}`]:{marginLeft:2},[`& .${e.deleteIcon}`]:{marginRight:5},[`& .${e.deleteIconSmall}`]:{marginRight:3}}},...Object.entries(o.palette).filter(w()).map(([a])=>({props:{variant:"outlined",color:a},style:{color:(o.vars||o).palette[a].main,border:`1px solid ${o.alpha((o.vars||o).palette[a].main,.7)}`,[`&.${e.clickable}:hover`]:{backgroundColor:o.alpha((o.vars||o).palette[a].main,(o.vars||o).palette.action.hoverOpacity)},[`&.${e.focusVisible}`]:{backgroundColor:o.alpha((o.vars||o).palette[a].main,(o.vars||o).palette.action.focusOpacity)},[`& .${e.deleteIcon}`]:{color:o.alpha((o.vars||o).palette[a].main,.7),"&:hover, &:active":{color:(o.vars||o).palette[a].main}}}}))]}})),yo=B("span",{name:"MuiChip",slot:"Label",overridesResolver:(o,r)=>{const{ownerState:a}=o,{size:t}=a;return[r.label,r[`label${l(t)}`]]}})({overflow:"hidden",textOverflow:"ellipsis",paddingLeft:12,paddingRight:12,whiteSpace:"nowrap",variants:[{props:{variant:"outlined"},style:{paddingLeft:11,paddingRight:11}},{props:{size:"small"},style:{paddingLeft:8,paddingRight:8}},{props:{size:"small",variant:"outlined"},style:{paddingLeft:7,paddingRight:7}}]});function U(o){return o.key==="Backspace"||o.key==="Delete"}const mo=u.forwardRef(function(r,a){const t=so({props:r,name:"MuiChip"}),{avatar:c,className:g,clickable:d,color:s="default",component:p,deleteIcon:v,disabled:C=!1,icon:b,label:R,onClick:x,onDelete:y,onKeyDown:L,onKeyUp:O,size:H="medium",variant:W="filled",tabIndex:A,skipFocusWhenDisabled:_=!1,slots:q={},slotProps:G={},...J}=t,Q=u.useRef(null),X=go(Q,a),T=i=>{i.stopPropagation(),y(i)},Y=i=>{i.currentTarget===i.target&&U(i)&&i.preventDefault(),L&&L(i)},Z=i=>{i.currentTarget===i.target&&y&&U(i)&&y(i),O&&O(i)},P=d!==!1&&x?!0:d,z=P||y?N:p||"div",D={...t,component:z,disabled:C,size:H,color:s,iconColor:u.isValidElement(b)&&b.props.color||s,onDelete:!!y,clickable:P,variant:W},m=$o(D),oo=z===N?{component:p||"div",focusVisibleClassName:m.focusVisible,...y&&{disableRipple:!0}}:{};let M=null;y&&(M=v&&u.isValidElement(v)?u.cloneElement(v,{className:I(v.props.className,m.deleteIcon),onClick:T}):S.jsx(vo,{className:m.deleteIcon,onClick:T}));let V=null;c&&u.isValidElement(c)&&(V=u.cloneElement(c,{className:I(m.avatar,c.props.className)}));let h=null;b&&u.isValidElement(b)&&(h=u.cloneElement(b,{className:I(m.icon,b.props.className)}));const j={slots:q,slotProps:G},[ao,eo]=F("root",{elementType:Co,externalForwardedProps:{...j,...J},ownerState:D,shouldForwardComponentProp:!0,ref:X,className:I(m.root,g),additionalProps:{disabled:P&&C?!0:void 0,tabIndex:_&&C?-1:A,...oo},getSlotProps:i=>({...i,onClick:f=>{var $;($=i.onClick)==null||$.call(i,f),x==null||x(f)},onKeyDown:f=>{var $;($=i.onKeyDown)==null||$.call(i,f),Y(f)},onKeyUp:f=>{var $;($=i.onKeyUp)==null||$.call(i,f),Z(f)}})}),[ro,to]=F("label",{elementType:yo,externalForwardedProps:j,ownerState:D,className:m.label});return S.jsxs(ao,{as:z,...eo,children:[V||h,S.jsx(ro,{...to,children:R}),M]})}),xo={primary:`
		--bg: ${n.color.gold[400]};
		--border: 0 0;
		--shadow: var(--mos-shadow-sm);
		--icon: ${n.color.gold[950]};
		--weight: ${n.weight.regular};

		--over-bg: ${n.color.gold[300]};
	`,secondary:`
		--bg: ${n.color.white};
		--border: var(--mos-border-medium);
		--shadow: var(--mos-shadow-sm);
		--icon: ${n.color.gray[500]};
		--weight: ${n.weight.regular};

		--over-bg: ${n.color.gray[100]};
	`,tertiary:`
		--bg: ${n.color.gray[100]};
		--border: var(--mos-border-medium);
		--shadow: var(--mos-shadow-sm);
		--icon: ${n.color.gray[500]};
		--weight: ${n.weight.medium};

		--over-bg: ${n.color.gray[300]};
	`},ko=E(mo)(({$fullWidth:o,$variant:r,onDelete:a,onClick:t})=>`
	${xo[r]};

	background-color: var(--bg);
	font-weight: var(--weight);
	line-height: ${n.line.normal};
	padding: 0 ${n.spacing(4)};
	justify-content: space-between;

	${!a&&!t?`
		box-shadow: var(--border);
	`:`
		box-shadow: var(--border), var(--shadow);
	`}

	${a?`
		padding-right: ${n.spacing(3)};
	`:""}

	${o?`
		width: 100%;
	`:`
		max-width: 176px;
	`}

	${t?`
		text-decoration: underline;

		&:hover {
			background-color: var(--over-bg);
		}
	`:""}

	&:active {
		box-shadow: var(--border);
	}

	&.Mui-focusVisible {
		background-color: var(--bg);
		outline: 2px solid ${n.color.gray[700]};
		outline-offset: 3px;
	}

	&.MuiChip-deletable.Mui-focusVisible {
		background-color: var(--bg);
		outline: none;
	}

	.MuiChip-label {
		padding: 0;
		margin-bottom: -1px;
	}
`),Io=E.button`
	&& {
		all: unset;
		color: var(--icon);
		cursor: pointer;
		margin: 0;
		margin-left: ${n.spacing(2)};
		display: flex;
		position: relative;
		border-radius: 9999em;

		&:focus-visible {
			outline: 2px solid ${n.color.gray[700]};
			outline-offset: 1px;
		}
	}

	&& svg {
		height: 16px;
		width: 16px;
	}
`,wo=E.span`
	position: absolute;
	width: 1px;
	height: 1px;
	padding: 0;
	margin: -1px;
	overflow: hidden;
	clip: rect(0, 0, 0, 0);
	white-space: nowrap;
	border: 0;
`,Fo=({children:o,selected:r=!1,onDelete:a,label:t,fullWidth:c,variant:g,...d})=>{const{t:s}=bo(),p=u.useRef(void 0),v=g!==void 0?g:r?"primary":"secondary",C=d.role==="option",b=!!d.onClick,R=!b&&!C&&r,x=t?`${s("mosaic:common.remove")} ${t}`:s("mosaic:common.remove");return k.createElement(ko,{...d,$variant:v,"aria-selected":C?r:void 0,"aria-pressed":b&&!C?r:void 0,color:"default","data-testid":K.CHIP,deleteIcon:k.createElement(Io,{type:"button","aria-label":x,"data-testid":K.CHIP_DELETE_ICON,tabIndex:0},k.createElement(lo,{"aria-hidden":"true"})),label:R?k.createElement(k.Fragment,null,t,k.createElement(wo,null,`, ${s("mosaic:common.selected")}`)):t,onDelete:a,ref:p,tabIndex:a?-1:void 0,title:t,$fullWidth:c,disableRipple:d.onClick?!0:void 0})};export{Fo as C,mo as a};
