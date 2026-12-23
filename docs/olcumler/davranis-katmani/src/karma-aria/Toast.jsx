import { createContext, use, useCallback, useState } from "react";
import { Button, Text, UNSTABLE_Toast as T, UNSTABLE_ToastContent as Icerik, UNSTABLE_ToastQueue as Kuyruk, UNSTABLE_ToastRegion as Bolge } from "react-aria-components/Toast";
// Kütüphane yalnızca fare üzerindeyken ve odaktayken bekler; parmak altında da beklesin.
const Baglam = createContext(null);
export const useToast = () => use(Baglam);
export function ToastProvider({ children }) {
  const [kuyruk] = useState(() => new Kuyruk({ maxVisibleToasts: 3 }));
  const show = useCallback(({ duration = 6000, ...t }) => kuyruk.add(t, { timeout: duration === Infinity ? undefined : duration }), [kuyruk]);
  return (
    <Baglam value={show}>
      {children}
      <Bolge queue={kuyruk} className="bildirimler" onPointerDown={() => kuyruk.pauseAll()} onPointerUp={() => kuyruk.resumeAll()} onPointerCancel={() => kuyruk.resumeAll()}>
        {({ toast }) => (
          <T toast={toast} className="bildirim">
            <Icerik>
              <Text slot="title">{toast.content.title}</Text>
              {toast.content.description && <Text slot="description">{toast.content.description}</Text>}
            </Icerik>
            <Button slot="close" className="dugme">×</Button>
          </T>
        )}
      </Bolge>
    </Baglam>
  );
}
