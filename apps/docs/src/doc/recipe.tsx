import { Suspense, use, useRef, useState, type ComponentType } from 'react';
import { RetryIcon } from '@ds/icons';
import { Button, SegmentedControl } from '@ds/react';
import { CodeBlock } from './code.tsx';
import { More } from './more.tsx';
import { recipeNames } from './motion-code.ts';
import { speeds, useSlowMotion } from './slow.ts';
import { Live } from './story.tsx';

type Code = { text: string; html: string };
const views = import.meta.glob<ComponentType>('../recipes/*/web.tsx', { import: 'default' });
const sources = import.meta.glob<Code>(['../recipes/*/web.tsx', '../recipes/*/web.css', '../recipes/*/native.tsx'], { import: 'default', query: '?highlight' });

const cache = new Map<string, Promise<{ View: ComponentType; css: Code | undefined; web: Code; native: Code }>>();
const load = (id: string) => {
  const known = cache.get(id);
  if (known) return known;
  const at = (file: string) => sources[`../recipes/${id}/${file}`]?.();
  const next = (async () => {
    const [View, css, web, native] = await Promise.all([views[`../recipes/${id}/web.tsx`]!(), at('web.css'), at('web.tsx')!, at('native.tsx')!]);
    return { View, css, web, native };
  })();
  cache.set(id, next);
  return next;
};

/** Tarifin yalnızca kodu, kapalı gelir: bileşen sayfasında birkaç satıra sığmayan hareketin altında durur. */
export function RecipeCode({ id, web, native }: { id: string; web: boolean; native: boolean }) {
  const code = use(load(id));
  return (
    <>
      {web && (
        <More title={`${recipeNames[id]}, web kodu`}>
          <CodeBlock {...(code.css ?? code.web)} />
        </More>
      )}
      {native && (
        <More title={`${recipeNames[id]}, native kodu`}>
          <CodeBlock {...code.native} />
        </More>
      )}
    </>
  );
}

export interface RecipeProps {
  id: string;
  title: string;
  /** Ne zaman, neden. */
  text: string;
  /** Dokunarak denenen tarifte yeniden oynatma yoktur. */
  replay?: boolean;
}

/** Hareket tarifi: çalışan örnek ve aynı dosyanın kodu. */
export function Recipe(props: RecipeProps) {
  return (
    <Suspense fallback={null}>
      <Loaded {...props} />
    </Suspense>
  );
}

function Loaded({ id, title, text, replay = true }: RecipeProps) {
  const { View, css, web, native } = use(load(id));
  const [turn, setTurn] = useState(0);
  const [speed, setSpeed] = useState('1');
  const [tab, setTab] = useState(css ? 'css' : 'web');
  const stage = useRef<HTMLDivElement>(null);
  useSlowMotion(stage, Number(speed));
  const shown = { css, web, native }[tab as 'css' | 'web' | 'native'] ?? web;
  return (
    <article className="doc-recipe">
      <div className="doc-recipe__side">
        <h3 className="doc-h3">{title}</h3>
        <p>{text}</p>
        <div className="doc-recipe__stage" ref={stage}>
          <Live bare audience="child">
            <View key={turn} />
          </Live>
        </div>
        <div className="doc-switchrow">
          {replay && (
            <Button size="sm" variant="secondary" icon={RetryIcon} onPress={() => setTurn((count) => count + 1)}>
              Yeniden oynat
            </Button>
          )}
          <SegmentedControl label={`${title}, hız`} hideLabel size="sm" value={speed} onChange={setSpeed} options={speeds} />
        </div>
      </div>
      <div className="doc-recipe__code">
        <SegmentedControl
          label={`${title}, kod`}
          hideLabel
          size="sm"
          value={tab}
          onChange={setTab}
          options={[...(css ? [{ value: 'css', label: 'CSS' }] : []), { value: 'web', label: 'React' }, { value: 'native', label: 'React Native' }]}
        />
        <CodeBlock {...shown} />
      </div>
    </article>
  );
}
