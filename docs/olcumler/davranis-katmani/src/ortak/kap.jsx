// Katmanın çizileceği kap. Verilmezse gövdeye çizilir. 0004: iki kütüphane iç içe kalırsa katman, açıldığı pencerenin kabına çizilir.
import { createContext, useContext } from "react";
export const KapBaglami = createContext(null);
export const useKap = () => useContext(KapBaglami) ?? undefined;
