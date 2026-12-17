import{j as s}from"./jsx-runtime-D_zvdyIk.js";import{H as L}from"./Home-BvyurBMk.js";import{c as _}from"./createSvgIcon-Bylug1cf.js";import{s as ae,C as ie,t as R,u as oe,S as se,D as le,a as re,I as ce}from"./scrollbarStyles-Bppt0_t3.js";import{H as me}from"./Help-8Vhyq4CY.js";import{M as ue}from"./MosaicContext-Cf8QHMUu.js";import{r,R as n}from"./index-wekxHvEx.js";import{u as de}from"./useMosaicSettings-C8vdL9bQ.js";import{c as l}from"./styled-components.browser.esm-DDzsJbQW.js";import{t as i}from"./sizes-BeWafy6f.js";import{S as pe}from"./Settings-CTNNu75u.js";import{C as Y}from"./Close-Dnk2-xa8.js";import{C as he,R as K}from"./StyledPopperPaper-DJgkvRN1.js";import"./TooltipIcon-C01PloGa.js";import{B as fe}from"./Button-CcdViSZ5.js";import{E as ge,a as ve}from"./stable-BFc8HSVh.js";import{u as be,T as ye}from"./useTooltip-BTvsaUjY.js";import{C as xe}from"./ChevronLeft-Cez0IQSw.js";import{t as F}from"./testIds-B6Pox1zA.js";import{F as Me}from"./Popover-Dt_bU2ft.js";const Ee=_(s.jsx("path",{d:"M22 11V3h-7v3H9V3H2v8h7V8h2v10h4v3h7v-8h-7v3h-2V8h2v3z"})),we=_(s.jsx("path",{d:"M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5C13 2.12 11.88 1 10.5 1S8 2.12 8 3.5V5H4c-1.1 0-1.99.9-1.99 2v3.8H3.5c1.49 0 2.7 1.21 2.7 2.7s-1.21 2.7-2.7 2.7H2V20c0 1.1.9 2 2 2h3.8v-1.5c0-1.49 1.21-2.7 2.7-2.7s2.7 1.21 2.7 2.7V22H17c1.1 0 2-.9 2-2v-4h1.5c1.38 0 2.5-1.12 2.5-2.5S21.88 11 20.5 11"})),Se=_(s.jsx("path",{d:"M3 18h18v-2H3zm0-5h18v-2H3zm0-7v2h18V6z"})),Ie=_(s.jsx("path",{d:"M4 8h4V4H4zm6 12h4v-4h-4zm-6 0h4v-4H4zm0-6h4v-4H4zm6 0h4v-4h-4zm6-10v4h4V4zm-6 4h4V4h-4zm6 6h4v-4h-4zm0 6h4v-4h-4z"})),$e=_(s.jsx("path",{d:"M10.09 15.59 11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67zM19 3H5c-1.11 0-2 .9-2 2v4h2V5h14v14H5v-4H3v4c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"})),_e=_(s.jsx("path",{d:"M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7M2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2m4.31-.78 3.15 3.15.02-.16c0-1.66-1.34-3-3-3z"})),ke=l.nav(({$collapsed:e,$hidden:t,$zIndex:a})=>`
	--collapse-duration: 0.15s;
	--collapse-timing-fn: ease-in-out;
	--collapsed-width: 56px;
	--expanded-width: 200px;

	color: ${i.color.gray[100]};
	height: 100%;
	line-height: ${i.line.tight};
	position: relative;
	display: flex;
	transition-duration: var(--collapse-duration);
	transition-timing-function: var(--collapse-timing-fn);
	transition-property: margin-right;

	${t?"":`
		margin-right: ${e?"var(--collapsed-width)":"var(--expanded-width)"};
	`}

	${a===void 0?"":`
		z-index: ${a};
	`}
`),Ce=l.div`
	position: absolute;
	left: 0;
	top: 0;
	height: 100%;
	width: 100vw;
`,ze=l.div`
	display: flex;
	height: 100%;
	max-width: 100vw;

	${({$hidden:e})=>e?"":`
		position: absolute;
	`}
`,Ne=l.div`
	margin-top: auto;
	border-top: 1px solid ${i.color.gray[800]};
`,Pe=l.div`
	overflow: hidden;
`,W=l(he)(({$rootPanel:e,$collapsed:t})=>`
	padding: ${i.spacing(1,0,0)};
	background-color: ${e?i.color.gray[925]:i.color.gray[900]};
	overflow: hidden;
	transition-duration: var(--collapse-duration);
	transition-timing-function: var(--collapse-timing-fn);
	transition-property: width;
	height: 100%;
	flex: none;

	${e?t?`
		width: var(--collapsed-width);
	`:`
		width: var(--expanded-width);
	`:""}
`),q=l(K).attrs({$align:"center"})`
	color: ${i.color.gray[500]};
	padding: ${({$collapsed:e})=>e?i.spacing(0,4):i.spacing(0,3,0,6)};
	font-size: ${i.fontSize.body.lg};
	height: 40px;
	flex: none;
	transition-duration: var(--collapse-duration);
	transition-timing-function: var(--collapse-timing-fn);
	transition-property: padding-left;
`,Q=l(fe)`
	&& {
		button {
			padding: ${i.spacing(1)};
			height: ${i.spacing(5)};
			width: ${i.spacing(5)};
			color: ${i.color.gray[100]};

			&:hover {
				background-color: ${i.color.gray[925]};
			}

			&:focus-visible {
				outline-color: ${i.color.gray[100]};
			}
		}

		svg {
			font-size: 16px;
			line-height: 16px;
		}
	}
`,He=l(Q)`
	margin-left: ${i.spacing(-1)};
	margin-right: ${i.spacing(2)};
`,G=l(Q)`
	margin-left: auto;
`,J=l.ul`
	margin: 0;
	padding: 0;
	list-style: none;
	overflow: auto;
`,X=l(J)`
	${ae}
`,T=l(X)`
	width: 200px;
`,je=l(X)`
	min-width: 200px;
`,B=l.div`
	margin-right: ${i.spacing(1)};
	white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
	transition-duration: var(--collapse-duration);
	transition-timing-function: var(--collapse-timing-fn);
	transition-property: opacity;

	${({$invisible:e})=>e?`
		opacity: 0;
	`:""}
`,Le=l(K).attrs({as:"li",$justify:"stretch"})``,Re=l.button(({$isActive:e,$rootPanel:t,$collapsed:a})=>`
	all: unset;
	box-sizing: border-box;
	padding: ${a?i.spacing(0,4):i.spacing(0,3,0,6)};
	display: flex;
	height: 40px;
	align-items: center;
	cursor: pointer;
	width: 100%;
	transition-duration: var(--collapse-duration);
	transition-timing-function: var(--collapse-timing-fn);
	transition-property: padding-left;

	${e?`
		background-color: ${t?i.color.gray[950]:i.color.gray[925]};
		box-shadow: 0 0 20px rgba(0, 0, 0, ${t?"0.25":"0.19"}) inset;
	`:""}

	&:hover {
		background-color: ${t?i.color.gray[950]:i.color.gray[925]};
	}

	&:focus-visible {
		outline: 2px solid ${e?i.color.gold[600]:i.color.white};
		outline-offset: -6px;
	}
`),Z=l.div`
	margin-right: ${i.spacing(2)};
	font-size: ${i.fontSize.icon.md};
	transition-duration: var(--collapse-duration);
	transition-timing-function: var(--collapse-timing-fn);
	transition-property: opacity;

	${({$isActive:e})=>e?`
		color: ${i.color.gold[600]};
	`:""}

	${({$collapsed:e})=>e?`
		width: var(--collapsed-width);
		margin: ${i.spacing(0,-3,0,-4)};
		padding: ${i.spacing("9px",4)};
	`:""}

	${({$isPlaceholder:e,$collapsed:t})=>e?`
		position: absolute;
		opacity: ${t?"1":"0"};
		z-index: 1;
	`:""}
`,qe=l(ie)`
	color: ${i.color.gray[600]};
	margin-left: auto;
	font-size: ${i.fontSize.icon.md};
`,ee=r.createContext({push:R("push requires a MainMenuContext provider"),clearStack:R("clearStack requires a MainMenuContext provider"),active:void 0,onNav:R("onNav requires a MainMenuContext provider")}),A=()=>r.useContext(ee),Be=_(s.jsx("path",{d:"M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2"}));function Ae({mIcon:e=null,depth:t}){return t>0?{Icon:e,isPlaceholderIcon:!1}:e?{Icon:e,isPlaceholderIcon:!1}:{Icon:Be,isPlaceholderIcon:!0}}function Fe({depth:e=0,actionRef:t,...a}){const{anchorProps:o,tooltipProps:c}=be(),{push:M,clearStack:m,active:v,onNav:u,collapsed:f}=A(),{label:b,mIcon:g,items:p=ge,attrs:d=ve,onNav:y}=a,w="href"in d&&d.href!==void 0?d.href:void 0,{Icon:k,isPlaceholderIcon:N}=Ae({mIcon:g,depth:e}),j=r.useCallback(S=>{if(p.length){M({index:e,items:p,parent:a});return}if(y===!1)return;const{metaKey:C,ctrlKey:E}=S;w!==void 0&&(E||C)||(S.preventDefault(),typeof y=="function"?y({item:a,event:S}):u({item:a,event:S}),m())},[e,a,p,M,y,u,w,m]),P=a.isActive||v&&(v===a.name||v.startsWith(`${a.name}.`));return n.createElement(n.Fragment,null,n.createElement(Le,null,n.createElement(Re,{ref:t,onClick:j,$rootPanel:!e,$isActive:P,$collapsed:f,...d,...w!==void 0?{href:w,as:"a"}:{}},k&&n.createElement(Z,{$isActive:P,$isPlaceholder:N,$collapsed:f,...f?o:{}},n.createElement(k,null)),n.createElement(B,{$invisible:!e&&f},b),p.length>0&&n.createElement(qe,null))),f&&n.createElement(ye,{...c,placement:"right"},b))}function Te({label:e,items:t,mIcon:a=null,depth:o,firstItemRef:c}){const{collapsed:M}=A();return n.createElement("li",null,n.createElement(q,{$collapsed:M},a&&n.createElement(Z,null,n.createElement(a,null)),n.createElement(B,{$invisible:!o&&M},e)),n.createElement(J,null,n.createElement(H,{items:t,depth:o,firstItemRef:c})))}function Ve(e){var t;for(const a of e){if(a.type==="group"){if(!((t=a.items)===null||t===void 0)&&t.length)return a.name;continue}return a.name}}function H({items:e,depth:t=0,firstItemRef:a}){const o=Ve(e);return n.createElement(n.Fragment,null,e.map(c=>c.type==="group"?n.createElement(Te,{key:c.name,depth:t,firstItemRef:c.name===o?a:void 0,...c}):n.createElement(Fe,{key:c.name,depth:t,actionRef:c.name===o?a:void 0,...c})))}const De=r.forwardRef(function({onBack:t,title:a,items:o,depth:c,firstItemRef:M},m){const v=r.useRef(null),u=oe([v,m]),{clearStack:f,onClose:b,isMobileVariant:g}=A();return n.createElement(Me,{open:!0},n.createElement(Pe,{ref:u,tabIndex:-1,"data-testid":F.MAIN_MENU_FLYOUT},n.createElement(se,{timeout:g?0:void 0,in:!0,direction:"right",container:v.current},n.createElement(W,null,n.createElement(q,null,t&&n.createElement(He,{variant:"text",mIcon:xe,size:"small",onClick:t,tooltip:"Back"}),n.createElement(B,{"data-testid":F.MAIN_MENU_FLYOUT_TITLE},a),n.createElement(G,{variant:"text",mIcon:Y,size:"small",onClick:g?b:f,tooltip:"Close"})),n.createElement(je,null,n.createElement(H,{items:o,depth:c,firstItemRef:M}))))))});function V({items:e,active:t,onNav:a,variant:o,onVariantChange:c,zIndex:M,onClose:m,ariaLabel:v}){const[u,f]=r.useState([]),b=u[u.length-1],g=o==="icons_only",p=o==="mobile",d=o==="hidden"||p,y=(v==null?void 0:v.trim())||"Main Navigation",w=r.useRef(!1),k=r.useRef(null),N=r.useRef(null),[j,P]=r.useMemo(()=>{const h=[],x=[];for(const I of e)I.pinned==="bottom"?x.push(I):h.push(I);return o!=="mobile"&&x.push({name:"__mos_menu_display",label:"Menu Display",mIcon:pe,items:[{name:"__mos_menu_display.full",label:"Full",onNav:()=>c("full"),mIcon:$e,isActive:o==="full"},{name:"__mos_menu_display.icons_only",label:"Icons Only",onNav:()=>c("icons_only"),mIcon:Ie,isActive:o==="icons_only"},{name:"__mos_menu_display.hidden",label:"Hidden",onNav:()=>c("hidden"),mIcon:_e,isActive:o==="hidden"}]}),[h,x]},[e,c,o]),S=r.useCallback(({index:h,items:x,parent:I})=>{f(ne=>[...ne.slice(0,h),{items:x,parent:I}])},[]),C=r.useCallback(()=>{w.current=!0,f(h=>h.slice(0,h.length-1))},[]),E=r.useCallback(()=>f([]),[]);r.useLayoutEffect(()=>{var h,x;w.current&&(w.current=!1,(x=(h=N.current)!==null&&h!==void 0?h:k.current)===null||x===void 0||x.focus())},[u]),r.useEffect(()=>{const h=({key:x,repeat:I})=>{if(!(x!=="Escape"||I)){if(p){u.length>0?E():m==null||m();return}if(u.length>1){C();return}if(u.length===1){E();return}d&&(m==null||m())}};return window.document.addEventListener("keydown",h),()=>window.document.removeEventListener("keydown",h)},[E,d,p,m,C,u.length]);const te=r.useMemo(()=>({push:S,clearStack:E,active:t,onNav:a,collapsed:g,hidden:d,isMobileVariant:p,onClose:m}),[S,E,t,a,g,d,p,m]);return n.createElement(ee.Provider,{value:te},n.createElement(ke,{$collapsed:g,$hidden:d,$zIndex:M,"aria-label":y},b&&!d&&n.createElement(Ce,{onClick:E}),n.createElement(ze,{$hidden:d},(!p||!b)&&n.createElement(W,{$rootPanel:!0,$collapsed:g},d&&n.createElement(q,null,n.createElement(G,{variant:"text",mIcon:Y,size:"small",onClick:m,tooltip:"Close"})),n.createElement(T,null,n.createElement(H,{items:j})),n.createElement(Ne,null,n.createElement(T,null,n.createElement(H,{items:P})))),b&&n.createElement(De,{ref:k,firstItemRef:N,items:b.items,title:b.parent.label,depth:u.length,onBack:p?E:u.length>1?C:void 0}))))}const Oe={anchor:"left",variant:"temporary",ModalProps:{disableEnforceFocus:!0,disableEscapeKeyDown:!0},PaperProps:{style:{backgroundColor:"transparent",borderRight:"0px",boxShadow:"none",zIndex:"auto"}}};function Ue(e){const{variant:t,zIndex:a}=e,o=r.useMemo(()=>({zIndex:a}),[a]);return t==="hidden"||t==="mobile"?n.createElement(le,{...Oe,open:e.open,onClose:e.onClose,style:o},n.createElement(V,{...e})):n.createElement(V,{...e})}const Ye=`Lorem ipsum odor amet, consectetuer adipiscing elit. Pellentesque placerat praesent dignissim iaculis eget fusce. Aliquet praesent quis purus id iaculis est himenaeos. Eu mi luctus pellentesque id magnis natoque placerat. Aenean erat semper dolor, luctus libero tellus convallis. Parturient eros nisi feugiat malesuada augue hendrerit nulla.

Venenatis pharetra taciti aptent pretium et. Habitasse id egestas platea eu; himenaeos ex nec gravida. Suspendisse habitasse eget varius neque; taciti sociosqu sem auctor. Arcu justo odio proin cursus tempus sem. Ac viverra inceptos lacinia congue lectus. Iaculis litora tempor eget non quam euismod nascetur.

Fringilla ultrices erat convallis lobortis augue ullamcorper amet. Ac lobortis taciti facilisis proin duis tortor elit. Taciti viverra nostra hac dapibus himenaeos ac. Etiam faucibus tortor praesent sollicitudin penatibus vulputate ipsum nullam. Suscipit nostra penatibus venenatis pulvinar ac. Erat massa commodo elit nulla tellus lectus sollicitudin. Cubilia fames potenti lacus posuere; tortor fusce! Sagittis pellentesque at class pulvinar vivamus; justo hac habitant.

Diam vitae consequat est nullam vitae proin rutrum porta. Per cubilia ante tempor; sollicitudin aenean platea neque purus. Suspendisse hendrerit ultricies finibus magnis lacinia natoque fames. Conubia neque felis torquent iaculis diam eros. Massa sit imperdiet dictum, cubilia orci adipiscing. Quisque quam commodo elementum, proin duis sit?

Interdum ante cursus iaculis amet dui cubilia; arcu est. Vel vivamus potenti dui vivamus nulla egestas rhoncus amet neque. Commodo ex dapibus a; odio conubia quisque magnis. Ornare massa quam volutpat euismod convallis commodo netus rhoncus. Mus magnis praesent sem integer vivamus maecenas donec. Ultricies dui vivamus viverra pretium eros parturient parturient non. Torquent neque in sociosqu adipiscing, vitae montes. Lacinia metus laoreet ante nunc orci.`,Ke=l.div`
	flex: 0 0 auto;
	background: ${i.color.black};
	color: white;
	padding: 6px 16px;
	display: flex;
	align-items: center;
	min-height: 40px;
	box-sizing: border-box;

	& > .menuButton {
		margin-right: 12px;
		cursor: pointer;
		display: flex;
		align-items: center;
	}
	& > .logo {
		max-height: 20px;
	}
`,We=function(e){const a=Math.max(window.innerHeight,window.innerWidth)<1024?"mobile":e.variant;return s.jsxs(Ke,{children:[["hidden","mobile"].includes(a)&&s.jsx("span",{title:"Open Navigation",className:"menuButton",children:s.jsx(Se,{onClick:e.openNav})}),s.jsx("img",{src:"https://auth.simpleviewinc.com/static_shared/simpleview_reverse.png",className:"logo"})]})},Qe=l.div`
	height: 100%;
	display: flex;
	flex-direction: column;

	& > .main {
		flex: 1 1 0;
		overflow: hidden;
		display: flex;
	}

	& > .main > .left {
		flex: 0 0 auto;
		overflow-y: auto;
	}

	& > .main > .content {
		padding: ${({$onlyContent:e})=>e?"0px":"16px"};
		flex: 1 1 0;
		overflow-y: auto;
	}

	& h1 {
		margin-top: 0px;
	}
`,Ge="sv-mosaic-left-nav-variant",Je=()=>{},Xe=function(e){var p,d;const[t,a]=r.useState({open:!1,collapsed:!1,variant:localStorage.getItem(Ge)??"full",label:((p=e.items[0])==null?void 0:p.label)||"home",name:((d=e.items[0])==null?void 0:d.name)||"Home"}),o=Number(e.mobileBreakpoint),m=re(`(min-width: ${o!==o?1024:o}px)`,{defaultMatches:!0})?t.variant:"mobile",v=function(){a({...t,open:!0})},u=function(){a({...t,open:!1})},f=function({item:y}){a({...t,open:!1,label:y.label,name:y.name})},b=function(y){localStorage.setItem("sv-mosaic-left-nav-variant",y),a({...t,variant:y,open:!1})},g=r.useRef(null);return r.useEffect(()=>{g.current&&g.current.scrollTo(0,0)},[t.label,t.name]),s.jsxs(Qe,{onClick:Je,$onlyContent:e.onlyContent,children:[s.jsx(We,{variant:m,openNav:v}),s.jsxs("div",{className:"main",children:[s.jsx(Ue,{active:t.name,open:t.open,items:e.items,variant:m,onClose:u,onNav:f,onVariantChange:b,zIndex:1101,ariaLabel:e.ariaLabel}),s.jsxs("div",{className:"content",ref:g,children:[!e.onlyContent&&s.jsxs(s.Fragment,{children:[s.jsx("h1",{children:t.label}),s.jsx("h2",{children:t.name})]}),e.children?e.children:Ye]})]})]})},Ze={title:"Components/MainMenu"},z=e=>[{name:`sitemap.${e}.main`,label:"Main Navigation"},{name:`sitemap.${e}.secondary`,label:"Secondary Navigation"},{name:`sitemap.${e}.footer`,label:"Footer Navigation"},{name:`sitemap.${e}.landing`,label:"Landing Pages"},{name:`sitemap.${e}.system`,label:"System"},{name:`sitemap.${e}.microsites`,label:"Microsites"}],et=[{name:"home",label:"Home",mIcon:L},{name:"sitemap",label:"Sitemap",mIcon:Ee,items:[{name:"sitemap.primary",label:"Primary",items:z("primary")},{name:"sitemap.dutch",label:"Dutch",items:z("dutch")},{name:"sitemap.french",label:"French",items:z("french")},{name:"sitemap.spanish",label:"Spanish",items:z("spanish")},{name:"sitemap.ethiophia",label:"Federal Democratic Republic of Ethiopia",items:z("ethiophia")}]},{mIcon:ce,name:"assets",label:"Assets",items:[{name:"assets.documents",label:"Documents"},{name:"assets.external",label:"External Links"},{name:"assets.images",label:"Images"},{name:"assets.videos",label:"Videos"}]},{name:"long.names",label:"Long menu labels that have no business being so long",type:"item",items:[{name:"super.long.name",label:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque ut sapien nulla. Sed vestibulum magna eu ante tincidunt, sit amet sagittis turpis gravida. Sed et tincidunt diam.",type:"item"}]},{name:"modules",label:"Action Types",type:"group",mIcon:we,items:[{name:"click_variations.default",label:"Default"},{name:"click_variations.default_with_href",label:"Default with href",attrs:{href:"https://www.google.com/"}},{name:"click_variations.href_only",label:"Href, default prevented",onNav:!1,attrs:{href:"https://www.google.com/"}},{name:"click_variations.href_new_window",label:"Href, new window",onNav:!1,attrs:{href:"https://www.google.com/",target:"_blank"}},{name:"click_variations.custom_handler",label:"Custom Handler",onNav:function(){alert("Custom handler!")}}]},{name:"pinned_bottom",label:"Pinned Bottom",pinned:"bottom",mIcon:me,items:[{name:"pinned_bottom.short",label:"Short"},{name:"pinned_bottom.short_icon",label:"Short Icon",mIcon:L},{name:"pinned_bottom.short_icon_children",label:"Short Icon Children",mIcon:L,items:[{name:"pinned_bottom.short_icon_children.item",label:"Item"}]}]}],$=({mobileBreakpoint:e,ariaLabel:t})=>{const a=de();return s.jsx(ue.Provider,{value:a,children:s.jsx("div",{style:{height:"100vh"},children:s.jsx(Xe,{items:et,mobileBreakpoint:e,ariaLabel:t})})})};$.args={mobileBreakpoint:1024,ariaLabel:void 0};$.argTypes={mobileBreakpoint:{name:"Mobile Breakpoint",control:{type:"number"}},ariaLabel:{name:"Navigation Label",control:{type:"text"}}};var D,O,U;$.parameters={...$.parameters,docs:{...(D=$.parameters)==null?void 0:D.docs,source:{originalSource:`({
  mobileBreakpoint,
  ariaLabel
}: typeof Playground.args): ReactElement => {
  const mosaicSettings = useMosaicSettings();
  return <MosaicContext.Provider value={mosaicSettings}>
            <div style={{
      height: "100vh"
    }}>
                <MainMenuNavWrapper items={items} mobileBreakpoint={mobileBreakpoint} ariaLabel={ariaLabel} />
            </div>
        </MosaicContext.Provider>;
}`,...(U=(O=$.parameters)==null?void 0:O.docs)==null?void 0:U.source}}};const tt=["Playground"],Et=Object.freeze(Object.defineProperty({__proto__:null,Playground:$,__namedExportsOrder:tt,default:Ze},Symbol.toStringTag,{value:"Module"}));export{Et as s};
