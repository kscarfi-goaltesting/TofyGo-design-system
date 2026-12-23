import { Focusable } from "react-aria-components/Focusable";
import { Tooltip as T, TooltipTrigger } from "react-aria-components/Tooltip";
import { useDokununcaAc } from "../ortak/dokunma.js";
export function Tooltip({ label, children }) {
  const [acik, setAcik, tetik] = useDokununcaAc();
  return (
    <span style={{ display: "contents" }} {...tetik}>
      <TooltipTrigger delay={300} isOpen={acik} onOpenChange={setAcik}><Focusable>{children}</Focusable><T className="ipucu" offset={6}>{label}</T></TooltipTrigger>
    </span>
  );
}
