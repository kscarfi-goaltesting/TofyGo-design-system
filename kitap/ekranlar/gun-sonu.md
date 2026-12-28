---
description: "Günün sonu: önce bugünün izi, sonra veda. Kapatmak ödüldür."
icon: moon
tone: finale
keywords:
  - "Gün sonu"
  - "örnek ekran"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Gün sonu

[Bu ekranı Storybook'ta](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/ekranlar-gun-sonu--belge) telefon, tablet ve masaüstü boyunda deneyin.

## Canlı ekran

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-gun-sonu--default&viewMode=story&example=1&device=phone" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-gun-sonu--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir. Ekrandaki veri örnektir.

## Bu ekranın kuralları

- “Bir tane daha” denmez; kapatmak ödüldür.
- Yalnızca bugün bitenler söylenir.
- Tofy ancak veda ederken gelir ve dinlenir.

## Kullandığı bileşenler

Ekran 11 hazır bileşenden kurulur. Kendi rengi ve ölçüsü yoktur.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Button</strong></td><td>Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir.</td><td><a href="../bilesenler/button.md">../bilesenler/button.md</a></td><td></td></tr><tr><td><strong>DayDone</strong></td><td>Günün işi bitince gelen, uygulamayı kapatmayı güzel bir son yapan gece ekranı.</td><td><a href="../bilesenler/day-done.md">../bilesenler/day-done.md</a></td><td></td></tr><tr><td><strong>Heading</strong></td><td>Ekranın, bölümün ya da kartın adı.</td><td><a href="../bilesenler/heading.md">../bilesenler/heading.md</a></td><td></td></tr><tr><td><strong>InkCounter</strong></td><td>Çocuğun görevlerden topladığı mürekkep damlalarını sayar.</td><td><a href="../bilesenler/ink-counter.md">../bilesenler/ink-counter.md</a></td><td></td></tr><tr><td><strong>SafeAreaScreen</strong></td><td>Ekranın dış kabı: zemin rengi, güvenli alan payı, kenar boşluğu ve altta duran parça.</td><td><a href="../bilesenler/safe-area-screen.md">../bilesenler/safe-area-screen.md</a></td><td></td></tr><tr><td><strong>ScreenTransition</strong></td><td>Yeni ekranı pasaport sayfası gibi yana kaydırarak getirir, eskisini gönderir.</td><td><a href="../bilesenler/screen-transition.md">../bilesenler/screen-transition.md</a></td><td></td></tr><tr><td><strong>SkillProgress</strong></td><td>Bir şehrin dört becerisini patinin dört parmağıyla gösterir.</td><td><a href="../bilesenler/skill-progress.md">../bilesenler/skill-progress.md</a></td><td></td></tr><tr><td><strong>Stack</strong></td><td>Parçaları alt alta ya da yan yana, hep aynı boşluklarla dizer.</td><td><a href="../bilesenler/stack.md">../bilesenler/stack.md</a></td><td></td></tr><tr><td><strong>Stamp</strong></td><td>Biten bir şehrin damgası ve henüz basılmamış damganın yeri.</td><td><a href="../bilesenler/stamp.md">../bilesenler/stamp.md</a></td><td></td></tr><tr><td><strong>Text</strong></td><td>Başlık dışındaki her yazı: soru, metin, etiket, yardımcı cümle ve öğretilen kelime.</td><td><a href="../bilesenler/text.md">../bilesenler/text.md</a></td><td></td></tr><tr><td><strong>VisitedDays</strong></td><td>Bu haftanın yedi gününü damgalarla, bugüne kadarki toplam günü yazıyla gösterir.</td><td><a href="../bilesenler/visited-days.md">../bilesenler/visited-days.md</a></td><td></td></tr></tbody></table>

## Kod

Kopyalayın, verileri kendi verinizle değiştirin.

{% tabs %}

{% tab title="React" %}

{% code title="DayEnd.tsx" %}
```tsx
import { useState } from 'react';
import { Button, DayDone, Heading, InkCounter, SafeAreaScreen, ScreenTransition, SkillProgress, Stack, Stamp, Text, useAtLeast, VisitedDays, type CityName, type DayString, type Skill } from '@tofygo/react';

export interface DayEndProps {
  city: { id: CityName; name: string };
  /** Bugün bitenler, tek cümle. Bitmeyen söylenmez. */
  summary: string;
  skills: Partial<Record<Skill, boolean>>;
  /** Bugün şehrin damgası basıldıysa `true`: patinin yerini damga alır. */
  stamped?: boolean;
  /** Toplanan mürekkep. Yalnızca artar. */
  ink: number;
  days: DayString[];
  today: DayString;
  totalDays: number;
  /** Uygulamadan çıkış. Çocuğa "bir tane daha" denmez. */
  onClose: () => void;
}

/** Günün sonu: önce bugünün izi, sonra veda. Kapatmak ödüldür. */
export function DayEnd({ city, summary, skills, stamped = false, ink, days, today, totalDays, onClose }: DayEndProps) {
  const [isLeaving, setLeaving] = useState(false);
  // Telefonda bugünün izi ortada durur. Geniş ekranda söz soldadır, dev izin parmakları şehrin penceresi olur.
  const wide = useAtLeast('lg');

  const words = (
    <Stack gap="xs">
      <Heading level={1} size="display">
        {`Today in ${city.name}`}
      </Heading>
      <Text size="question">{summary}</Text>
    </Stack>
  );
  const mark = stamped ? <Stamp city={city.id} size={wide ? 'lg' : 'xl'} /> : <SkillProgress size={wide ? 'lg' : 'xl'} skills={skills} city={city.name} />;
  const kept = (
    <Stack gap="md">
      <VisitedDays days={days} today={today} total={totalDays} size={wide ? 'lg' : 'md'} />
      <InkCounter value={ink} />
    </Stack>
  );
  const finish = (
    <Button size="xl" fullWidth={!wide} onPress={() => setLeaving(true)}>
      Finish the day
    </Button>
  );

  return (
    <ScreenTransition screenKey={isLeaving ? 'done' : 'day'}>
      {isLeaving ? (
        <DayDone description="Your steps stay on the map." onClose={onClose} />
      ) : (
        <SafeAreaScreen tone="record" emblem={wide ? 'bottom-right' : 'top-right'} city={wide ? city.id : undefined} width={wide ? 'wide' : 'default'} scroll>
          {wide ? (
            <Stack grow justify="center" align="start" gap="lg">
              {words}
              {mark}
              {kept}
              {finish}
            </Stack>
          ) : (
            <Stack grow justify="between" gap="lg">
              {words}
              <Stack align="center">{mark}</Stack>
              {kept}
              {finish}
            </Stack>
          )}
        </SafeAreaScreen>
      )}
    </ScreenTransition>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="DayEnd.tsx" %}
```tsx
import { useState } from 'react';
import { Button, DayDone, Heading, InkCounter, SafeAreaScreen, ScreenTransition, SkillProgress, Stack, Stamp, Text, useAtLeast, VisitedDays, type CityName, type DayString, type Skill } from '@tofygo/react-native';

export interface DayEndProps {
  city: { id: CityName; name: string };
  /** Bugün bitenler, tek cümle. Bitmeyen söylenmez. */
  summary: string;
  skills: Partial<Record<Skill, boolean>>;
  /** Bugün şehrin damgası basıldıysa `true`: patinin yerini damga alır. */
  stamped?: boolean;
  /** Toplanan mürekkep. Yalnızca artar. */
  ink: number;
  days: DayString[];
  today: DayString;
  totalDays: number;
  /** Uygulamadan çıkış. Çocuğa "bir tane daha" denmez. */
  onClose: () => void;
}

/** Günün sonu: önce bugünün izi, sonra veda. Kapatmak ödüldür. */
export function DayEnd({ city, summary, skills, stamped = false, ink, days, today, totalDays, onClose }: DayEndProps) {
  const [isLeaving, setLeaving] = useState(false);
  // Telefonda bugünün izi ortada durur. Geniş ekranda söz soldadır, dev izin parmakları şehrin penceresi olur.
  const wide = useAtLeast('lg');

  const words = (
    <Stack gap="xs">
      <Heading level={1} size="display">
        {`Today in ${city.name}`}
      </Heading>
      <Text size="question">{summary}</Text>
    </Stack>
  );
  const mark = stamped ? <Stamp city={city.id} size={wide ? 'lg' : 'xl'} /> : <SkillProgress size={wide ? 'lg' : 'xl'} skills={skills} city={city.name} />;
  const kept = (
    <Stack gap="md">
      <VisitedDays days={days} today={today} total={totalDays} size={wide ? 'lg' : 'md'} />
      <InkCounter value={ink} />
    </Stack>
  );
  const finish = (
    <Button size="xl" fullWidth={!wide} onPress={() => setLeaving(true)}>
      Finish the day
    </Button>
  );

  return (
    <ScreenTransition screenKey={isLeaving ? 'done' : 'day'}>
      {isLeaving ? (
        <DayDone description="Your steps stay on the map." onClose={onClose} />
      ) : (
        <SafeAreaScreen tone="record" emblem={wide ? 'bottom-right' : 'top-right'} city={wide ? city.id : undefined} width={wide ? 'wide' : 'default'} scroll>
          {wide ? (
            <Stack grow justify="center" align="start" gap="lg">
              {words}
              {mark}
              {kept}
              {finish}
            </Stack>
          ) : (
            <Stack grow justify="between" gap="lg">
              {words}
              <Stack align="center">{mark}</Stack>
              {kept}
              {finish}
            </Stack>
          )}
        </SafeAreaScreen>
      )}
    </ScreenTransition>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}
