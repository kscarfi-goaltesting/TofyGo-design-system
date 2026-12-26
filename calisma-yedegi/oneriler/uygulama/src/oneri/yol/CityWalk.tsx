import { ScreenTransition, Stamp, type CityName, type ScreenTransitionProps } from '@ds/ui';

interface Place {
  id: CityName;
  name: string;
}

export interface CityWalkProps extends Omit<ScreenTransitionProps, 'kind'> {
  /** Çıkılan şehir: damgası basılmıştır. */
  from: Place;
  /** Gidilen şehir: damgasının yeri boştur. */
  to: Place;
}

/**
 * `ScreenTransition kind="city"`, yolun iki ucuyla. Tofy yürürken solda çıkılan şehrin damgası, sağda gidilen şehrin boş yeri durur.
 * İkisi kıpırdamaz. Yürüyüş yoksa (geniş kap, azaltılmış hareket, maskotsuz marka) hiç görünmezler.
 */
export function CityWalk({ from, to, ...props }: CityWalkProps) {
  return (
    <div className="on-yol">
      <ScreenTransition {...props} kind="city" />
      {/* Ekran okuyucuya yeni ekranın başlığı okunur: şehrin adı oradadır. */}
      <div className="on-yol__uclar" aria-hidden="true">
        <span className="on-yol__uc">
          <Stamp city={from.id} size="lg" decorative />
          <span className="on-yol__ad">{from.name}</span>
        </span>
        <span className="on-yol__uc">
          <Stamp city={to.id} state="empty" size="lg" decorative />
          <span className="on-yol__ad">{to.name}</span>
        </span>
      </div>
    </div>
  );
}
