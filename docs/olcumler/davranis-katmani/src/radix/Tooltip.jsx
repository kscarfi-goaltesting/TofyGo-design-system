import * as T from "radix-ui/tooltip";
export function Tooltip({ label, children }) {
  return (
    <T.Provider delayDuration={300}>
      <T.Root>
        <T.Trigger asChild>{children}</T.Trigger>
        <T.Portal><T.Content className="ipucu" sideOffset={6} collisionPadding={12}>{label}</T.Content></T.Portal>
      </T.Root>
    </T.Provider>
  );
}
