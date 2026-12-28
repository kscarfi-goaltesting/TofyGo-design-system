import { Kitap } from './duvar/Kitap.tsx';
import stil from './marka.css?inline';
import { Marka } from './marka/Marka.tsx';

const bas = '#once-urune-bakin';

export const Once = () => <Kitap yol="" ad="Kitabın ilk sayfası, bugün" bas={bas} hiza={bas} />;

export const Sonra = () => (
  <Kitap yol="" ad="Kitabın ilk sayfası, öneri" stil={stil} bas={bas} hiza={bas}>
    {(sayfa) => <Marka sayfa={sayfa} />}
  </Kitap>
);
