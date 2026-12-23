import { Dialog } from "./Dialog.jsx";
// Radix ile aynı işlev: kenara yapışık Dialog. Kaydırarak kapanan hâli SheetKaydirmali.jsx dosyasında ayrıca ölçülür.
export const Sheet = (p) => <Dialog {...p} className="cekmece" />;
