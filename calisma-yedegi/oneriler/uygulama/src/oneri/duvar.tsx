import stil from './duvar.css?inline';
import kesim from './duvar/kesim.css?inline';
import { Duvar } from './duvar/Duvar.tsx';
import { Kitap } from './duvar/Kitap.tsx';

/** İki hâlin de kapağı aynıdır; ekran farkın başladığı yerden açılır. */
const sayfa = { yol: 'bilesenler/', bas: '.govde > p' };

export const Once = () => <Kitap {...sayfa} ad="Bütün bileşenler, bugün" />;
export const Sonra = () => (
  <Kitap {...sayfa} ad="Bütün bileşenler, öneri" stil={kesim + stil}>
    {(kitap) => <Duvar sayfa={kitap} />}
  </Kitap>
);
