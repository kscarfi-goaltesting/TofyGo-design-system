import { Kitap } from './duvar/Kitap.tsx';
import stil from './cevaplar.css?inline';
import { Cevaplar } from './cevaplar/Cevaplar.tsx';
import { Sahne } from './cevaplar/Sahne.tsx';

const yol = 'bilesenler/grup-acilir-katman/';
const bas = '#hangisini-secmeli';

export const Once = () => <Kitap yol={yol} ad="Açılır katman sayfası, bugün" bas={bas} hiza={bas} />;

/** Cevapların açıldığı ekran da bu adrestendir, `parca` ile. */
export const Sonra = () => {
  if (new URLSearchParams(location.search).has('parca')) return <Sahne />;
  return (
    <Kitap yol={yol} ad="Açılır katman sayfası, öneri" stil={stil} bas={bas} hiza={bas}>
      {(sayfa) => <Cevaplar sayfa={sayfa} />}
    </Kitap>
  );
};
