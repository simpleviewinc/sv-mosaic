import{c as e}from"./styled-components.browser.esm-DDzsJbQW.js";import{t as r}from"./sizes-BeWafy6f.js";import"./index-wekxHvEx.js";import{P as s}from"./useTooltip-CO_soAtI.js";import{P as a,a as n}from"./Popover-C7i3nYv0.js";const x=e.div`
	height: 100vh;

	&.mapCoordinates,
	&.address {
		width: min(1060px, 100vw);
	}

	&.advancedSelection {
		width: 100%;
		min-width: min(600px, 100vw);
	}
`,d=e.div`
	all: unset;
	box-sizing: border-box;
	display: flex;

	${({$align:o})=>o&&`
		align-items: ${o};
	`}

	${({$justify:o})=>o&&`
		justify-content: ${o};
	`}

	${({$wrap:o})=>o&&`
		flex-wrap: ${o};
	`}

	${({$gap:o})=>o&&`
		gap: ${r.spacing(...o)};
	`}
`,b=e(d)`
	flex-direction: column;
`,u=e(s).attrs({popperOptions:{modifiers:[{name:"offset",options:{offset:[0,parseInt(r.spacing(2),10)]}}]}})`
	z-index: 1300;

	${({$width:o,anchorEl:t})=>typeof o=="number"?`
		width: ${o}px;
	`:typeof o=="string"?`
		width: ${o};
	`:t&&"clientWidth"in t?`
		width: ${t.clientWidth}px;
	`:""}
`,f=e.ul`
	padding: ${r.spacing(2)};
	margin: 0;

	> .Mos-listboxOption {
		border-radius: ${r.rounded.md};
		cursor: pointer;
		font-size: ${r.fontSize.text.lg};
		line-height: ${r.line.tight};
		padding: ${r.spacing(2,3)};
		align-items: baseline;
		display: flex;
		gap: ${r.spacing(3)};

		&.Mui-focused {
			background-color: ${r.color.gray[100]};
		}

		&.Mui-focusVisible {
			background-color: ${r.color.gray[200]};
		}

		&[aria-selected="true"] {
			background-color: ${r.color.teal[50]};

			&.Mui-focused {
				background-color: ${r.color.teal[100]};
			}
		}

		+ li {
			margin-top: 1px;
		}
	}
`,$=e.li.attrs(o=>({...o,className:`${o.className||""} Mos-listboxOption`}))``,h=e(a)(({$hideShadow:o,$hideBorder:t})=>{const i=[!t&&"var(--mos-border-light)",!o&&"0 34px 60px 0 rgba(0, 0, 0, 0.15)",!o&&"var(--mos-shadow-xl)"].filter(Boolean).join(",");return`
		border-radius: ${r.rounded.md};
		box-shadow: ${i||"0 0"};
	`}),P=e(n)`
	border-radius: ${r.rounded.md};
	box-shadow:
		var(--mos-border-light),
		0 34px 60px 0 rgba(0, 0, 0, 0.15),
		var(--mos-shadow-xl);
`;export{b as C,x as F,d as R,u as S,h as a,f as b,$ as c,P as d};
