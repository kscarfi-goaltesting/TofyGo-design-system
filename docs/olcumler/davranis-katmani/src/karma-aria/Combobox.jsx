import { useState } from "react";
import { Combobox as C } from "../aria/Combobox.jsx";
import { useDurgunArka } from "../ortak/durgunArka.js";
export function Combobox(p) {
  const [acik, setAcik] = useState(false);
  useDurgunArka(acik, "[aria-hidden=true]");
  return <C {...p} onOpenChange={setAcik} />;
}
