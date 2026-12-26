import { cihazlar } from './parcalar.ts';

const bekle = (ms: number) => new Promise((bitti) => setTimeout(bitti, ms));
const siklar = (sahne: HTMLElement) => cihazlar(sahne)[0]?.contentDocument?.querySelectorAll<HTMLButtonElement>('.ds-answer-option');

/** Cevap verildiyse ekranı kendi butonuyla baştan açar ve şıklar gelene kadar bekler. */
export async function bastan(sahne: HTMLElement): Promise<void> {
  const cevaplandi = [...(siklar(sahne) ?? [])].some((sik) => sik.dataset.status !== 'idle');
  if (!cevaplandi) return;
  sahne.parentElement!.querySelector<HTMLButtonElement>('.doc-stage__bar > .ds-button')?.click();
  for (let deneme = 0; deneme < 80; deneme++) {
    await bekle(50);
    if (siklar(sahne)?.[0]?.dataset.status === 'idle') return;
  }
}

/** İlk şıkka basar: çubuk gelir. */
export const cevapla = (sahne: HTMLElement): void => siklar(sahne)?.[0]?.click();
