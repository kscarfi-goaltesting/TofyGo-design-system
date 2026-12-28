import { useOyna } from '../ortak/oyna.ts';
import { bastan, cevapla } from './rontgen/ekran.ts';
import { Rontgen } from './rontgen/Rontgen.tsx';
import { Storybook } from './rontgen/Storybook.tsx';
import stil from './rontgen.css?inline';

const sayfa = 'ekranlar-soru--belge';

/** Bugünkü sayfa. “Oynat” iki yarıda da aynı şıkka basar. */
export const Once = () => (
  <Storybook sayfa={sayfa} ad="Soru ekranının sayfası, bugün">
    {(sahne) => <Bugun key={sayfa} sahne={sahne} />}
  </Storybook>
);

function Bugun({ sahne }: { sahne: HTMLElement }) {
  useOyna(async () => {
    await Promise.all([bastan(sahne), new Promise((bitti) => setTimeout(bitti, 400))]);
    setTimeout(() => cevapla(sahne), 1600);
  });
  return null;
}

export const Sonra = () => (
  <Storybook sayfa={sayfa} ad="Soru ekranının sayfası, öneri" stil={stil}>
    {(sahne) => <Rontgen sahne={sahne} />}
  </Storybook>
);
