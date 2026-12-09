import{r as e}from"./index-wekxHvEx.js";import{t}from"./sizes-BeWafy6f.js";import{c as o}from"./styled-components.browser.esm-DDzsJbQW.js";import{T as c}from"./TitleWrapper-D3WSxBwS.js";import{B as d}from"./ButtonRow-CNQd9YzD.js";const l=o.div`
	display: flex;
	border-bottom: 1px solid ${t.color.gray[300]};
	flex-direction: row;
	flex-wrap: wrap;
	justify-content: space-between;
	align-items: center;
	row-gap: ${t.spacing(2)};
	padding: ${t.spacing(5,6)};
`,m=o.div`
	display: flex;
	align-items: center;
	max-width: 60%;

	& > div {
		width: 100%;
	}
`,p=({title:a,buttons:r,onBack:i,backLabel:n,ref:s})=>e.createElement(l,{ref:s,"data-testid":"page-header-test-id"},e.createElement(m,null,a&&e.createElement(c,{title:a,onBack:i,backLabel:n})),r&&e.createElement(d,{buttons:r})),b=e.memo(p);export{b as P};
