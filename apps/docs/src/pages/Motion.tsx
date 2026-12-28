import { useRef, useState } from 'react';
import { answerTimeline } from '@ds/core';
import { EmblemTrailIcon, PlayIcon } from '@ds/icons';
import { AnswerGroup, Button, FeedbackBar, SegmentedControl, Stack, Text, useAnswerFlow, useReducedMotion } from '@ds/react';
import { useTokenMeta, type TokenMeta } from '../doc/data.ts';
import { List, PageRules, Table } from '../doc/kit.tsx';
import { Hero, Page, Section } from '../doc/layout.tsx';
import { Curve, isMotion, tokenValue } from '../doc/motion.tsx';
import { Recipe } from '../doc/recipe.tsx';
import { useDocGlobals } from '../doc/scope.tsx';
import { Live } from '../doc/story.tsx';
import { plainCode } from '../doc/tables.tsx';

type Bezier = [number, number, number, number];
/** Parça izin boyu kadardır: yalnızca `transform` canlanır. */
const path: Keyframe[] = [{ transform: 'translateX(calc(-100% + 1.4rem))' }, { transform: 'none' }];
const curves = [
  { id: 'lift', name: 'Kalkar', text: 'Ağır başlar. Bir şey yerinden ayrılırken.' },
  { id: 'press', name: 'Basar', text: 'Hızlanarak iner. Parmak, damga, buton.' },
  { id: 'settle', name: 'Oturur', text: 'Az taşar, yerine döner. Yalnızca konum, dönme ve boyutta.' },
  { id: 'flow', name: 'Akar', text: 'Yumuşak gider gelir. Panel, sayfa, çubuk.' },
];

/** Öğeyi token eğrisiyle bir kez oynatır. Süre belgede karşılaştırmak için uzatılır. */
function useRun() {
  const reduced = useReducedMotion();
  const { motion } = useDocGlobals();
  return (element: Element | null, frames: Keyframe[], timing: KeyframeAnimationOptions) => {
    if (reduced || motion === 'reduce') return;
    element?.getAnimations().forEach((animation) => animation.cancel());
    element?.animate(frames, { fill: 'both', ...timing });
  };
}

