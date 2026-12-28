import stil from './dalga.css?inline';
import { Belge } from './dalga/Belge.tsx';
import { Dalgalar } from './dalga/Dalgalar.tsx';

/** İki hâl de listenin başladığı yerden, “Tahta” bölümünden açılır. */
const sayfa = { sayfa: 'temel-ses--belge', bas: '#ses-wood', satir: '.doc-sounds > li' };

export const Once = () => <Belge {...sayfa} ad="Ses ve titreşim sayfası, bugün" />;
export const Sonra = () => (
  <Belge {...sayfa} ad="Ses ve titreşim sayfası, öneri" stil={stil}>
    {(belge) => <Dalgalar sayfa={belge} />}
  </Belge>
);
