import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{r as s}from"./index-wekxHvEx.js";import{D as C}from"./Dialog-CHPLWNg0.js";import{B as D}from"./Button-CVcwTHzo.js";const f={title:"Components/Dialog"},n=({dialogContent:a,dialogTitle:p,primaryBtnLabel:u,secondaryBtnLabel:m,linkDescription:i})=>{const[b,t]=s.useState(!1),o=s.useId(),g=()=>{t(!0)},r=()=>{t(!1)},y=[{label:m,onClick:r,intent:"secondary",variant:"contained"},{label:u,onClick:()=>{alert("The primary button was clicked"),t(!1)},intent:"primary",variant:"contained"}];return e.jsxs(e.Fragment,{children:[e.jsx(D,{intent:"primary",variant:"contained",onClick:g,label:"Open Dialog",muiAttrs:{disableRipple:!0}}),e.jsx(C,{dialogTitle:p,open:b,buttons:y,onClose:r,"aria-describedby":i?o:void 0,children:i?e.jsx("p",{id:o,children:a}):a})]})};n.args={dialogContent:`Assumenda maiores aut laudantium earum nesciunt. Nihil et deserunt in
sed numquam. Sed ut ex ex et eius sunt nisi eum adipisci. Animi quaerat
expedita. Aut quis quas minus sed asperiores dolores asperiores
excepturi. Non corporis qui doloremque ea voluptas voluptatem repellat.
Address Information`,dialogTitle:"Dialog title",primaryBtnLabel:"Apply",secondaryBtnLabel:"Cancel",linkDescription:!1};n.argTypes={dialogContent:{name:"Dialog Content"},dialogTitle:{name:"Dialog Title"},primaryBtnLabel:{name:"Primary Button Label"},secondaryBtnLabel:{name:"Secondary Button Label"},linkDescription:{name:"Link Description (aria-describedby)"}};var l,d,c;n.parameters={...n.parameters,docs:{...(l=n.parameters)==null?void 0:l.docs,source:{originalSource:`({
  dialogContent,
  dialogTitle,
  primaryBtnLabel,
  secondaryBtnLabel,
  linkDescription
}: typeof Playground.args): ReactElement => {
  const [open, setOpen] = useState(false);
  const dialogDescriptionId = useId();
  const handleClickOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  const primaryAction = () => {
    alert("The primary button was clicked");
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
            <Dialog dialogTitle={dialogTitle} open={open} buttons={buttons} onClose={handleClose} aria-describedby={linkDescription ? dialogDescriptionId : undefined}>
                {linkDescription ? <p id={dialogDescriptionId}>{dialogContent}</p> : dialogContent}
            </Dialog>
        </>;
}`,...(c=(d=n.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};const k=["Playground"],L=Object.freeze(Object.defineProperty({__proto__:null,Playground:n,__namedExportsOrder:k,default:f},Symbol.toStringTag,{value:"Module"}));export{n as P,L as s};
