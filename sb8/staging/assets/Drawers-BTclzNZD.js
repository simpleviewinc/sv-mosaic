import{r as l,R as u}from"./index-wekxHvEx.js";import{c as k,p as h}from"./styled-components.browser.esm-DDzsJbQW.js";import{t as p}from"./testIds-B6Pox1zA.js";import{o as A}from"./index-OddEJCBq.js";import{B as D}from"./Popover-C7i3nYv0.js";import{D as E}from"./scrollbarStyles-Bv9JpEGT.js";function R(t,e){if(t.length===0)return[];const o=t[t.length-1];return t.map((n,s)=>{const r=s===t.length-1,i=s===t.length-2;return r&&n===!1&&e?"closing":r&&n===!0&&e?"opening":r&&n===!0?"open":i&&o===!0&&e?"stacking":i&&o===!1&&e?"unstacking":"stacked"})}const m=250,C=h`
	from {
	  	right: -75vw;
	}
	to {
	  	right: 0vw;
	}
  `,P=h`
	from {
	  	right: 0vw;
	}

	to {
	  	right: -75vw;
	}
  `,$=h`
	from {
	  	right: 0vw;
	}

	to {
	  	right: 25vw;
	}
  `,N=h`
	from {
	  	right: 25vw;
	}

	to {
	  	right: 0vw;
	}
  `,x=k.div`
	width: 75%;
	transform: none !important;
	transition: initial !important;
	right: -75vw;

	&.opening {
		animation: ${m}ms ease-out 0s 1 ${C};
		right: 0;
	}

	&.open {
	  	right: 0;
	}

	&.stacking {
		animation: ${m}ms ease-out 0s 1 ${$};
		right: 25vw;
	}

	&.stacked {
		right: 25vw;
	}

	&.unstacking {
		animation: ${m}ms ease-out 0s 1 ${N};
		right: 0vw;
	}

	&.closing {
		animation: ${m}ms ease-out 0s 1 ${P};
		right: -75vw;
	}
`,S={backdrop:{"data-testid":p.DRAWER_BACKDROP}};function B({open:t,className:e,showContent:o,topmost:n,onEntered:s,onExited:r,onClose:i,children:g}){const a=A(t&&n);return u.createElement(E,{open:t,anchor:"right",SlideProps:{appear:!0,onEntered:s,onExited:r},transitionDuration:m,PaperProps:{className:e,component:x,ref:a},onClose:i,slotProps:S,"data-testid":p.DRAWER},o?g:null)}function F(t){const[e,o]=l.useState([]),[n,s]=l.useState(!1);l.useEffect(()=>{t.drawers.length===0&&e.length===0||(t.drawers.length>e.length?(o(a=>[...a,!0]),s(!0)):t.drawers.length<e.length&&e[e.length-1]===!0&&(o(a=>[...a.slice(0,-1),!1]),s(!0)))},[t.drawers,e]);const r=l.useCallback(()=>{s(!1)},[]),i=l.useCallback(()=>{o(a=>[...a.slice(0,-1)]),s(!1)},[]),g=l.useMemo(()=>R(e,n),[e,n]);return u.createElement(u.Fragment,null,e.map((a,c)=>{const d=g[c],w=t.drawers[c]&&!["closing","opening"].includes(d);return u.createElement(B,{key:c,open:a,className:d,showContent:!!w,topmost:c===e.length-1,onEntered:r,onExited:i,onClose:c===e.length-1?(I,v)=>{var f;v==="escapeKeyDown"&&((f=t.onClose)===null||f===void 0||f.call(t))}:void 0},w?t.children(t.drawers[c]):null)}),u.createElement(D,{invisible:!0,open:n,sx:{zIndex:1300}}))}export{F as D};
