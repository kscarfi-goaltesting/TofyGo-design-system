import { useState } from "react";
// Kontrollü ya da kontrolsüz değer. Kütüphanesiz yazılan her bileşen buna muhtaç.
export function useDeger(value, defaultValue, onValueChange) {
  const [ic, setIc] = useState(defaultValue);
  const deger = value === undefined ? ic : value;
  const ayarla = (yeni) => {
    if (value === undefined) setIc(yeni);
    onValueChange?.(yeni);
  };
  return [deger, ayarla];
}
