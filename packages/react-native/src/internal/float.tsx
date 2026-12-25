import { createContext, Fragment, use, useId, useLayoutEffect, useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { createStore, PlayerContext, useStore, type Store } from '@ds/core';
import { AppContext, ReducedMotionContext, TokensContext } from '../AppProvider/context.ts';

type Floats = ReadonlyMap<string, ReactNode>;
const FloatContext = createContext<Store<Floats> | null>(null);

/**
 * Yüzen parçaların evi: ekranın üstünde duran, dokunuşu alta geçiren boş örtü. `zIndex` yalnızca kendi kabında geçerlidir:
 * başlık çubuğundaki bir öğenin balonu yerinde çizilse, çubuktan sonra gelen içerik onun üstüne binerdi. Katmanlar gibi ayrı
 * bir pencere açılmaz, çünkü arkadaki ekran kullanılmaya devam eder. Kökte ve her katmanın penceresinde bir ev durur.
 */
export function FloatArea({ children }: { children: ReactNode }) {
  const [floats] = useState(() => createStore<Floats>(new Map()));
  return (
    <FloatContext value={floats}>
      {children}
      <Floating floats={floats} />
    </FloatContext>
  );
}

function Floating({ floats }: { floats: Store<Floats> }) {
  const drawn = useStore(floats);
  if (drawn.size === 0) return null;
  return (
    <View style={styles.area}>
      {[...drawn].map(([id, part]) => (
        <Fragment key={id}>{part}</Fragment>
      ))}
    </View>
  );
}

/** İçindekini en yakın eve çizer; temasını ve oynatıcısını yanında götürür. Ev yoksa parça bulunduğu yerde kalır. */
export function Float({ children }: { children: ReactNode }) {
  const floats = use(FloatContext);
  const id = useId();
  const [app, tokens, still, player] = [use(AppContext), use(TokensContext), use(ReducedMotionContext), use(PlayerContext)];
  useLayoutEffect(() => {
    floats?.set(
      new Map(floats.get()).set(
        id,
        <AppContext value={app}>
          <ReducedMotionContext value={still}>
            <TokensContext value={tokens}>
              <PlayerContext value={player}>{children}</PlayerContext>
            </TokensContext>
          </ReducedMotionContext>
        </AppContext>,
      ),
    );
  });
  useLayoutEffect(
    () => () => {
      const rest = new Map(floats?.get());
      rest.delete(id);
      floats?.set(rest);
    },
    [floats, id],
  );
  return floats ? null : children;
}

const styles = StyleSheet.create({ area: { position: 'absolute', inset: 0, pointerEvents: 'box-none' } });
