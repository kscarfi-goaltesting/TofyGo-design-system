import type { CSSProperties, ReactNode } from 'react';
import { stampBox, stampOutline } from '@ds/core';
import { AppProvider } from '@ds/ui';
import meta from '@ekranlar/Passport/Passport.stories.tsx';
import { Passport } from '@ekranlar/Passport/Passport.tsx';
import './kagit.css';

/** Öneri yalnızca koyu temadadır: adres ne derse desin iki hâl de koyu çizilir. */
const Gece = ({ children }: { children: ReactNode }) => (
  <AppProvider theme="dark" className="on-kagit__tema">
    {children}
  </AppProvider>
);

export const Once = () => (
  <Gece>
    <Passport {...meta.args} />
  </Gece>
);

/** Damganın dış biçimi markadan gelir: kâğıt onun aynısıdır, biraz büyüğü. */
const outline = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${stampBox} ${stampBox}"><path d="${stampOutline}"/></svg>`)}")`;

/** Kâğıdın kremi açık temanın kayıt zeminidir: değeri orada okunur, geceye taşınır. */
export const Sonra = () => (
  <AppProvider theme="light" className="on-kagit__tema on-kagit__krem">
    <Gece>
      <div className="on-kagit" style={{ '--_bicim': outline } as CSSProperties}>
        <Passport {...meta.args} />
      </div>
    </Gece>
  </AppProvider>
);
