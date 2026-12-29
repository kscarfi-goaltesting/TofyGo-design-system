import { use, useMemo, useState } from 'react';
import { StyleSheet, View, type LayoutChangeEvent, type ViewStyle } from 'react-native';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { emblemShape } from '@ds/brand';
import { cardTones, denseTones, litTones, solidTones, surfaceThemes, type SurfaceEmblem, type SurfaceProps as CoreSurfaceProps } from '@ds/core';
import { overrideColors, type Tokens } from '@ds/tokens/native';
import { resolveTokens, AppContext, TokensContext, useReducedMotion, useApp, useTokens } from '../AppProvider/context.ts';
import { useDevice } from '../AppProvider/device.ts';
import { ContainerScope, useBasisItem, useContainer } from '../internal/container.tsx';
import { InkContext } from '../internal/ink.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { EmblemPrint } from '../internal/emblem.tsx';
import { EmblemWindow } from '../internal/emblem-window.tsx';
import { fromTokens } from '../internal/styles.ts';
import { SurfaceContext } from '../internal/surface.ts';

export interface SurfaceProps extends CoreSurfaceProps, NativeProps {}

/** Yoğun zeminde ikinci yazı tonu ve ince kenar okunmaz: ikisi de ana metnin rengine geçer. Logo da tek renk olur. */
const solidTokens = fromTokens((t: Tokens) => {
  const ink = t.text.default;
  return overrideColors(t, { 'text.soft': ink, 'text.link': ink, 'icon.soft': ink, 'icon.primary': ink, 'border.control': ink, 'logo.first': ink, 'logo.second': ink });
});

/** Zeminin kendisi koyu ya da canlıysa durum renkleri de okunmaz: hata, doğru ve seçim ana metnin rengindedir. Anlamı ikon ve kelime taşır. */
const denseRoles = ['text.danger', 'icon.danger', 'icon.notYet', 'icon.correct', 'icon.info', 'icon.reward', 'border.danger', 'border.notYet', 'border.correct', 'border.info', 'border.selected', 'border.placeholder'] as const;
const denseTokens = fromTokens((t: Tokens) => overrideColors(solidTokens(t), Object.fromEntries(denseRoles.map((role) => [role, t.text.default]))));

/** Sakin zemin açık temada ikincil butonla aynı renktedir: buton orada zeminden ayrılan dolgusunu alır. */
const calmTokens = fromTokens((t: Tokens) => overrideColors(solidTokens(t), { 'fill.secondary.default': t.fill.secondary.onCalm }));

/** Koyu temanın ana butonu marka zemininde kapalı buton gibi durur. Orada ana dolgu zeminin tersidir. */
const brandTokens = fromTokens((t: Tokens) => overrideColors(denseTokens(t), { 'fill.primary.default': t.fill.inverse.default, 'fill.primary.pressed': t.fill.inverse.pressed }));

/** Koyu temada zemin kartla aynı renktedir: üstündeki kart bir basamak açılır. Açık temada iki yüzey de beyazdır. */
const underCard = fromTokens((t: Tokens) => overrideColors(t, { 'surface.default': t.surface.raised }));

const ownArt = fromTokens(() => new Map<string, Tokens>());

/** Gelmesi beklenen görselin yeri zeminin kendi tonundadır, izle aynı renkte. */
function withArt(tokens: Tokens, fill: string): Tokens {
  const made = ownArt(tokens);
  const known = made.get(fill) ?? { ...tokens, image: { ...tokens.image, fill } };
  made.set(fill, known);
  return known;
}

