import { Kitap } from './duvar/Kitap.tsx';
import kesim from './duvar/kesim.css?inline';
import stil from './kapak.css?inline';
import { Kapak } from './kapak/Kapak.tsx';

const yol = `bilesenler/${new URLSearchParams(location.search).get('b') ?? 'flash-card'}/`;
const hiza = '#ne-zaman-kullanilir';

export const Once = () => <Kitap yol={yol} ad="FlashCard sayfası, bugün" hiza={hiza} />;

/** Menüden açılan her bileşen sayfası kendi kapağını alır: kural yalnız bu sayfada değil, hepsinde görülür. */
export const Sonra = () => (
  <Kitap yol={yol} ad="FlashCard sayfası, öneri" stil={kesim + stil} hiza={hiza} her>
    {(sayfa) => <Kapak sayfa={sayfa} />}
  </Kitap>
);
