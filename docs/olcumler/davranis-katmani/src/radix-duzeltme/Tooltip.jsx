import * as T from "radix-ui/tooltip";
import { useDokununcaAc } from "../ortak/dokunma.js";
export function Tooltip({ label, children }) {
  const [acik, setAcik, tetik] = useDokununcaAc();
  return (
    <T.Provider delayDuration={300}>
      <T.Root open={acik} onOpenChange={setAcik}>
        <T.Trigger asChild {...tetik}>{children}</T.Trigger>
        <T.Portal><T.Content className="ipucu" sideOffset={6} collisionPadding={12}>{label}</T.Content></T.Portal>
      </T.Root>
    </T.Provider>
  );
}
