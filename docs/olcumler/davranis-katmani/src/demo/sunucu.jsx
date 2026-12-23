import { renderToString } from "react-dom/server";
import { agac } from "./agac.jsx";
export const ciz = (K) => (sorgu) => renderToString(agac(K, new URLSearchParams(sorgu)));
export { adlar } from "./demolar.jsx";
