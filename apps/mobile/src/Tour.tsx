import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { Keyboard, PixelRatio, type ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { planTour, type Hello, type Order, type Ready, type Stop } from '../tour/protocol.ts';
import { Catch, describe } from './Catch.tsx';
import { Stage } from './Stage.tsx';
import { loadStories, Shown } from './stories.tsx';

/** Hikâye yerleştikten sonra görseller açılsın ve giriş hareketi bitsin diye beklenen süre. */
const settle = 600;
/** Açılır açılmaz kendiliğinden oynayan sahneler bitince görüntülenir. En uzunu şehir kutlamasıdır: 2800 ms. */
const scenes = ['celebration', 'day-done', 'passport-page--new-stamp'];
const played = 3200;
/** Kaydırılan sayfa bu kadar sonra durulmuştur. */
const scrolled = 200;
/** Telefon yoğunken sayfa saniyelerce sonra yerleşebilir; en çok bu kadar beklenir. */
const late = 20_000;
/** Bilgisayar yokken her hikâye bu kadar ekranda kalır. */
const linger = 1200;

const wait = (time: number) => new Promise((done) => setTimeout(done, time));
const frame = () => new Promise(requestAnimationFrame);

type Guide = (say: Hello | Ready) => Promise<Order>;

/** Görüntüyü alan bilgisayar sıradakini söyler. */
const remote =
  (port: string): Guide =>
  async (say) =>
    (await fetch(`http://localhost:${port}/`, { method: 'POST', body: JSON.stringify(say) })).json() as Promise<Order>;

/** Bilgisayar yoksa tur kendi kendine yürür. */
function alone(stops: readonly Stop[]): Guide {
  let at = 0;
  return async () => {
    if (at > 0) await wait(linger);
    const go = stops[at++];
    return go ? { go } : { done: true };
  };
}

/** Çizim dışında, örneğin zamanlayıcıda çıkan hata da o anki hikâyeye yazılır; uygulama kapanmaz. */
const caught: string[] = [];
const note = (message: string) => void caught.push(message);

interface TourQuery {
  part?: string;
  filter?: string;
  port?: string;
}

function planned(query: TourQuery) {
  ErrorUtils.setGlobalHandler((error) => note(describe(error)));
  const broken: Hello['broken'] = [];
  const stories = loadStories((file, error) => broken.push({ file, error: [...caught.splice(0), describe(error)].join('\n') }));
  const stops = planTour([...stories.keys()], query);
  return { stories, broken, stops, guide: query.port ? remote(query.port) : alone(stops) };
}

/**
 * Hikâyeleri sırayla tam ekran çizer. Her biri oturunca günlüğe `TOFY_READY <kimlik> <tema>` yazar ve sıradakini ister.
 * `part=2/3` listeyi böler, `filter=dialog--,--default` seçer, `port` görüntüyü alan bilgisayarın kapısıdır.
 */
export function Tour({ query }: { query: TourQuery }) {
  const [tour] = useState(() => planned(query));
  const [stop, setStop] = useState<Stop | null>(null);
  const { top, bottom } = useSafeAreaInsets();
  const page = useRef<ScrollViewInstance>(null);
  const place = useRef({ height: 0, screen: 0, offset: 0 });

  const report = (now: Stop): Ready => {
    const errors = caught.splice(0);
    for (const error of errors) console.log(`TOFY_ERROR ${now.id} ${now.theme} ${error}`);
    console.log(`TOFY_READY ${now.id} ${now.theme}`);
    return { ...now, ...place.current, errors, density: PixelRatio.get(), top, bottom };
  };

  /** Bilgisayarın dediğini yapar: sayfayı kaydırır ya da sıradaki hikâyeye geçer. */
  const follow = useEffectEvent(async (first: Order) => {
    let order = first;
    while (stop && 'scroll' in order) {
      page.current?.scrollTo({ y: order.scroll, animated: false });
      await wait(scrolled);
      order = await tour.guide(report(stop));
    }
    if (!('go' in order)) return console.log('TOFY_DONE');
    Keyboard.dismiss();
    place.current = { height: 0, screen: 0, offset: 0 };
    setStop(order.go);
  });
  const ready = useEffectEvent((now: Stop) => tour.guide(report(now)).then((order) => follow(order)));

  useEffect(() => void tour.guide({ stops: tour.stops, broken: tour.broken }).then((order) => follow(order)), [tour]);
  useEffect(() => {
    if (!stop) return;
    let left = false;
    const placed = async () => {
      for (const until = Date.now() + late; !left && !caught.length && !place.current.height && Date.now() < until; ) await frame();
    };
    void frame()
      .then(frame)
      .then(placed)
      .then(() => wait(scenes.some((name) => stop.id.startsWith(name)) ? played : settle))
      .then(() => (left ? undefined : ready(stop)));
    return () => {
      left = true;
    };
  }, [stop]);

  const story = stop && tour.stories.get(stop.id);
  if (!story) return null;
  return (
    <Catch key={`${stop.id} ${stop.theme}`} onError={note}>
      <Stage
        ref={page}
        id={stop.id}
        theme={stop.theme}
        parameters={story.parameters}
        onLayout={({ nativeEvent }) => void (place.current.screen = nativeEvent.layout.height)}
        onContentSizeChange={(_, height) => void (place.current.height = height)}
        onScroll={({ nativeEvent }) => void (place.current.offset = nativeEvent.contentOffset.y)}
      >
        <Shown story={story} />
      </Stage>
    </Catch>
  );
}
