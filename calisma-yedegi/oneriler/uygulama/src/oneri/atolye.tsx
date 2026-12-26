import { Kitap } from './duvar/Kitap.tsx';
import stil from './atolye.css?inline';
import { Atolye } from './atolye/Atolye.tsx';
import { Parca } from './atolye/Parca.tsx';

/** Bugün Bölümler'den sonra sayılar gelir. İki hâl de Bölümler'in bittiği yerden açılır. */
export const Once = () => <Kitap yol="" ad="Kitabın ilk sayfası, bugün" bas="#icinde-ne-var" hiza="#icinde-ne-var" />;

/** Kartların içinde çalışan küçük parçalar da bu adrestendir, `parca` ile. */
export const Sonra = () => {
  const parca = new URLSearchParams(location.search).get('parca');
  if (parca) return <Parca ad={parca} />;
  return (
    <Kitap yol="" her ad="Kitabın ilk sayfası, öneri" stil={stil} bas="#kendiniz-deneyin" hiza="#kendiniz-deneyin">
      {(sayfa) => <Atolye sayfa={sayfa} />}
    </Kitap>
  );
};
