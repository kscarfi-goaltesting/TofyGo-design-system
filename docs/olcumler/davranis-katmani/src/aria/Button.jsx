import { Button as B } from "react-aria-components/Button";
export const Button = ({ disabled, className = "dugme", ...rest }) => <B className={className} isDisabled={disabled} {...rest} />;
