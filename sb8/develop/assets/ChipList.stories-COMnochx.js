import{j as c}from"./jsx-runtime-D_zvdyIk.js";import{r}from"./index-wekxHvEx.js";import{C}from"./ChipList-BFBj6G4n.js";import{m as e}from"./options-DEOzrsxm.js";import"./createSvgIcon-TbZ0fr-h.js";import"./identifier-DEb8G0aq.js";import"./sizes-BeWafy6f.js";import"./generateUtilityClasses-NbEjrlIW.js";import"./ExpandMore-DMteFeWA.js";import"./Chip-COYUys4e.js";import"./Clear-DlU6fmaM.js";import"./styled-components.browser.esm-DDzsJbQW.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-C7cXrk-H.js";import"./mergeSlotProps-DU4484Lo.js";import"./emotion-react.browser.esm-CeqoEiNQ.js";import"./MosaicContext-JkCIvr2z.js";import"./useMosaicTranslation-BO4v4EVh.js";import"./testIds-B6Pox1zA.js";import"./Button-CVcwTHzo.js";import"./useId-69YouNVI.js";import"./CircularProgress-XoRRhNY7.js";import"./index-BMiqk0dF.js";import"./useTooltip-cTPx78SQ.js";import"./index-DzOTb6QP.js";import"./index-gSqf9uqI.js";import"./Popover-7KoQ-oCf.js";import"./useTheme-cEQ9eIsv.js";import"./useMountWarning-xu6cFXpq.js";import"./createChainedFunction-BO_9K8Jh.js";import"./stable-BFc8HSVh.js";const G={title:"Components/ChipList"},t=({optionCount:o,maxInitialChips:m,hasOnDelete:i})=>{const a=r.useMemo(()=>o>=0?e.slice(0,o):e,[o]),l=r.useMemo(()=>{if(i)return u=>alert(`Option delete. New options: ${JSON.stringify(u)}`)},[i]);return c.jsx(C,{options:a,maxInitialChips:m,onDelete:l})};t.args={optionCount:25,maxInitialChips:8,hasOnDelete:!1};t.argTypes={optionCount:{name:"Number of Options",control:{min:0}},maxInitialChips:{name:"Maximum Initial Chips"},hasOnDelete:{name:"Has onDelete Handler"}};var n,p,s;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`({
  optionCount,
  maxInitialChips,
  hasOnDelete
}: typeof Playground.args): ReactElement => {
  const options = useMemo<ChipListProps["options"]>(() => {
    return optionCount >= 0 ? mockOptions.slice(0, optionCount) : mockOptions;
  }, [optionCount]);
  const onDelete = useMemo(() => {
    if (!hasOnDelete) {
      return;
    }
    return (options: ChipListProps["options"]) => alert(\`Option delete. New options: \${JSON.stringify(options)}\`);
  }, [hasOnDelete]);
  return <ChipList options={options} maxInitialChips={maxInitialChips} onDelete={onDelete} />;
}`,...(s=(p=t.parameters)==null?void 0:p.docs)==null?void 0:s.source}}};const K=["Playground"];export{t as Playground,K as __namedExportsOrder,G as default};
