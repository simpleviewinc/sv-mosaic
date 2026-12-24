import{r as u,R as x}from"./index-wekxHvEx.js";import{C as to}from"./Clear-Bz5yCvUh.js";import{c as R}from"./styled-components.browser.esm-DDzsJbQW.js";import{t as n}from"./sizes-BeWafy6f.js";import{a as w}from"./identifier-DTwONvcJ.js";import{c as io}from"./createSvgIcon-Bylug1cf.js";import{j as S}from"./jsx-runtime-D_zvdyIk.js";import{g as no,a as co,u as so,c as t,b as po,s as B,m as uo}from"./generateUtilityClasses-9qetosTM.js";import{c as I}from"./createSimplePaletteValueFilter-bm0fmN_7.js";import{B as N,u as F}from"./ButtonBase-KF-AXSLV.js";import{u as go}from"./mergeSlotProps-gC-aI9xF.js";import"./MosaicContext-Cf8QHMUu.js";import{u as bo}from"./useMosaicTranslation-oL5qyplY.js";import{t as K}from"./testIds-B6Pox1zA.js";const vo=io(S.jsx("path",{d:"M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"}));function fo(o){return no("MuiChip",o)}const e=co("MuiChip",["root","sizeSmall","sizeMedium","colorDefault","colorError","colorInfo","colorPrimary","colorSecondary","colorSuccess","colorWarning","disabled","clickable","clickableColorPrimary","clickableColorSecondary","deletable","deletableColorPrimary","deletableColorSecondary","outlined","filled","outlinedPrimary","outlinedSecondary","filledPrimary","filledSecondary","avatar","avatarSmall","avatarMedium","avatarColorPrimary","avatarColorSecondary","icon","iconSmall","iconMedium","iconColorPrimary","iconColorSecondary","label","labelSmall","labelMedium","deleteIcon","deleteIconSmall","deleteIconMedium","deleteIconColorPrimary","deleteIconColorSecondary","deleteIconOutlinedColorPrimary","deleteIconOutlinedColorSecondary","deleteIconFilledColorPrimary","deleteIconFilledColorSecondary","focusVisible"]),$o=o=>{const{classes:r,disabled:a,size:l,color:c,iconColor:g,onDelete:d,clickable:s,variant:p}=o,v={root:["root",p,a&&"disabled",`size${t(l)}`,`color${t(c)}`,s&&"clickable",s&&`clickableColor${t(c)}`,d&&"deletable",d&&`deletableColor${t(c)}`,`${p}${t(c)}`],label:["label",`label${t(l)}`],avatar:["avatar",`avatar${t(l)}`,`avatarColor${t(c)}`],icon:["icon",`icon${t(l)}`,`iconColor${t(g)}`],deleteIcon:["deleteIcon",`deleteIcon${t(l)}`,`deleteIconColor${t(c)}`,`deleteIcon${t(p)}Color${t(c)}`]};return po(v,fo,r)},Co=B("div",{name:"MuiChip",slot:"Root",overridesResolver:(o,r)=>{const{ownerState:a}=o,{color:l,iconColor:c,clickable:g,onDelete:d,size:s,variant:p}=a;return[{[`& .${e.avatar}`]:r.avatar},{[`& .${e.avatar}`]:r[`avatar${t(s)}`]},{[`& .${e.avatar}`]:r[`avatarColor${t(l)}`]},{[`& .${e.icon}`]:r.icon},{[`& .${e.icon}`]:r[`icon${t(s)}`]},{[`& .${e.icon}`]:r[`iconColor${t(c)}`]},{[`& .${e.deleteIcon}`]:r.deleteIcon},{[`& .${e.deleteIcon}`]:r[`deleteIcon${t(s)}`]},{[`& .${e.deleteIcon}`]:r[`deleteIconColor${t(l)}`]},{[`& .${e.deleteIcon}`]:r[`deleteIcon${t(p)}Color${t(l)}`]},r.root,r[`size${t(s)}`],r[`color${t(l)}`],g&&r.clickable,g&&l!=="default"&&r[`clickableColor${t(l)}`],d&&r.deletable,d&&l!=="default"&&r[`deletableColor${t(l)}`],r[p],r[`${p}${t(l)}`]]}})(uo(({theme:o})=>{const r=o.palette.mode==="light"?o.palette.grey[700]:o.palette.grey[300];return{maxWidth:"100%",fontFamily:o.typography.fontFamily,fontSize:o.typography.pxToRem(13),display:"inline-flex",alignItems:"center",justifyContent:"center",height:32,lineHeight:1.5,color:(o.vars||o).palette.text.primary,backgroundColor:(o.vars||o).palette.action.selected,borderRadius:32/2,whiteSpace:"nowrap",transition:o.transitions.create(["background-color","box-shadow"]),cursor:"unset",outline:0,textDecoration:"none",border:0,padding:0,verticalAlign:"middle",boxSizing:"border-box",[`&.${e.disabled}`]:{opacity:(o.vars||o).palette.action.disabledOpacity,pointerEvents:"none"},[`& .${e.avatar}`]:{marginLeft:5,marginRight:-6,width:24,height:24,color:o.vars?o.vars.palette.Chip.defaultAvatarColor:r,fontSize:o.typography.pxToRem(12)},[`& .${e.avatarColorPrimary}`]:{color:(o.vars||o).palette.primary.contrastText,backgroundColor:(o.vars||o).palette.primary.dark},[`& .${e.avatarColorSecondary}`]:{color:(o.vars||o).palette.secondary.contrastText,backgroundColor:(o.vars||o).palette.secondary.dark},[`& .${e.avatarSmall}`]:{marginLeft:4,marginRight:-4,width:18,height:18,fontSize:o.typography.pxToRem(10)},[`& .${e.icon}`]:{marginLeft:5,marginRight:-6},[`& .${e.deleteIcon}`]:{WebkitTapHighlightColor:"transparent",color:o.alpha((o.vars||o).palette.text.primary,.26),fontSize:22,cursor:"pointer",margin:"0 5px 0 -6px","&:hover":{color:o.alpha((o.vars||o).palette.text.primary,.4)}},variants:[{props:{size:"small"},style:{height:24,[`& .${e.icon}`]:{fontSize:18,marginLeft:4,marginRight:-4},[`& .${e.deleteIcon}`]:{fontSize:16,marginRight:4,marginLeft:-4}}},...Object.entries(o.palette).filter(I(["contrastText"])).map(([a])=>({props:{color:a},style:{backgroundColor:(o.vars||o).palette[a].main,color:(o.vars||o).palette[a].contrastText,[`& .${e.deleteIcon}`]:{color:o.alpha((o.vars||o).palette[a].contrastText,.7),"&:hover, &:active":{color:(o.vars||o).palette[a].contrastText}}}})),{props:a=>a.iconColor===a.color,style:{[`& .${e.icon}`]:{color:o.vars?o.vars.palette.Chip.defaultIconColor:r}}},{props:a=>a.iconColor===a.color&&a.color!=="default",style:{[`& .${e.icon}`]:{color:"inherit"}}},{props:{onDelete:!0},style:{[`&.${e.focusVisible}`]:{backgroundColor:o.alpha((o.vars||o).palette.action.selected,`${(o.vars||o).palette.action.selectedOpacity} + ${(o.vars||o).palette.action.focusOpacity}`)}}},...Object.entries(o.palette).filter(I(["dark"])).map(([a])=>({props:{color:a,onDelete:!0},style:{[`&.${e.focusVisible}`]:{background:(o.vars||o).palette[a].dark}}})),{props:{clickable:!0},style:{userSelect:"none",WebkitTapHighlightColor:"transparent",cursor:"pointer","&:hover":{backgroundColor:o.alpha((o.vars||o).palette.action.selected,`${(o.vars||o).palette.action.selectedOpacity} + ${(o.vars||o).palette.action.hoverOpacity}`)},[`&.${e.focusVisible}`]:{backgroundColor:o.alpha((o.vars||o).palette.action.selected,`${(o.vars||o).palette.action.selectedOpacity} + ${(o.vars||o).palette.action.focusOpacity}`)},"&:active":{boxShadow:(o.vars||o).shadows[1]}}},...Object.entries(o.palette).filter(I(["dark"])).map(([a])=>({props:{color:a,clickable:!0},style:{[`&:hover, &.${e.focusVisible}`]:{backgroundColor:(o.vars||o).palette[a].dark}}})),{props:{variant:"outlined"},style:{backgroundColor:"transparent",border:o.vars?`1px solid ${o.vars.palette.Chip.defaultBorder}`:`1px solid ${o.palette.mode==="light"?o.palette.grey[400]:o.palette.grey[700]}`,[`&.${e.clickable}:hover`]:{backgroundColor:(o.vars||o).palette.action.hover},[`&.${e.focusVisible}`]:{backgroundColor:(o.vars||o).palette.action.focus},[`& .${e.avatar}`]:{marginLeft:4},[`& .${e.avatarSmall}`]:{marginLeft:2},[`& .${e.icon}`]:{marginLeft:4},[`& .${e.iconSmall}`]:{marginLeft:2},[`& .${e.deleteIcon}`]:{marginRight:5},[`& .${e.deleteIconSmall}`]:{marginRight:3}}},...Object.entries(o.palette).filter(I()).map(([a])=>({props:{variant:"outlined",color:a},style:{color:(o.vars||o).palette[a].main,border:`1px solid ${o.alpha((o.vars||o).palette[a].main,.7)}`,[`&.${e.clickable}:hover`]:{backgroundColor:o.alpha((o.vars||o).palette[a].main,(o.vars||o).palette.action.hoverOpacity)},[`&.${e.focusVisible}`]:{backgroundColor:o.alpha((o.vars||o).palette[a].main,(o.vars||o).palette.action.focusOpacity)},[`& .${e.deleteIcon}`]:{color:o.alpha((o.vars||o).palette[a].main,.7),"&:hover, &:active":{color:(o.vars||o).palette[a].main}}}}))]}})),yo=B("span",{name:"MuiChip",slot:"Label",overridesResolver:(o,r)=>{const{ownerState:a}=o,{size:l}=a;return[r.label,r[`label${t(l)}`]]}})({overflow:"hidden",textOverflow:"ellipsis",paddingLeft:12,paddingRight:12,whiteSpace:"nowrap",variants:[{props:{variant:"outlined"},style:{paddingLeft:11,paddingRight:11}},{props:{size:"small"},style:{paddingLeft:8,paddingRight:8}},{props:{size:"small",variant:"outlined"},style:{paddingLeft:7,paddingRight:7}}]});function U(o){return o.key==="Backspace"||o.key==="Delete"}const mo=u.forwardRef(function(r,a){const l=so({props:r,name:"MuiChip"}),{avatar:c,className:g,clickable:d,color:s="default",component:p,deleteIcon:v,disabled:C=!1,icon:b,label:P,onClick:k,onDelete:y,onKeyDown:L,onKeyUp:T,size:H="medium",variant:W="filled",tabIndex:A,skipFocusWhenDisabled:_=!1,slots:q={},slotProps:G={},...J}=l,Q=u.useRef(null),X=go(Q,a),O=i=>{i.stopPropagation(),y(i)},Y=i=>{i.currentTarget===i.target&&U(i)&&i.preventDefault(),L&&L(i)},Z=i=>{i.currentTarget===i.target&&y&&U(i)&&y(i),T&&T(i)},z=d!==!1&&k?!0:d,D=z||y?N:p||"div",E={...l,component:D,disabled:C,size:H,color:s,iconColor:u.isValidElement(b)&&b.props.color||s,onDelete:!!y,clickable:z,variant:W},m=$o(E),oo=D===N?{component:p||"div",focusVisibleClassName:m.focusVisible,...y&&{disableRipple:!0}}:{};let h=null;y&&(h=v&&u.isValidElement(v)?u.cloneElement(v,{className:w(v.props.className,m.deleteIcon),onClick:O}):S.jsx(vo,{className:m.deleteIcon,onClick:O}));let M=null;c&&u.isValidElement(c)&&(M=u.cloneElement(c,{className:w(m.avatar,c.props.className)}));let V=null;b&&u.isValidElement(b)&&(V=u.cloneElement(b,{className:w(m.icon,b.props.className)}));const j={slots:q,slotProps:G},[ao,eo]=F("root",{elementType:Co,externalForwardedProps:{...j,...J},ownerState:E,shouldForwardComponentProp:!0,ref:X,className:w(m.root,g),additionalProps:{disabled:z&&C?!0:void 0,tabIndex:_&&C?-1:A,...oo},getSlotProps:i=>({...i,onClick:f=>{var $;($=i.onClick)==null||$.call(i,f),k==null||k(f)},onKeyDown:f=>{var $;($=i.onKeyDown)==null||$.call(i,f),Y(f)},onKeyUp:f=>{var $;($=i.onKeyUp)==null||$.call(i,f),Z(f)}})}),[ro,lo]=F("label",{elementType:yo,externalForwardedProps:j,ownerState:E,className:m.label});return S.jsxs(ao,{as:D,...eo,children:[M||V,S.jsx(ro,{...lo,children:P}),h]})}),xo={primary:`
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
	`},ko=R(mo)(({$fullWidth:o,$variant:r,onDelete:a,onClick:l})=>`
	${xo[r]};

	background-color: var(--bg);
	font-weight: var(--weight);
	line-height: ${n.line.normal};
	padding: 0 ${n.spacing(4)};
	justify-content: space-between;

	${!a&&!l?`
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

	${l?`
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
`),wo=R.button`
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
`,Io=R.span`
	display: inline-block;
	max-width: 100%;
	overflow: hidden;
	text-overflow: ellipsis;
	vertical-align: top;
`,So=R.span`
	display: inline-block;
	width: 1px;
	height: 1px;
	margin-left: -1px;
	overflow: hidden;
	clip-path: inset(50%);
	vertical-align: top;
	white-space: nowrap;
`,Ko=({children:o,selected:r=!1,onDelete:a,label:l,fullWidth:c,variant:g,...d})=>{const{t:s}=bo(),p=u.useRef(void 0),v=g!==void 0?g:r?"primary":"secondary",C=d.role==="option",b=!!d.onClick,P=!b&&!C&&r,k=l?`${s("mosaic:common.remove")} ${l}`:s("mosaic:common.remove");return x.createElement(ko,{...d,$variant:v,"aria-selected":C?r:void 0,"aria-pressed":b&&!C?r:void 0,color:"default","data-testid":K.CHIP,deleteIcon:x.createElement(wo,{type:"button","aria-label":k,"data-testid":K.CHIP_DELETE_ICON,tabIndex:0},x.createElement(to,{"aria-hidden":"true"})),label:P?x.createElement(x.Fragment,null,x.createElement(Io,null,l),x.createElement(So,null,`, ${s("mosaic:common.selected")}`)):l,onDelete:a,ref:p,tabIndex:a?-1:void 0,title:l,$fullWidth:c,disableRipple:d.onClick?!0:void 0})};export{Ko as C,mo as a};