export function Surface({ children, tone = 'page', emblem = 'none', city, padding = 'lg', rounded, fill, testID, style, ref }: SurfaceProps) {
  const outer = useApp();
  const outerTokens = useTokens();
  const device = useDevice();
  const still = useReducedMotion();
  const { reached, onLayout } = useContainer();
  const place = useBasisItem(outerTokens.size.content.narrow);
  const [box, setBox] = useState({ width: 0, height: 0 });
  // Aynı tondaki yüzeyin içinde kart görünmez, yalnızca açıklanamayan bir girinti bırakır: zemin, köşe, iç boşluk ve iz dıştakinindir.
  const plain = use(SurfaceContext) === tone && padding !== 'none';
  const pad = padding === 'none' || plain ? 0 : outerTokens.surface.padding[padding];
  // Ekranı kaplayan yüzeyde içerik çentiğin ve alt çizginin altına girmez. `SafeAreaScreen` içinde bu payı o verir, buraya sıfır gelir.
  const insets = use(SafeAreaInsetsContext);
  const lit = !fill && !plain && litTones.includes(tone);
  const theme = lit ? 'light' : surfaceThemes[tone];
  const inner = useMemo(() => (theme ? { ...outer, theme } : outer), [outer, theme]);
  const solid = solidTones.includes(tone);
  // Yoğun yüzey kendi renklerini baştan kurar: dıştaki yüzeyin mürekkebi ve ana dolgusu içeri taşınmaz.
  const themed = theme || solid ? resolveTokens(inner, device, still) : outerTokens;
  const inked = tone === 'brand' ? brandTokens(themed) : tone === 'calm' ? calmTokens(themed) : denseTones.includes(tone) ? denseTokens(themed) : solid ? solidTokens(themed) : themed;
  const tokens = cardTones.includes(tone) ? underCard(inked) : inked;
  const colors = (lit ? tokens : outerTokens).tone[tone];
  // Markanın amblemi yoksa köşeye iz basılmaz; şehir penceresi yine açılır.
  const hasEmblem = emblem !== 'none' && !plain && (city !== undefined || emblemShape.own);
  const radius = rounded && !plain ? outerTokens.surface.radius : 0;
  // Dik ekranda pencereler alt yarıda kalır, ortada duran şıkların altına girmez.
  const side = Math.min(box.width, box.height, city && box.height > box.width ? box.height * 0.66 : Infinity);
  return (
    <View
      ref={ref}
      testID={testID}
      onLayout={(event: LayoutChangeEvent) => {
        onLayout(event);
        const { width, height } = event.nativeEvent.layout;
        if (hasEmblem) setBox({ width, height });
      }}
      style={[{ backgroundColor: plain ? 'transparent' : colors.surface, borderRadius: radius }, fill && styles.fill, place, style]}
    >
      {hasEmblem && box.width > 0 && (
        <View style={[StyleSheet.absoluteFill, styles.clip, { borderRadius: radius }]} aria-hidden>
          <Print corner={emblem} city={city} side={side} tilt={outerTokens.tilt.emblem} color={colors.emblem} base={tone === 'page' ? outerTokens.tone.calm.emblem : colors.emblem} least={outerTokens.cityWindow.width.lg} />
        </View>
      )}
      <AppContext value={inner}>
        <TokensContext value={tone === 'page' ? tokens : withArt(tokens, colors.emblem)}>
          <InkContext value={tokens.text.default}>
            <ContainerScope reached={reached}>
              <View style={[{ padding: pad }, fill && [styles.fill, pad > 0 && insets && { paddingTop: Math.max(pad, insets.top), paddingRight: Math.max(pad, insets.right), paddingBottom: Math.max(pad, insets.bottom), paddingLeft: Math.max(pad, insets.left) }]]}>
                <SurfaceContext value={tone}>{children}</SurfaceContext>
              </View>
            </ContainerScope>
          </InkContext>
        </TokensContext>
      </AppContext>
    </View>
  );
}

/** Dev amblem: kısa kenarın 1,2 katı. Köşeden taşar; en az iki parça ve gövdenin yarısı görünür. */
function Print({ corner, city, side, tilt, color, base, least }: { corner: Exclude<SurfaceEmblem, 'none'>; city: SurfaceProps['city']; side: number; tilt: number; color: string; base: string; least: number }) {
  const left = corner.endsWith('left');
  const place: ViewStyle = { [left ? 'left' : 'right']: side * -0.34, ...(corner.startsWith('top') ? { top: side * -0.22 } : { bottom: side * -0.28 }) };
  return (
    <View style={[styles.print, place, { transform: [{ rotate: `${left ? tilt : -tilt}deg` }] }]}>
      {/* Parçalarında şehir olan iz biraz küçüktür, gövdesi bir ton koyudur. `least` genişlikten dar amblemde şehirler seçilmez. */}
      {city ? <EmblemWindow city={city} width={Math.max(side * 0.96, least)} base={base} /> : <EmblemPrint size={side * 1.2} color={color} />}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flexGrow: 1 },
  clip: { overflow: 'hidden', pointerEvents: 'none' },
  print: { position: 'absolute' },
});
