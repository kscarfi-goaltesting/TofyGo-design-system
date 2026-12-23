import { Button } from "./Button.jsx";
export const IconButton = ({ label, icon, ...rest }) => <Button aria-label={label} {...rest}><span aria-hidden="true">{icon}</span></Button>;
