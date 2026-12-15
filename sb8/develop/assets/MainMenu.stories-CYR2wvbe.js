import{j as o}from"./jsx-runtime-D_zvdyIk.js";import{H}from"./Home-Bx23HUNV.js";import{c as $}from"./createSvgIcon-TbZ0fr-h.js";import{s as ee,C as te,t as j,S as ne,D as ae,u as ie,I as oe}from"./scrollbarStyles-BD9uVHrW.js";import{H as se}from"./Help-BqPVwWaf.js";import{M as le}from"./MosaicContext-JkCIvr2z.js";import{r,R as n}from"./index-wekxHvEx.js";import{u as re}from"./useMosaicSettings-B7v_B1hk.js";import{c as l}from"./styled-components.browser.esm-DDzsJbQW.js";import{t as a}from"./sizes-BeWafy6f.js";import{S as ce}from"./Settings-jBnAWEnT.js";import{C as O}from"./Close-brVlBoUV.js";import{C as me,R as U}from"./StyledPopperPaper-frelBIHs.js";import"./TooltipIcon-Bg32Lmm2.js";import{B as ue}from"./Button-CVcwTHzo.js";import{E as de,a as pe}from"./stable-BFc8HSVh.js";import{u as he,T as ge}from"./useTooltip-cTPx78SQ.js";import{C as fe}from"./ChevronLeft-DroHY8JW.js";import{t as A}from"./testIds-B6Pox1zA.js";import{F as ve}from"./Popover-7KoQ-oCf.js";const be=$(o.jsx("path",{d:"M22 11V3h-7v3H9V3H2v8h7V8h2v10h4v3h7v-8h-7v3h-2V8h2v3z"})),ye=$(o.jsx("path",{d:"M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5C13 2.12 11.88 1 10.5 1S8 2.12 8 3.5V5H4c-1.1 0-1.99.9-1.99 2v3.8H3.5c1.49 0 2.7 1.21 2.7 2.7s-1.21 2.7-2.7 2.7H2V20c0 1.1.9 2 2 2h3.8v-1.5c0-1.49 1.21-2.7 2.7-2.7s2.7 1.21 2.7 2.7V22H17c1.1 0 2-.9 2-2v-4h1.5c1.38 0 2.5-1.12 2.5-2.5S21.88 11 20.5 11"})),xe=$(o.jsx("path",{d:"M3 18h18v-2H3zm0-5h18v-2H3zm0-7v2h18V6z"})),Me=$(o.jsx("path",{d:"M4 8h4V4H4zm6 12h4v-4h-4zm-6 0h4v-4H4zm0-6h4v-4H4zm6 0h4v-4h-4zm6-10v4h4V4zm-6 4h4V4h-4zm6 6h4v-4h-4zm0 6h4v-4h-4z"})),Ee=$(o.jsx("path",{d:"M10.09 15.59 11.5 17l5-5-5-5-1.41 1.41L12.67 11H3v2h9.67zM19 3H5c-1.11 0-2 .9-2 2v4h2V5h14v14H5v-4H3v4c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"})),we=$(o.jsx("path",{d:"M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7M2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2m4.31-.78 3.15 3.15.02-.16c0-1.66-1.34-3-3-3z"})),Se=l.nav(({$collapsed:e,$hidden:t,$zIndex:i})=>`
	--collapse-duration: 0.15s;
	--collapse-timing-fn: ease-in-out;
	--collapsed-width: 56px;
	--expanded-width: 200px;

	color: ${a.color.gray[100]};
	height: 100%;
	line-height: ${a.line.tight};
	position: relative;
	display: flex;
	transition-duration: var(--collapse-duration);
	transition-timing-function: var(--collapse-timing-fn);
	transition-property: margin-right;

	${t?"":`
		margin-right: ${e?"var(--collapsed-width)":"var(--expanded-width)"};
	`}

	${i===void 0?"":`
		z-index: ${i};
	`}
`),$e=l.div`
	position: absolute;
	left: 0;
	top: 0;
	height: 100%;
	width: 100vw;
`,Ie=l.div`
	display: flex;
	height: 100%;
	max-width: 100vw;

	${({$hidden:e})=>e?"":`
		position: absolute;
	`}
`,_e=l.div`
	margin-top: auto;
	border-top: 1px solid ${a.color.gray[800]};
`,ke=l.div`
	overflow: hidden;
`,Y=l(me)(({$rootPanel:e,$collapsed:t})=>`
	padding: ${a.spacing(1,0,0)};
	background-color: ${e?a.color.gray[925]:a.color.gray[900]};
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
`),L=l(U).attrs({$align:"center"})`
	color: ${a.color.gray[500]};
	padding: ${({$collapsed:e})=>e?a.spacing(0,4):a.spacing(0,3,0,6)};
	font-size: ${a.fontSize.body.lg};
	height: 40px;
	flex: none;
	transition-duration: var(--collapse-duration);
	transition-timing-function: var(--collapse-timing-fn);
	transition-property: padding-left;
`,W=l(ue)`
	&& {
		button {
			padding: ${a.spacing(1)};
			height: ${a.spacing(5)};
			width: ${a.spacing(5)};
			color: ${a.color.gray[100]};

			&:hover {
				background-color: ${a.color.gray[925]};
			}

			&:focus-visible {
				outline-color: ${a.color.gray[100]};
			}
		}

		svg {
			font-size: 16px;
			line-height: 16px;
		}
	}
`,Ce=l(W)`
	margin-left: ${a.spacing(-1)};
	margin-right: ${a.spacing(2)};
`,K=l(W)`
	margin-left: auto;
`,Q=l.ul`
	margin: 0;
	padding: 0;
	list-style: none;
	overflow: auto;
`,G=l(Q)`
	${ee}
`,T=l(G)`
	width: 200px;
`,ze=l(G)`
	min-width: 200px;
`,q=l.div`
	margin-right: ${a.spacing(1)};
	white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
	transition-duration: var(--collapse-duration);
	transition-timing-function: var(--collapse-timing-fn);
	transition-property: opacity;

	${({$invisible:e})=>e?`
		opacity: 0;
	`:""}
`,Pe=l(U).attrs({as:"li",$justify:"stretch"})``,Ne=l.button(({$isActive:e,$rootPanel:t,$collapsed:i})=>`
	all: unset;
	box-sizing: border-box;
	padding: ${i?a.spacing(0,4):a.spacing(0,3,0,6)};
	display: flex;
	height: 40px;
	align-items: center;
	cursor: pointer;
	width: 100%;
	transition-duration: var(--collapse-duration);
	transition-timing-function: var(--collapse-timing-fn);
	transition-property: padding-left;

	${e?`
		background-color: ${t?a.color.gray[950]:a.color.gray[925]};
		box-shadow: 0 0 20px rgba(0, 0, 0, ${t?"0.25":"0.19"}) inset;
	`:""}

	&:hover {
		background-color: ${t?a.color.gray[950]:a.color.gray[925]};
	}

	&:focus-visible {
		outline: 2px solid ${e?a.color.gold[600]:a.color.white};
		outline-offset: -6px;
	}
`),J=l.div`
	margin-right: ${a.spacing(2)};
	font-size: ${a.fontSize.icon.md};
	transition-duration: var(--collapse-duration);
	transition-timing-function: var(--collapse-timing-fn);
	transition-property: opacity;

	${({$isActive:e})=>e?`
		color: ${a.color.gold[600]};
	`:""}

	${({$collapsed:e})=>e?`
		width: var(--collapsed-width);
		margin: ${a.spacing(0,-3,0,-4)};
		padding: ${a.spacing("9px",4)};
	`:""}

	${({$isPlaceholder:e,$collapsed:t})=>e?`
		position: absolute;
		opacity: ${t?"1":"0"};
		z-index: 1;
	`:""}
`,He=l(te)`
	color: ${a.color.gray[600]};
	margin-left: auto;
	font-size: ${a.fontSize.icon.md};
`,X=r.createContext({push:j("push requires a MainMenuContext provider"),clearStack:j("clearStack requires a MainMenuContext provider"),active:void 0,onNav:j("onNav requires a MainMenuContext provider")}),B=()=>r.useContext(X),je=$(o.jsx("path",{d:"M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2"}));function Le({mIcon:e=null,depth:t}){return t>0?{Icon:e,isPlaceholderIcon:!1}:e?{Icon:e,isPlaceholderIcon:!1}:{Icon:je,isPlaceholderIcon:!0}}function qe({depth:e=0,...t}){const{anchorProps:i,tooltipProps:s}=he(),{push:c,clearStack:M,active:p,onNav:v,collapsed:h}=B(),{label:x,mIcon:y,items:u=de,attrs:d=pe,onNav:m}=t,g="href"in d&&d.href!==void 0?d.href:void 0,{Icon:_,isPlaceholderIcon:P}=Le({mIcon:y,depth:e}),k=r.useCallback(b=>{if(u.length){c({index:e,items:u,parent:t});return}if(m===!1)return;const{metaKey:N,ctrlKey:f}=b;g!==void 0&&(f||N)||(b.preventDefault(),typeof m=="function"?m({item:t,event:b}):v({item:t,event:b}),M())},[e,t,u,c,m,v,g,M]),C=t.isActive||p&&(p===t.name||p.startsWith(`${t.name}.`));return n.createElement(n.Fragment,null,n.createElement(Pe,null,n.createElement(Ne,{onClick:k,$rootPanel:!e,$isActive:C,$collapsed:h,...d,...g!==void 0?{href:g,as:"a"}:{}},_&&n.createElement(J,{$isActive:C,$isPlaceholder:P,$collapsed:h,...h?i:{}},n.createElement(_,null)),n.createElement(q,{$invisible:!e&&h},x),u.length>0&&n.createElement(He,null))),h&&n.createElement(ge,{...s,placement:"right"},x))}function Be({label:e,items:t,mIcon:i=null,depth:s}){const{collapsed:c}=B();return n.createElement("li",null,n.createElement(L,{$collapsed:c},i&&n.createElement(J,null,n.createElement(i,null)),n.createElement(q,{$invisible:!s&&c},e)),n.createElement(Q,null,n.createElement(z,{items:t,depth:s})))}function z({items:e,depth:t=0}){return n.createElement(n.Fragment,null,e.map(i=>i.type==="group"?n.createElement(Be,{key:i.name,depth:t,...i}):n.createElement(qe,{key:i.name,depth:t,...i})))}function Ae({onBack:e,title:t,items:i,depth:s}){const c=r.useRef(void 0),{clearStack:M,onClose:p,isMobileVariant:v}=B();return n.createElement(ve,{open:!0},n.createElement(ke,{ref:c,tabIndex:-1,"data-testid":A.MAIN_MENU_FLYOUT},n.createElement(ne,{timeout:v?0:void 0,in:!0,direction:"right",container:c.current},n.createElement(Y,null,n.createElement(L,null,e&&n.createElement(Ce,{variant:"text",mIcon:fe,size:"small",onClick:e,tooltip:"Back"}),n.createElement(q,{"data-testid":A.MAIN_MENU_FLYOUT_TITLE},t),n.createElement(K,{variant:"text",mIcon:O,size:"small",onClick:v?p:M,tooltip:"Close"})),n.createElement(ze,null,n.createElement(z,{items:i,depth:s}))))))}function V({items:e,active:t,onNav:i,variant:s,onVariantChange:c,zIndex:M,onClose:p,ariaLabel:v}){const[h,x]=r.useState([]),y=h[h.length-1],u=s==="icons_only",d=s==="mobile",m=s==="hidden"||d,g=(v==null?void 0:v.trim())||"Main Navigation",[_,P]=r.useMemo(()=>{const f=[],E=[];for(const w of e)w.pinned==="bottom"?E.push(w):f.push(w);return s!=="mobile"&&E.push({name:"__mos_menu_display",label:"Menu Display",mIcon:ce,items:[{name:"__mos_menu_display.full",label:"Full",onNav:()=>c("full"),mIcon:Ee,isActive:s==="full"},{name:"__mos_menu_display.icons_only",label:"Icons Only",onNav:()=>c("icons_only"),mIcon:Me,isActive:s==="icons_only"},{name:"__mos_menu_display.hidden",label:"Hidden",onNav:()=>c("hidden"),mIcon:we,isActive:s==="hidden"}]}),[f,E]},[e,c,s]),k=r.useCallback(({index:f,items:E,parent:w})=>{x(Z=>[...Z.slice(0,f),{items:E,parent:w}])},[]),C=r.useCallback(()=>{x(f=>f.slice(0,f.length-1))},[]),b=r.useCallback(()=>x([]),[]);r.useEffect(()=>{const f=({key:E,repeat:w})=>{E!=="Escape"||w||b()};return window.document.addEventListener("keydown",f),()=>window.document.removeEventListener("keydown",f)},[b]);const N=r.useMemo(()=>({push:k,clearStack:b,active:t,onNav:i,collapsed:u,hidden:m,isMobileVariant:d,onClose:p}),[k,b,t,i,u,m,d,p]);return n.createElement(X.Provider,{value:N},n.createElement(Se,{$collapsed:u,$hidden:m,$zIndex:M,"aria-label":g},y&&!m&&n.createElement($e,{onClick:b}),n.createElement(Ie,{$hidden:m},(!d||!y)&&n.createElement(Y,{$rootPanel:!0,$collapsed:u},m&&n.createElement(L,null,n.createElement(K,{variant:"text",mIcon:O,size:"small",onClick:p,tooltip:"Close"})),n.createElement(T,null,n.createElement(z,{items:_})),n.createElement(_e,null,n.createElement(T,null,n.createElement(z,{items:P})))),y&&n.createElement(Ae,{items:y.items,title:y.parent.label,depth:h.length,onBack:d?b:h.length>1?C:void 0}))))}const Te={anchor:"left",variant:"temporary",ModalProps:{disableEnforceFocus:!0},PaperProps:{style:{backgroundColor:"transparent",borderRight:"0px",boxShadow:"none",zIndex:"auto"}}};function Ve(e){const{variant:t,zIndex:i}=e,s=r.useMemo(()=>({zIndex:i}),[i]);return t==="hidden"||t==="mobile"?n.createElement(ae,{...Te,open:e.open,onClose:e.onClose,style:s},n.createElement(V,{...e})):n.createElement(V,{...e})}const Fe=`Lorem ipsum odor amet, consectetuer adipiscing elit. Pellentesque placerat praesent dignissim iaculis eget fusce. Aliquet praesent quis purus id iaculis est himenaeos. Eu mi luctus pellentesque id magnis natoque placerat. Aenean erat semper dolor, luctus libero tellus convallis. Parturient eros nisi feugiat malesuada augue hendrerit nulla.

Venenatis pharetra taciti aptent pretium et. Habitasse id egestas platea eu; himenaeos ex nec gravida. Suspendisse habitasse eget varius neque; taciti sociosqu sem auctor. Arcu justo odio proin cursus tempus sem. Ac viverra inceptos lacinia congue lectus. Iaculis litora tempor eget non quam euismod nascetur.

Fringilla ultrices erat convallis lobortis augue ullamcorper amet. Ac lobortis taciti facilisis proin duis tortor elit. Taciti viverra nostra hac dapibus himenaeos ac. Etiam faucibus tortor praesent sollicitudin penatibus vulputate ipsum nullam. Suscipit nostra penatibus venenatis pulvinar ac. Erat massa commodo elit nulla tellus lectus sollicitudin. Cubilia fames potenti lacus posuere; tortor fusce! Sagittis pellentesque at class pulvinar vivamus; justo hac habitant.

Diam vitae consequat est nullam vitae proin rutrum porta. Per cubilia ante tempor; sollicitudin aenean platea neque purus. Suspendisse hendrerit ultricies finibus magnis lacinia natoque fames. Conubia neque felis torquent iaculis diam eros. Massa sit imperdiet dictum, cubilia orci adipiscing. Quisque quam commodo elementum, proin duis sit?

Interdum ante cursus iaculis amet dui cubilia; arcu est. Vel vivamus potenti dui vivamus nulla egestas rhoncus amet neque. Commodo ex dapibus a; odio conubia quisque magnis. Ornare massa quam volutpat euismod convallis commodo netus rhoncus. Mus magnis praesent sem integer vivamus maecenas donec. Ultricies dui vivamus viverra pretium eros parturient parturient non. Torquent neque in sociosqu adipiscing, vitae montes. Lacinia metus laoreet ante nunc orci.`,Re=l.div`
	flex: 0 0 auto;
	background: ${a.color.black};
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
`,De=function(e){const i=Math.max(window.innerHeight,window.innerWidth)<1024?"mobile":e.variant;return o.jsxs(Re,{children:[["hidden","mobile"].includes(i)&&o.jsx("span",{title:"Open Navigation",className:"menuButton",children:o.jsx(xe,{onClick:e.openNav})}),o.jsx("img",{src:"https://auth.simpleviewinc.com/static_shared/simpleview_reverse.png",className:"logo"})]})},Oe=l.div`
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
`,Ue="sv-mosaic-left-nav-variant",Ye=()=>{},We=function(e){var d,m;const[t,i]=r.useState({open:!1,collapsed:!1,variant:localStorage.getItem(Ue)??"full",label:((d=e.items[0])==null?void 0:d.label)||"home",name:((m=e.items[0])==null?void 0:m.name)||"Home"}),s=Number(e.mobileBreakpoint),p=ie(`(min-width: ${s!==s?1024:s}px)`,{defaultMatches:!0})?t.variant:"mobile",v=function(){i({...t,open:!0})},h=function(){i({...t,open:!1})},x=function({item:g}){i({...t,open:!1,label:g.label,name:g.name})},y=function(g){localStorage.setItem("sv-mosaic-left-nav-variant",g),i({...t,variant:g,open:!1})},u=r.useRef(null);return r.useEffect(()=>{u.current&&u.current.scrollTo(0,0)},[t.label,t.name]),o.jsxs(Oe,{onClick:Ye,$onlyContent:e.onlyContent,children:[o.jsx(De,{variant:p,openNav:v}),o.jsxs("div",{className:"main",children:[o.jsx(Ve,{active:t.name,open:t.open,items:e.items,variant:p,onClose:h,onNav:x,onVariantChange:y,zIndex:1101,ariaLabel:e.ariaLabel}),o.jsxs("div",{className:"content",ref:u,children:[!e.onlyContent&&o.jsxs(o.Fragment,{children:[o.jsx("h1",{children:t.label}),o.jsx("h2",{children:t.name})]}),e.children?e.children:Fe]})]})]})},Ke={title:"Components/MainMenu"},I=e=>[{name:`sitemap.${e}.main`,label:"Main Navigation"},{name:`sitemap.${e}.secondary`,label:"Secondary Navigation"},{name:`sitemap.${e}.footer`,label:"Footer Navigation"},{name:`sitemap.${e}.landing`,label:"Landing Pages"},{name:`sitemap.${e}.system`,label:"System"},{name:`sitemap.${e}.microsites`,label:"Microsites"}],Qe=[{name:"home",label:"Home",mIcon:H},{name:"sitemap",label:"Sitemap",mIcon:be,items:[{name:"sitemap.primary",label:"Primary",items:I("primary")},{name:"sitemap.dutch",label:"Dutch",items:I("dutch")},{name:"sitemap.french",label:"French",items:I("french")},{name:"sitemap.spanish",label:"Spanish",items:I("spanish")},{name:"sitemap.ethiophia",label:"Federal Democratic Republic of Ethiopia",items:I("ethiophia")}]},{mIcon:oe,name:"assets",label:"Assets",items:[{name:"assets.documents",label:"Documents"},{name:"assets.external",label:"External Links"},{name:"assets.images",label:"Images"},{name:"assets.videos",label:"Videos"}]},{name:"long.names",label:"Long menu labels that have no business being so long",type:"item",items:[{name:"super.long.name",label:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque ut sapien nulla. Sed vestibulum magna eu ante tincidunt, sit amet sagittis turpis gravida. Sed et tincidunt diam.",type:"item"}]},{name:"modules",label:"Action Types",type:"group",mIcon:ye,items:[{name:"click_variations.default",label:"Default"},{name:"click_variations.default_with_href",label:"Default with href",attrs:{href:"https://www.google.com/"}},{name:"click_variations.href_only",label:"Href, default prevented",onNav:!1,attrs:{href:"https://www.google.com/"}},{name:"click_variations.href_new_window",label:"Href, new window",onNav:!1,attrs:{href:"https://www.google.com/",target:"_blank"}},{name:"click_variations.custom_handler",label:"Custom Handler",onNav:function(){alert("Custom handler!")}}]},{name:"pinned_bottom",label:"Pinned Bottom",pinned:"bottom",mIcon:se,items:[{name:"pinned_bottom.short",label:"Short"},{name:"pinned_bottom.short_icon",label:"Short Icon",mIcon:H},{name:"pinned_bottom.short_icon_children",label:"Short Icon Children",mIcon:H,items:[{name:"pinned_bottom.short_icon_children.item",label:"Item"}]}]}],S=({mobileBreakpoint:e,ariaLabel:t})=>{const i=re();return o.jsx(le.Provider,{value:i,children:o.jsx("div",{style:{height:"100vh"},children:o.jsx(We,{items:Qe,mobileBreakpoint:e,ariaLabel:t})})})};S.args={mobileBreakpoint:1024,ariaLabel:void 0};S.argTypes={mobileBreakpoint:{name:"Mobile Breakpoint",control:{type:"number"}},ariaLabel:{name:"Navigation Label",control:{type:"text"}}};var F,R,D;S.parameters={...S.parameters,docs:{...(F=S.parameters)==null?void 0:F.docs,source:{originalSource:`({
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
}`,...(D=(R=S.parameters)==null?void 0:R.docs)==null?void 0:D.source}}};const Ge=["Playground"],vt=Object.freeze(Object.defineProperty({__proto__:null,Playground:S,__namedExportsOrder:Ge,default:Ke},Symbol.toStringTag,{value:"Module"}));export{vt as s};
