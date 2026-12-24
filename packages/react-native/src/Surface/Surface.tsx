import { use, useMemo, useState } from 'react';
import { StyleSheet, View, type LayoutChangeEvent, type ViewStyle } from 'react-native';
import { litTones, solidTones, surfaceThemes, type SurfacePaw, type SurfaceProps as CoreSurfaceProps, type SurfaceTone } from '@tofygo/core';
import { overrideColors, type Tokens } from '@tofygo/tokens/native';
import { resolveTokens, TofyContext, TokensContext, useReducedMotion, useTofy, useTokens } from '../TofyProvider/context.ts';
import { useDevice } from '../TofyProvider/device.ts';
import { ContainerScope, useContainer, useRowItem } from '../internal/container.tsx';
import { InkContext } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PawPrint } from '../internal/paw.tsx';
import { PawWindow } from '../internal/paw-window.tsx';
import { fromTokens } from '../internal/styles.ts';
import { SurfaceContext } from '../internal/surface.ts';

export interface SurfaceProps extends CoreSurfaceProps, NativeProps {}

/** Yoğun zeminde ikinci yazı tonu ve ince kenar okunmaz: ikisi de ana metnin rengine geçer. Logo da tek renk olur. */
const solidTokens = fromTokens((t: Tokens) => {
  const ink = t.text.default;
  return overrideColors(t, { 'text.soft': ink, 'text.link': ink, 'icon.soft': ink, 'icon.primary': ink, 'border.control': ink, 'logo.tofy': ink, 'logo.go': ink });
});

/** Koyu temanın lila butonu mor zemine 2,11 kalır ve kapalı buton gibi durur. Passport yüzeyde ana dolgu zeminin tersidir. */
const passportTokens = fromTokens((t: Tokens) => overrideColors(solidTokens(t), { 'fill.primary.default': t.fill.inverse.default, 'fill.primary.pressed': t.fill.inverse.pressed }));

const toneKey = (tone: SurfaceTone) => (tone === 'street-light' ? 'streetLight' : tone);

export function Surface({ children, tone = 'morning', paw = 'none', city, padding = 'lg', rounded, fill, testID, style, ref }: SurfaceProps) {
  const outer = useTofy();
  const outerTokens = useTokens();
  const device = useDevice();
  const still = useReducedMotion();
  const { reached, onLayout } = useContainer();
  const rowItem = useRowItem();
  const [box, setBox] = useState({ width: 0, height: 0 });
  // Aynı tondaki yüzeyin içinde kart görünmez, yalnızca açıklanamayan bir girinti bırakır: zemin, köşe, iç boşluk ve iz dıştakinindir.
  const plain = use(SurfaceContext) === tone && padding !== 'none';
  const lit = !fill && !plain && litTones.includes(tone);
  const theme = lit ? 'light' : surfaceThemes[tone];
  const inner = useMemo(() => (theme ? { ...outer, theme } : outer), [outer, theme]);
  const solid = solidTones.includes(tone);
  // Yoğun yüzey kendi renklerini baştan kurar: dıştaki yüzeyin mürekkebi ve ana dolgusu içeri taşınmaz.
  const themed = theme || solid ? resolveTokens(inner, device, still) : outerTokens;
  const tokens = tone === 'passport' ? passportTokens(themed) : solid ? solidTokens(themed) : themed;
  const colors = (lit ? tokens : outerTokens).tone[toneKey(tone)];
  const hasPaw = paw !== 'none' && !plain;
  const radius = rounded && !plain ? outerTokens.surface.radius : 0;
  return (
    <View
      ref={ref}
      testID={testID}
      onLayout={(event: LayoutChangeEvent) => {
        onLayout(event);
        const { width, height } = event.nativeEvent.layout;
        if (hasPaw) setBox({ width, height });
      }}
      style={[{ backgroundColor: plain ? 'transparent' : colors.surface, borderRadius: radius }, fill && styles.fill, rowItem, style]}
    >
      {hasPaw && box.width > 0 && (
        <View style={[StyleSheet.absoluteFill, styles.clip, { borderRadius: radius }]} aria-hidden>
          <Print corner={paw} city={city} side={Math.min(box.width, box.height)} tilt={outerTokens.tilt.paw} color={colors.paw} pad={tone === 'morning' ? outerTokens.tone.lilac.paw : colors.paw} least={outerTokens.cityWindow.width.lg} />
        </View>
      )}
      <TofyContext value={inner}>
        <TokensContext value={tokens}>
          <InkContext value={tokens.text.default}>
            <ContainerScope reached={reached}>
              <View style={[{ padding: padding === 'none' || plain ? 0 : outerTokens.surface.padding[padding] }, fill && styles.fill]}>
                <SurfaceContext value={tone}>{children}</SurfaceContext>
              </View>
            </ContainerScope>
          </InkContext>
        </TokensContext>
      </TofyContext>
    </View>
  );
}

/** Dev pati izi: kısa kenarın 1,2 katı. Köşeden taşar; en az iki parmak ve yastığın yarısı görünür. */
function Print({ corner, city, side, tilt, color, pad, least }: { corner: Exclude<SurfacePaw, 'none'>; city: SurfaceProps['city']; side: number; tilt: number; color: string; pad: string; least: number }) {
  const left = corner.endsWith('left');
  const place: ViewStyle = { [left ? 'left' : 'right']: side * -0.34, ...(corner.startsWith('top') ? { top: side * -0.22 } : { bottom: side * -0.28 }) };
  return (
    <View style={[styles.print, place, { transform: [{ rotate: `${left ? tilt : -tilt}deg` }] }]}>
      {/* Parmaklarında şehir olan iz biraz küçüktür, yastığı bir ton koyudur. `least` genişlikten dar patide şehirler seçilmez. */}
      {city ? <PawWindow city={city} width={Math.max(side * 0.96, least)} pad={pad} /> : <PawPrint size={side * 1.2} color={color} />}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flexGrow: 1 },
  clip: { overflow: 'hidden', pointerEvents: 'none' },
  print: { position: 'absolute' },
});
