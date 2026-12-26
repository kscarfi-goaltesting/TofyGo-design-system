// Üreten: veri-atolye.mts, kaynağı `packages/tokens/dist/meta.json` ve `apps/docs/src/doc/links.ts`. Elle değiştirilmez.
/** Renk → token → onu okuyan bileşenlerden biri ve kaç bileşenin okuduğu. */
export const zincir = [
  {
    "token": "fill.primary.default",
    "acik": "#8350da",
    "koyu": "#b596e9",
    "bilesen": "Button",
    "sayi": 38
  },
  {
    "token": "fill.correct.subtle",
    "acik": "#c8f0d0",
    "koyu": "#c8f0d0",
    "bilesen": "Badge",
    "sayi": 14
  },
  {
    "token": "fill.not-yet.subtle",
    "acik": "#ffecb3",
    "koyu": "#ffecb3",
    "bilesen": "Badge",
    "sayi": 12
  }
] as const;
/** Bileşen → kurulduğu parçalar ve onu kullananlar (en çok ikişer), kullanan bileşen sayısı. */
export const harita: Record<string, { parca: string[]; kullanan: string[]; sayi: number }> = {"Button":{"parca":["Icon","Spinner"],"kullanan":["FeedbackBar","Toast"],"sayi":14},"Icon":{"parca":[],"kullanan":["Button","FeedbackBar"],"sayi":41},"Spinner":{"parca":[],"kullanan":["Button","IconButton"],"sayi":9},"Heading":{"parca":[],"kullanan":["Celebration","Calendar"],"sayi":11},"FeedbackBar":{"parca":["Button","Icon"],"kullanan":[],"sayi":0},"Toast":{"parca":["Button"],"kullanan":[],"sayi":0},"Celebration":{"parca":["Button","Icon"],"kullanan":[],"sayi":0},"IconButton":{"parca":["Button","Spinner"],"kullanan":["Calendar","Table"],"sayi":13},"Calendar":{"parca":["Icon","Heading"],"kullanan":["DatePicker"],"sayi":1},"Table":{"parca":["Icon","IconButton"],"kullanan":[],"sayi":0},"DatePicker":{"parca":["Calendar"],"kullanan":[],"sayi":0}};
