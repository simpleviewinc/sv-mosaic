import{j as n}from"./jsx-runtime-D_zvdyIk.js";import{r as i}from"./index-wekxHvEx.js";import{D as k}from"./Dialog-uQl6D4bK.js";import{B as D}from"./Button-CcdViSZ5.js";const h={title:"Components/Dialog"},e=({dialogContent:a,dialogTitle:u,primaryBtnLabel:m,secondaryBtnLabel:y,linkDescription:o})=>{const[g,t]=i.useState(!1),[b,r]=i.useState(!1),s=i.useId(),C=()=>{r(!1),t(!0)},l=()=>{t(!1)},f=[{label:y,onClick:l,intent:"secondary",variant:"contained"},{label:m,onClick:()=>{r(!0),t(!1)},intent:"primary",variant:"contained"}];return n.jsxs(n.Fragment,{children:[n.jsx(D,{intent:"primary",variant:"contained",onClick:C,label:"Open Dialog",muiAttrs:{disableRipple:!0}}),b&&n.jsx("p",{children:"The primary button was clicked."}),n.jsx(k,{dialogTitle:u,open:g,buttons:f,onClose:l,"aria-describedby":o?s:void 0,children:o?n.jsx("p",{id:s,children:a}):a})]})};e.args={dialogContent:`Assumenda maiores aut laudantium earum nesciunt. Nihil et deserunt in
sed numquam. Sed ut ex ex et eius sunt nisi eum adipisci. Animi quaerat
expedita. Aut quis quas minus sed asperiores dolores asperiores
excepturi. Non corporis qui doloremque ea voluptas voluptatem repellat.
Address Information`,dialogTitle:"Dialog title",primaryBtnLabel:"Apply",secondaryBtnLabel:"Cancel",linkDescription:!1};e.argTypes={dialogContent:{name:"Dialog Content"},dialogTitle:{name:"Dialog Title"},primaryBtnLabel:{name:"Primary Button Label"},secondaryBtnLabel:{name:"Secondary Button Label"},linkDescription:{name:"Link Description (aria-describedby)"}};var d,c,p;e.parameters={...e.parameters,docs:{...(d=e.parameters)==null?void 0:d.docs,source:{originalSource:`({
  dialogContent,
  dialogTitle,
  primaryBtnLabel,
  secondaryBtnLabel,
  linkDescription
}: typeof Playground.args): ReactElement => {
  const [open, setOpen] = useState(false);
  const [primaryClicked, setPrimaryClicked] = useState(false);
  const dialogDescriptionId = useId();
  const handleClickOpen = () => {
    setPrimaryClicked(false);
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  // A blocking alert() here steals window focus in Firefox, so focus is not restored to Open Dialog.
  const primaryAction = () => {
    setPrimaryClicked(true);
    setOpen(false);
  };
  const buttons: ButtonProps[] = [{
    label: secondaryBtnLabel,
    onClick: handleClose,
    intent: "secondary",
    variant: "contained"
  }, {
    label: primaryBtnLabel,
    onClick: primaryAction,
    intent: "primary",
    variant: "contained"
  }];
  return <>
            <Button intent="primary" variant="contained" onClick={handleClickOpen} label="Open Dialog" muiAttrs={{
      disableRipple: true
    }} />
            {primaryClicked && <p>The primary button was clicked.</p>}
            <Dialog dialogTitle={dialogTitle} open={open} buttons={buttons} onClose={handleClose} aria-describedby={linkDescription ? dialogDescriptionId : undefined}>
                {linkDescription ? <p id={dialogDescriptionId}>{dialogContent}</p> : dialogContent}
            </Dialog>
        </>;
}`,...(p=(c=e.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};const x=["Playground"],v=Object.freeze(Object.defineProperty({__proto__:null,Playground:e,__namedExportsOrder:x,default:h},Symbol.toStringTag,{value:"Module"}));export{e as P,v as s};