function Curves() {
  const box = useRef<HTMLUListElement>(null);
  const [speed, setSpeed] = useState('1');
  const run = useRun();
  const play = () => {
    for (const { id } of curves) {
      const easing = tokenValue(`ease.${id}`) as Bezier;
      const dot = box.current?.querySelector(`[data-curve='${id}'] .doc-run__dot`) ?? null;
      run(dot, path, { duration: 900 / Number(speed), easing: `cubic-bezier(${easing.join()})` });
    }
  };
  return (
    <>
      <div className="doc-switchrow">
        <Button size="sm" icon={PlayIcon} onPress={play}>
          Dördünü oynat
        </Button>
        <SegmentedControl
          label="Hız"
          hideLabel
          size="sm"
          value={speed}
          onChange={setSpeed}
          options={[
            { value: '1', label: 'Normal' },
            { value: '0.25', label: '¼' },
          ]}
        />
      </div>
      <ul className="doc-curves" ref={box}>
        {curves.map(({ id, name, text }) => {
          const easing = tokenValue(`ease.${id}`) as Bezier;
          return (
            <li key={id} data-curve={id}>
              <Curve easing={easing} size={120} />
              <div>
                <h3 className="doc-h4">
                  {name} <code className="doc-code">ease.{id}</code>
                </h3>
                <p>{text}</p>
                <div className="doc-run" aria-hidden="true">
                  <span className="doc-run__dot" />
                </div>
                <code className="doc-code">cubic-bezier({easing.join(', ')})</code>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

const budgets = [
  { id: 'press', name: 'Basış' },
  { id: 'screen', name: 'Ekran geçişi' },
  { id: 'icon', name: 'İkonun turu' },
  { id: 'correct', name: 'Doğru cevap' },
  { id: 'not-yet', name: 'Henüz değil' },
  { id: 'task-done', name: 'Görev bitti' },
  { id: 'city-done', name: 'Şehir bitti' },
];
function Budgets({ tokens }: { tokens: TokenMeta[] }) {
  const items = budgets.map((item) => ({ ...item, value: parseInt(String(tokens.find((token) => token.id === `budget.${item.id}`)?.value)) }));
  const longest = Math.max(...items.map((item) => item.value));
  return (
    <ul className="doc-budgets">
      {items.map(({ id, name, value }) => (
        <li key={id}>
          <span>{name}</span>
          <span className="doc-budgets__bar" style={{ inlineSize: `${(value / longest) * 100}%` }} aria-hidden="true" />
          <strong>{value} ms</strong>
        </li>
      ))}
    </ul>
  );
}

const partNames = { color: 'Renk', mark: 'İşaret', bar: 'Çubuk', character: 'Tofy' };
/** Cevap anının zaman çizgisi. Değerler ortak çekirdekten okunur; iki platform da onu uygular. */
function Moment() {
  const [kind, setKind] = useState<'correct' | 'not-yet'>('correct');
  const { steps, total } = answerTimeline(kind);
  return (
    <>
      <SegmentedControl
        label="Sonuç"
        hideLabel
        size="sm"
        value={kind}
        onChange={(value) => setKind(value as 'correct')}
        options={[
          { value: 'correct', label: 'Doğru' },
          { value: 'not-yet', label: 'Henüz değil' },
        ]}
      />
      <ol className="doc-gantt">
        {steps.map((step) => (
          <li key={step.part}>
            <span>{partNames[step.part]}</span>
            <span className="doc-gantt__track">
              <span className="doc-gantt__bar" style={{ insetInlineStart: `${(step.start / 2100) * 100}%`, inlineSize: `${(step.duration / 2100) * 100}%` }} />
            </span>
            <strong>{step.duration} ms</strong>
          </li>
        ))}
      </ol>
      <p>
        Toplam {total} ms sürer, ama çocuk beklemez: buton ilk andan çalışır ve dokunuş hareketi sonuna götürür.
      </p>
    </>
  );
}

const options = [
  { value: 'cat', label: 'A cat' },
  { value: 'dog', label: 'A dog' },
  { value: 'bird', label: 'A bird' },
];
function TryIt() {
  const [turn, setTurn] = useState(0);
  return (
    <Live audience="child" bleed>
      <Question key={turn} onDone={() => setTurn((count) => count + 1)} />
    </Live>
  );
}
function Question({ onDone }: { onDone: () => void }) {
  const flow = useAnswerFlow({ answer: 'dog', hasHint: true });
  return (
    <div className="doc-try">
      <Stack gap="md">
        <Text size="question">Which one is a dog?</Text>
        <AnswerGroup label="Which one is a dog?" options={options} flow={flow} />
      </Stack>
      <FeedbackBar kind={flow.feedback} playKey={flow.attempts} onAction={() => (flow.isFinished ? onDone() : flow.proceed())} />
    </div>
  );
}

/** Her hareket token'ı, dokununca kendi süresi ve eğrisiyle oynar. */
function MotionTile({ token }: { token: TokenMeta }) {
  const dot = useRef<HTMLSpanElement>(null);
  const run = useRun();
  const value = tokenValue(token.id);
  if (!isMotion(value)) return null;
  const play = () => run(dot.current, path, { duration: value.duration, delay: value.delay, easing: `cubic-bezier(${value.easing.join()})` });
  return (
    <li>
      <button type="button" className="doc-motiontile" onClick={play} onPointerEnter={(event) => event.pointerType === 'mouse' && play()}>
        <span className="doc-run" aria-hidden="true">
          <span className="doc-run__dot" ref={dot} />
        </span>
        <span className="doc-motiontile__name">
          <code>{token.id}</code> <span>{String(token.value)}</span>
        </span>
        <span className="doc-motiontile__text">{plainCode(token.description ?? '')}</span>
      </button>
    </li>
  );
}

const words = ['Ağır kalkar,', 'hızlı basar,', 'iz bırakır.'];
export function MotionPage() {
  const tokens = useTokenMeta();
  return (
    <Page
      hero={
        <Hero tone="welcome" group="Temeller" title="Hareket" icon={EmblemTrailIcon}>
          <p className="doc-steps">
            {words.map((word, index) => (
              <span key={word} style={{ '--i': index } as React.CSSProperties}>
                {word}{' '}
              </span>
            ))}
          </p>
        </Hero>
      }
    >
      <Section id="egri" title="Dört eğri" lead="Pati yürürken ne yapıyorsa arayüz de onu yapar.">
        <Curves />
      </Section>

      <Section id="an" title="Cevap anı" lead="Önce renk, sonra işaret ve çubuk, en son Tofy.">
        <Moment />
        <div className="doc-stage">
          <TryIt />
        </div>
      </Section>

      <Section id="butce" title="Süre bütçesi" lead="Her anın bir üst sınırı var. Kutlama büyüdükçe seyrekleşir.">
        <Budgets tokens={tokens} />
      </Section>

      <Section id="tarif" title="Kurallar, koduyla" lead="Kendi ekranınızda hareket yazarken buradan başlayın. Görünen örnek, yanındaki kodun kendisidir.">
        <Recipe id="basis" title="Basış" text="İner ve koyulaşır. Bırakınca döner, koyu ton biraz geç silinir." replay={false} />
        <Recipe id="belirme" title="Yerine kayma" text="Balon, ipucu ve kart 16 px alttan gelir. Yazı beklemeden okunur." />
        <Recipe id="sirayla" title="Sırayla gelme" text="Parmak arası 110 ms, harf arası 40 ms, çubuk arası 60 ms." />
        <Recipe id="uzun-yol" title="Uzun yol" text="64 px'ten uzağa giden harf ya da kart kalkar, ötekilerin üstünden kayar, varınca oturur. Sesi o an duyulur." />
        <Recipe id="isaret" title="İşaretin basması" text="Tik eğik gelir, düz oturur. Yetişkin ekranında eğim yoktur." />
        <Recipe id="kart" title="Kartın dönmesi" text="Kart ortasından döner. Yarıda dokunulursa oradan geri döner." replay={false} />
        <Recipe id="cubuk" title="Çubuğun dolması" text="Genişlik değil konum değişir; ekran yeniden dizilmez, takılmaz." replay={false} />
        <Recipe id="damga" title="Damganın basması" text="Yukarıda bekler, hızlı basar, mürekkep halkası açılır." />
        <Recipe id="panel" title="Alttan gelen panel" text="Açılırken akar, kapanırken daha hızlı gider." replay={false} />
        <Recipe id="azaltilmis" title="Azaltılmış hareket" text="Token okuyan her hareket kendiliğinden azalır. Kendi oynatıcınız varsa sorun." replay={false} />
      </Section>

      <Section id="liste" title="Bütün hareket token'ları" lead="Üzerine gelin ya da dokunun, kendi süresiyle oynasın.">
        <ul className="doc-motiontiles">
          {tokens
            .filter((token) => token.layer === 'semantic' && token.id.startsWith('motion.'))
            .map((token) => (
              <MotionTile key={token.id} token={token} />
            ))}
        </ul>
      </Section>

      <Section id="kurallar" title="Doğru ve yanlış">
        <PageRules
          rules={[
            {
              do: 'Tek şey kıpırdıyor: işaret basıyor.',
              dont: 'Her şey aynı anda kıpırdıyor.',
              why: 'Göz tek hareketi izler. İkincisi anlamı değil yalnızca yükü artırır.',
              good: (
                <Stack gap="sm">
                  <Text>One stamp.</Text>
                  <span className="doc-loop" data-kind="one">
                    <i />
                    <i />
                    <i />
                  </span>
                </Stack>
              ),
              bad: (
                <Stack gap="sm">
                  <Text>Everything at once.</Text>
                  <span className="doc-loop" data-kind="all">
                    <i />
                    <i />
                    <i />
                  </span>
                </Stack>
              ),
            },
          ]}
        />
        <List
          items={[
            'Yalnızca `transform` ve `opacity` canlanır.',
            'Native’de hareket JavaScript iş parçacığında çalışmaz.',
            'Dokunuş hareketi yarıda keser. Çocuk hiçbir hareketi beklemez.',
            'Titreme, kırmızı parlama ve her doğruda konfeti yoktur.',
            'Saniyede üçten fazla parlama olmaz.',
            '`settle` opaklıkta kullanılmaz: saydamlık birin üstüne çıkamaz.',
          ].map((text) => plainCode(text))}
        />
      </Section>

      <Section id="azaltma" title="Hareketi azaltan çocuk">
        <Table
          title="Cihazda hareket azaltma açıksa"
          head={['Ne', 'Ne olur']}
          rows={[
            ['Geçişler', 'Süre 0 olur, son kare 150 ms içinde belirir.'],
            ['Tofy', 'En anlamlı duruşunda durur.'],
            ['Damga ve pati', 'Dolmuş hâli görünür. Kazanım kaybolmaz.'],
            ['Ses ve titreşim', 'Değişmez. Ayrı ayarı vardır.'],
          ]}
        />
      </Section>
    </Page>
  );
}
