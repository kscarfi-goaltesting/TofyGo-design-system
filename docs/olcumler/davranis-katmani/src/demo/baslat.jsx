import { createRoot, hydrateRoot } from "react-dom/client";
import { agac } from "./agac.jsx";
export function baslat(K) {
  const p = new URLSearchParams(location.search);
  const H = document.documentElement;
  H.lang = p.get("dil") ?? "tr";
  if (p.has("sure")) H.style.setProperty("--sure", `${p.get("sure")}ms`); else H.dataset.hareketsiz = "";
  if (p.has("yazi")) H.style.fontSize = `${p.get("yazi")}%`;
  globalThis.__olaylar = [];
  const kok = document.getElementById("kok");
  if (kok.childElementCount) hydrateRoot(kok, agac(K, p), { onRecoverableError: (e) => console.error("hydration", e.message) });
  else createRoot(kok).render(agac(K, p));
}
