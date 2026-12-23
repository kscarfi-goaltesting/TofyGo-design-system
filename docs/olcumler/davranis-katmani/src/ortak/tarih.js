// Sözleşme tarihi "YYYY-MM-DD" metni olarak taşır: iki platformda da aynı, saat dilimi yok.
const iki = (n) => String(n).padStart(2, "0");
export const metne = (d) => `${d.getFullYear()}-${iki(d.getMonth() + 1)}-${iki(d.getDate())}`;
export const tarihe = (s) => {
  const [y, a, g] = s.split("-").map(Number);
  return new Date(y, a - 1, g);
};
export const gunEkle = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const ayEkle = (d, n) => {
  const son = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), son));
};
export const yazilandan = (yazi, yerel) => {
  const p = yazi.trim().split(/[./\-\s]+/).map(Number);
  if (p.length !== 3 || p.some((n) => !Number.isInteger(n))) return null;
  const [g, a] = yerel === "tr-TR" ? [p[0], p[1]] : [p[1], p[0]];
  const d = new Date(p[2], a - 1, g);
  return d.getFullYear() === p[2] && d.getMonth() === a - 1 && d.getDate() === g ? metne(d) : null;
};
export const yaziya = (s, yerel) => {
  const [y, a, g] = s.split("-");
  return yerel === "tr-TR" ? `${g}.${a}.${y}` : `${a}/${g}/${y}`;
};
