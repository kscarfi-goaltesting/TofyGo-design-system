import { Suspense } from 'react';
import { Recipe } from './recipe.tsx';

/** Başlangıç sayfasındaki ilk ekran: çalışır hâli ve kopyalanacak kodu. */
export const FirstScreen = () => (
  <Suspense fallback={null}>
    <Recipe id="soru" title="Soru ekranı" text="Cevabı, ipucunu ve sonucu kendisi yürütür. Yanlış şıkka da dokunup deneyin." />
  </Suspense>
);
