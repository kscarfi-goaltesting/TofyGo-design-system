import { Tooltip as T, TooltipTrigger } from "react-aria-components/Tooltip";
export function Tooltip({ label, children }) {
  return <TooltipTrigger delay={300}>{children}<T className="ipucu" offset={6}>{label}</T></TooltipTrigger>;
}
