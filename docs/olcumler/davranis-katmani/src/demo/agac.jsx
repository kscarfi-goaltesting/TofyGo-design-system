// Sayfanın ağacı. İstemci, sunucu çıktısı ve hydration aynı ağacı kullanır.
import { StrictMode } from "react";
import { Ornek } from "./demolar.jsx";
export function agac(K, p) {
  const dil = p.get("dil") ?? "tr";
  const ic = (
    <K.Saglayici dil={dil}>
      {p.has("sabit") && <header className={K.sabitSinifi ?? "sabit"}><span>Örnek üst şerit</span><span id="sabit-sag">Sağ</span></header>}
      <main style={p.has("uzun") ? { minHeight: 3000, paddingTop: 320 } : undefined}>
        <h1>Ölçüm</h1>
        <h2>{p.get("ornek")}</h2>
        <div id="ornek"><Ornek ad={p.get("ornek")} K={K} dil={dil} /></div>
        <button type="button" id="arka" className="dugme" onClick={() => globalThis.__olaylar.push({ ad: "arka" })}>{dil === "tr" ? "Arka plandaki düğme" : "Background button"}</button>
      </main>
    </K.Saglayici>
  );
  return <StrictMode>{ic}</StrictMode>;
}
