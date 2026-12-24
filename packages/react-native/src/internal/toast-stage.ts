import { createContext, use, useId, useLayoutEffect, type ReactNode } from 'react';

/** Kendi penceresinde duran açık bir katman. */
export interface StageLayer {
  id: string;
  /** İçinden açıldığı katman. */
  parent: string | null;
  closing: boolean;
}

/**
 * Haberin çizileceği yer. Telefonda her katman ayrı bir penceredir ve kökün tamamını örter: kökte çizilen haber perdenin
 * altında kalırdı. Bu yüzden haberi en üstteki açık katman kendi penceresinde çizer, kök o sırada çizmez.
 * `ToastProvider` yazar, katmanlar okur; katmanlar Toast'u tanımaz.
 */
export interface ToastStage {
  /** Haberi çizen katman. Açık katman yoksa `null`: kök çizer. */
  place: string | null;
  region: ReactNode;
  setLayer: (layer: StageLayer) => void;
  dropLayer: (id: string) => void;
}

export const ToastStageContext = createContext<ToastStage | null>(null);
/** İçinde durulan katman. */
export const LayerContext = createContext<string | null>(null);

/** Katmanı yerine yazar. İçindeki katman kendinden önce geldiyse onun altına girer: React önce içtekinin etkisini koşar. */
export function putLayer(layers: readonly StageLayer[], layer: StageLayer): readonly StageLayer[] {
  if (layers.some(({ id }) => id === layer.id)) return layers.map((known) => (known.id === layer.id ? layer : known));
  const child = layers.findIndex(({ parent }) => parent === layer.id);
  return child < 0 ? [...layers, layer] : [...layers.slice(0, child), layer, ...layers.slice(child)];
}

/**
 * Haberin yeri: en üstteki açık katman. Görünmüş haber kapanan katmandan hemen çıkmaz, pencereyle birlikte köke iner:
 * erken inse perdenin altında bir an kararırdı. Kapanırken gelen yeni haber ise doğrudan kalacağı yere gelir.
 */
export function pickStage(layers: readonly StageLayer[], place: string | null, seen: boolean): string | null {
  const here = layers.findIndex(({ id }) => id === place);
  const open = layers.reduce((last, { closing }, index) => (closing ? last : index), -1);
  return layers[seen && here > open ? here : open]?.id ?? null;
}

/** Katmanın penceresi bunu bir kez çağırır ve dönen haberi içeriğinin üstüne koyar. */
export function useToastStage(closing: boolean): { id: string; region: ReactNode } {
  const id = useId();
  const parent = use(LayerContext);
  const stage = use(ToastStageContext);
  const setLayer = stage?.setLayer;
  const dropLayer = stage?.dropLayer;
  useLayoutEffect(() => setLayer?.({ id, parent, closing }), [setLayer, id, parent, closing]);
  useLayoutEffect(() => () => dropLayer?.(id), [dropLayer, id]);
  return { id, region: stage?.place === id ? stage.region : null };
}
