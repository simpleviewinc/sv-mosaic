import{r as i,R as l}from"./index-wekxHvEx.js";import{t as S}from"./testIds-B6Pox1zA.js";import{c as s}from"./styled-components.browser.esm-DDzsJbQW.js";import{t as r}from"./sizes-BeWafy6f.js";import{T as v}from"./mergeSlotProps-DU4484Lo.js";import{O as T}from"./OptionField-R5YykxyG.js";let x=!0,w=!1;const V=new v,B={text:!0,search:!0,url:!0,tel:!0,email:!0,password:!0,number:!0,date:!0,month:!0,week:!0,time:!0,datetime:!0,"datetime-local":!0};function K(e){const{type:t,tagName:o}=e;return!!(o==="INPUT"&&B[t]&&!e.readOnly||o==="TEXTAREA"&&!e.readOnly||e.isContentEditable)}function L(e){e.metaKey||e.altKey||e.ctrlKey||(x=!0)}function y(){x=!1}function O(){this.visibilityState==="hidden"&&w&&(x=!0)}function R(e){e.addEventListener("keydown",L,!0),e.addEventListener("mousedown",y,!0),e.addEventListener("pointerdown",y,!0),e.addEventListener("touchstart",y,!0),e.addEventListener("visibilitychange",O,!0)}function I(e){const{target:t}=e;try{return t.matches(":focus-visible")}catch{}return x||K(t)}function z(){const e=i.useCallback(n=>{n!=null&&R(n.ownerDocument)},[]),t=i.useRef(!1);function o(){return t.current?(w=!0,V.start(100,()=>{w=!1}),t.current=!1,!0):!1}function c(n){return I(n)?(t.current=!0,!0):!1}return{isFocusVisibleRef:t,onFocus:c,onBlur:o,ref:e}}const C=s.div`
	margin: ${r.spacing("5px",0)};
	position: relative;
	padding: 3px 0;
	z-index: 1;
`,D=s.input.attrs({type:"checkbox"})`
	position: absolute;
	top: 0;
	left: 0;
	opacity: 0;
	width: 100%;
	height: 100%;
	cursor: inherit;
	z-index: 1;
`,A=s.div`
	width: 36px;
	height: 14px;
	border-radius: ${r.rounded.full};
	transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1);

	${({$checked:e,$disabled:t})=>e?`
		background-color: ${t?r.color.gold[100]:r.color.gold[200]};
		border: 1px solid ${t?"transparent":r.color.gold[300]};
		box-shadow: ${t?"0 0 6px 0 rgba(244, 178, 35, 0.3) inset":"0 0 6px 0 rgba(244, 178, 35, 0.6) inset"};
	`:`
		background-color: ${t?r.color.gray[100]:r.color.gray[400]};
		border: 1px solid transparent;
		box-shadow: ${t?"0 0 2px 0 rgba(0, 0, 0, 0.05) inset":"0 0 2px 0 rgba(0, 0, 0, 0.25) inset"};
	`}
`,E=s.div`
	position: absolute;
	top: 0;
	left: 0;
	transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1);
	border-radius: ${r.rounded.full};
`,P=s(E)`
	width: 20px;
	height: 20px;

	${({$checked:e,$disabled:t})=>e?`
		transform: translateX(16px);
		border: 1px solid ${t?"transparent":r.color.gold[600]};
		${t?`
			background-color: ${r.color.gold[200]};
			box-shadow:
				0 0 2px 0 rgba(0, 0, 0, 0.05),
				0 1px 2px 0 rgba(177, 125, 10, 0.2);
		`:`
			background-image: linear-gradient(to bottom, #FDBA26, #FDAE02);
			box-shadow:
				0 0 2px 0 rgba(0, 0, 0, 0.10),
				0 1px 2px 0 rgba(177, 125, 10, 0.35);
		`}
	`:`
		transform: translateX(0);
		background-color: ${r.color.white};
		border: 1px solid ${t?r.color.gray[200]:r.color.gray[400]};
		box-shadow: ${t?"0 1px 2px 0 rgba(0, 0, 0, 0.05)":"0 1px 2px 0 rgba(0, 0, 0, 0.15)"};
	`}
`,M=s(E)`
	width: 32px;
	height: 32px;
	border: 2px solid transparent;
	z-index: -1;

	${({$isFocusVisible:e})=>e&&`
		border-color: ${r.color.gray[700]};
	`}

	${({$isOver:e})=>e&&`
		background-color: ${r.color.translucent.grey[100]};
	`}

	${({$checked:e})=>e?`
		transform: translate(10px, -6px);
	`:`
		transform: translate(-6px, -6px);
	`}
`;function X({disabled:e,checked:t,onChange:o,onBlur:c,describedById:n,ariaLabel:u,id:m}){const{ref:d,onFocus:p,onBlur:b,isFocusVisibleRef:f}=z(),[g,a]=i.useState(!1),[k,$]=i.useState(!1),F={onFocus:h=>{p(h),a(f.current)},onBlur:h=>{b(h),c&&b(h),a(f.current)},onMouseEnter:()=>$(!0),onMouseLeave:()=>$(!1)};return l.createElement(C,null,l.createElement(D,{onChange:o,ref:d,disabled:e,checked:!!t,id:m,role:"switch","aria-label":u,"aria-describedby":n,...F}),l.createElement(A,{$checked:t,$disabled:e}),l.createElement(P,{$checked:t,$disabled:e}),l.createElement(M,{$checked:t,$isFocusVisible:g,$isOver:k}))}const H=({checked:e,id:t,label:o,labelPlacement:c="end",required:n=!1,disabled:u=!1,applyLabelAsAriaLabel:m=!0,onChange:d,onBlur:p,describedById:b})=>{const f=i.useId(),g=t??f;return i.createElement(T,{id:g,label:o,labelPlacement:c,required:n,disabled:u,gap:[3],"data-testid":S.TOGGLE,control:i.createElement(X,{id:g,disabled:u,checked:e,ariaLabel:m&&o||void 0,onChange:a=>d&&d(a.target.checked),onBlur:a=>p&&p(a.target.checked),describedById:b})})};export{H as T};
