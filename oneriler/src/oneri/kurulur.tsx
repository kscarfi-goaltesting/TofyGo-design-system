import { Kitap } from './duvar/Kitap.tsx';
import stil from './kurulur.css?inline';
import { Kurulus } from './kurulur/Kurulus.tsx';
import { Telefon } from './kurulur/Telefon.tsx';

/** İkinci adımdan açılır: telefon soruyu yeni kurmuştur. */
const sayfa = { yol: 'baslangic/ilk-ekran/', bas: '#ekrani-kurun', hiza: '.adimlar' };

export const Once = () => <Kitap {...sayfa} ad="30 dakikada soru ekranı, bugün" />;
/** Sayfadaki telefonun içi de bu adrestendir, `durak` ile. */
export const Sonra = () =>
  new URLSearchParams(location.search).has('durak') ? (
    <Telefon />
  ) : (
    <Kitap {...sayfa} ad="30 dakikada soru ekranı, öneri" stil={stil}>
      {(kitap) => <Kurulus sayfa={kitap} />}
    </Kitap>
  );
