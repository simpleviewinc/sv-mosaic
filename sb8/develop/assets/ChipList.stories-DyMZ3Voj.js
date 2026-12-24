import{j as c}from"./jsx-runtime-D_zvdyIk.js";import{r}from"./index-wekxHvEx.js";import{C}from"./ChipList-8FXr6f3e.js";import{m as e}from"./options-DEOzrsxm.js";import"./createSvgIcon-Bylug1cf.js";import"./identifier-DTwONvcJ.js";import"./sizes-BeWafy6f.js";import"./generateUtilityClasses-9qetosTM.js";import"./ExpandMore-BSQZ6yV9.js";import"./Chip-BuInjQ1l.js";import"./Clear-Bz5yCvUh.js";import"./styled-components.browser.esm-DDzsJbQW.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-KF-AXSLV.js";import"./mergeSlotProps-gC-aI9xF.js";import"./emotion-react.browser.esm-CNecH22r.js";import"./MosaicContext-Cf8QHMUu.js";import"./useMosaicTranslation-oL5qyplY.js";import"./testIds-B6Pox1zA.js";import"./Button-CcdViSZ5.js";import"./useId-69YouNVI.js";import"./CircularProgress-Ceo-AcHl.js";import"./index-BMiqk0dF.js";import"./useTooltip-BTvsaUjY.js";import"./index-DzOTb6QP.js";import"./index-gSqf9uqI.js";import"./Popover-Dt_bU2ft.js";import"./useTheme-BL4qfrf4.js";import"./useMountWarning-DGOMEmaY.js";import"./createChainedFunction-BO_9K8Jh.js";import"./stable-BFc8HSVh.js";const G={title:"Components/ChipList"},t=({optionCount:o,maxInitialChips:m,hasOnDelete:i})=>{const a=r.useMemo(()=>o>=0?e.slice(0,o):e,[o]),l=r.useMemo(()=>{if(i)return u=>alert(`Option delete. New options: ${JSON.stringify(u)}`)},[i]);return c.jsx(C,{options:a,maxInitialChips:m,onDelete:l})};t.args={optionCount:25,maxInitialChips:8,hasOnDelete:!1};t.argTypes={optionCount:{name:"Number of Options",control:{min:0}},maxInitialChips:{name:"Maximum Initial Chips"},hasOnDelete:{name:"Has onDelete Handler"}};var n,p,s;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`({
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
