import { Arama, Bugun } from './arama/Arama.tsx';
import stil from './arama.css?inline';
import kesim from './duvar/kesim.css?inline';
import { Kitap } from './duvar/Kitap.tsx';

/** Arama her sayfadadır. Renk sayfasında açılır, sonuca basınca gidilen sayfada da çalışır. */
const sayfa = { yol: 'temeller/renk/', her: true };

export const Once = () => (
  <Kitap {...sayfa} ad="Kitapta arama, bugün">
    {(kitap) => kitap.querySelector('.ara') && <Bugun sayfa={kitap} />}
  </Kitap>
);
export const Sonra = () => (
  <Kitap {...sayfa} ad="Kitapta arama, öneri" stil={kesim + stil}>
    {(kitap) => kitap.querySelector('.ara') && <Arama sayfa={kitap} />}
  </Kitap>
);
