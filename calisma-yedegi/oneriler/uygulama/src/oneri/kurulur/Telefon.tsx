import { useEffect, useEffectEvent, useState } from 'react';
import { AnswerGroup, AppProvider, FeedbackBar, LessonProgress, QuestionHeader, SafeAreaScreen, useAnswerFlow } from '@ds/react';
import { useSayfaninTemasi } from '../duvar/tema.ts';
import './telefon.css';

const options = [
  { value: 'cat', label: 'A cat' },
  { value: 'dog', label: 'A dog' },
  { value: 'bird', label: 'A bird' },
];

/**
 * Sayfadaki kodun kurduğu ekran, sistemin kendi parçalarıyla. Durağı kitap sayfası söyler:
 * 0 bitmiş hâl, 1 boş ekran, 2 soru ve şıklar, 3 cevap, 4 cevap çubuğu, 5 ekranın tamamı.
 * Yalnızca gösterir: `inert` olduğu için okuyanın odağını almaz.
 */
export function Telefon() {
  const [durak, setDurak] = useState(Number(new URLSearchParams(location.search).get('durak')));
  useEffect(() => {
    const listen = ({ data, origin }: MessageEvent) => origin === location.origin && typeof data?.durak === 'number' && setDurak(data.durak);
    addEventListener('message', listen);
    parent.postMessage({ telefon: 'hazir' }, location.origin);
    return () => removeEventListener('message', listen);
  }, []);
  const at = durak || 5;
  const answered = at >= 3;
  // Geri kaydırınca soru değişmiş sayılır: seçim silinir, akış baştan başlar.
  const flow = useAnswerFlow({ questionId: answered ? 'cevaplandi' : 'bekliyor', answer: 'dog' });
  const choose = useEffectEvent(() => flow.choose('dog'));
  useEffect(() => {
    if (answered) choose();
  }, [answered]);
  return (
    <AppProvider theme={useSayfaninTemasi()} audience="child">
      <div className="on-kurulur__ekran" data-durak={at} inert>
        <SafeAreaScreen scroll footer={<FeedbackBar kind={at >= 4 ? flow.feedback : null} playKey={flow.attempts} hasAudio={false} onAction={() => {}} />}>
          {/* İlerleme geri gitmez. Adımlar ve bitmiş ekran bu yüzden iki ayrı derstir. */}
          <LessonProgress lessonId={at === 5 ? 'bitti' : 'kuruluyor'} value={at === 5 ? 1 : 0} total={2} />
          <QuestionHeader>Which one is a dog?</QuestionHeader>
          <AnswerGroup label="Which one is a dog?" options={options} flow={flow} />
        </SafeAreaScreen>
      </div>
    </AppProvider>
  );
}
