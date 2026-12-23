import { createContext, use, useCallback, useState } from "react";
import * as T from "radix-ui/toast";
import { useDil } from "../ortak/dil.jsx";
const Baglam = createContext(null);
export const useToast = () => use(Baglam);
export function ToastProvider({ children }) {
  const { m } = useDil();
  const [liste, setListe] = useState([]);
  const show = useCallback((t) => setListe((l) => [...l, { duration: 6000, ...t, id: crypto.randomUUID() }]), []);
  return (
    <Baglam value={show}>
      <T.Provider label={m.bildirimler}>
        {children}
        {liste.map((t) => (
          <T.Root key={t.id} className="bildirim" duration={t.duration} onOpenChange={(a) => !a && setListe((l) => l.filter((x) => x.id !== t.id))}>
            <T.Title>{t.title}</T.Title>
            {t.description && <T.Description>{t.description}</T.Description>}
            <T.Close className="dugme" aria-label={m.kapat}>×</T.Close>
          </T.Root>
        ))}
        <T.Viewport className="bildirimler" label={`${m.bildirimler} ({hotkey})`} />
      </T.Provider>
    </Baglam>
  );
}
