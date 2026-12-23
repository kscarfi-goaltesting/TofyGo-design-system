import { Dialog } from "./Dialog.jsx";
// Radix'te ayrı bir parça yok: aynı Dialog, kenara yapışık. Kaydırarak kapatma yok.
export const Sheet = (p) => <Dialog {...p} className="cekmece" />;
