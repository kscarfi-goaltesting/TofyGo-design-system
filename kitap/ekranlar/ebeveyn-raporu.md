---
description: "Ebeveynin haftalık raporu. Yüzde, sıralama ve kıyas yoktur; her hafta yapılacak tek işle biter."
icon: house
tone: sun
keywords:
  - "Ebeveyn raporu"
  - "örnek ekran"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Ebeveyn raporu

## Canlı ekran

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-ebeveyn-raporu--default&viewMode=story&example=1" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-ebeveyn-raporu--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir. Ekrandaki veri örnektir.

## Bu ekranın kuralları

- Yüzde, sıralama ve kıyas yoktur.
- Rapor yapılacak tek işle biter.
- Tofy bu ekranda durmaz.

## Kullandığı bileşenler

Ekran 13 hazır bileşenden kurulur. Kendi rengi ve ölçüsü yoktur.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>ActivityRow</strong></td><td>Yapılmış tek bir işin satırı: ne, ne zaman ve sonucu kelimeyle.</td><td><a href="../bilesenler/activity-row.md">../bilesenler/activity-row.md</a></td><td></td></tr><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="../bilesenler/card.md">../bilesenler/card.md</a></td><td></td></tr><tr><td><strong>Chip</strong></td><td>Bir iki kelimelik, tam yuvarlak seçenek: süzgeç, konu seçimi ya da kaldırılabilen etiket.</td><td><a href="../bilesenler/chip.md">../bilesenler/chip.md</a></td><td></td></tr><tr><td><strong>Heading</strong></td><td>Ekranın, bölümün ya da kartın adı.</td><td><a href="../bilesenler/heading.md">../bilesenler/heading.md</a></td><td></td></tr><tr><td><strong>PageHeader</strong></td><td>Ekranın adı, geri butonu ve en fazla bir yan iş.</td><td><a href="../bilesenler/page-header.md">../bilesenler/page-header.md</a></td><td></td></tr><tr><td><strong>ReportBars</strong></td><td>Birkaç sayıyı yan yana koyup en büyüğünü öne çıkaran yatay çubuklar.</td><td><a href="../bilesenler/report-bars.md">../bilesenler/report-bars.md</a></td><td></td></tr><tr><td><strong>ReportCard</strong></td><td>Ebeveyne ya da öğretmene bir konuyu anlatan ve yapılacak tek işle biten rapor kartı.</td><td><a href="../bilesenler/report-card.md">../bilesenler/report-card.md</a></td><td></td></tr><tr><td><strong>SafeAreaScreen</strong></td><td>Ekranın dış kabı: zemin rengi, güvenli alan payı, kenar boşluğu ve altta duran parça.</td><td><a href="../bilesenler/safe-area-screen.md">../bilesenler/safe-area-screen.md</a></td><td></td></tr><tr><td><strong>SegmentedControl</strong></td><td>İki ile beş seçenekten birini seçtiren, bütün seçenekleri yan yana gösteren tek satır.</td><td><a href="../bilesenler/segmented-control.md">../bilesenler/segmented-control.md</a></td><td></td></tr><tr><td><strong>Sheet</strong></td><td>Ekranın altından gelen, parmakla aşağı çekilerek kapanan panel.</td><td><a href="../bilesenler/sheet.md">../bilesenler/sheet.md</a></td><td></td></tr><tr><td><strong>Stack</strong></td><td>Parçaları alt alta ya da yan yana, hep aynı boşluklarla dizer.</td><td><a href="../bilesenler/stack.md">../bilesenler/stack.md</a></td><td></td></tr><tr><td><strong>Surface</strong></td><td>Markanın tek renkli büyük yüzeyi ve köşesinden taşan dev pati izi.</td><td><a href="../bilesenler/surface.md">../bilesenler/surface.md</a></td><td></td></tr><tr><td><strong>Text</strong></td><td>Başlık dışındaki her yazı: soru, metin, etiket, yardımcı cümle ve öğretilen kelime.</td><td><a href="../bilesenler/text.md">../bilesenler/text.md</a></td><td></td></tr></tbody></table>

## Kod

Kopyalayın, verileri kendi verinizle değiştirin.

{% tabs %}

{% tab title="React" %}

{% code title="FamilyReport.tsx" %}
```tsx
import type { IconData } from '@tofygo/icons';
import { useState } from 'react';
import { ActivityRow, Card, Chip, Heading, List, PageHeader, ReportBars, ReportCard, SafeAreaScreen, SegmentedControl, Sheet, Stack, Surface, Text } from '@tofygo/react';

export interface FamilyWeek {
  id: string;
  label: string;
  summary: string;
  /** Raporun sonundaki tek iş. */
  nextStep: string;
  /** Evde, uygulamasız yapılacak küçük iş. */
  atHome: string;
  skills: { id: string; label: string; value: number }[];
  tasks: { id: string; title: string; time: string; result: string; icon: IconData; words: string[] }[];
}

export interface FamilyReportProps {
  name: string;
  weeks: FamilyWeek[];
}

/** Ebeveynin haftalık raporu. Yüzde, sıralama ve kıyas yoktur; her hafta yapılacak tek işle biter. */
export function FamilyReport({ name, weeks }: FamilyReportProps) {
  const [weekId, setWeekId] = useState(weeks[0]!.id);
  const [taskId, setTaskId] = useState('');
  const [isOpen, setOpen] = useState(false);
  const week = weeks.find(({ id }) => id === weekId)!;
  const task = week.tasks.find(({ id }) => id === taskId);

  return (
    <SafeAreaScreen scroll>
      <PageHeader size="lg" title={`${name}'s week`} />
      <SegmentedControl label="Week" hideLabel fullWidth options={weeks.map(({ id, label }) => ({ value: id, label }))} value={weekId} onChange={setWeekId} />
      <ReportCard size="lg" title="Tasks finished" summary={week.summary} nextStep={week.nextStep}>
        <ReportBars caption="Tasks by skill" items={week.skills} />
      </ReportCard>
      <Surface tone="sun" paw="bottom-right" padding="lg" rounded>
        <Stack gap="xs">
          <Heading level={2} size="title">
            Try this at home
          </Heading>
          <Text size="question">{week.atHome}</Text>
        </Stack>
      </Surface>
      <Card>
        <Stack gap="sm">
          <Heading level={2} size="card">
            What {name} did
          </Heading>
          <List label={`What ${name} did`} divided>
            {week.tasks.map(({ id, title, time, result, icon }) => (
              <ActivityRow
                key={id}
                title={title}
                time={time}
                result={result}
                icon={icon}
                onPress={() => {
                  setTaskId(id);
                  setOpen(true);
                }}
              />
            ))}
          </List>
        </Stack>
      </Card>
      <Sheet open={isOpen} onOpenChange={setOpen} title={task?.title ?? ''} description={task && `${task.time}. ${task.result}.`}>
        <Stack gap="sm">
          <Text strong>New words in this task</Text>
          <Stack direction="horizontal" gap="xs" wrap>
            {task?.words.map((word) => (
              <Chip key={word}>{word}</Chip>
            ))}
          </Stack>
        </Stack>
      </Sheet>
    </SafeAreaScreen>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="FamilyReport.tsx" %}
```tsx
import type { IconData } from '@tofygo/icons';
import { useState } from 'react';
import { ActivityRow, Card, Chip, Heading, List, PageHeader, ReportBars, ReportCard, SafeAreaScreen, SegmentedControl, Sheet, Stack, Surface, Text } from '@tofygo/react-native';

export interface FamilyWeek {
  id: string;
  label: string;
  summary: string;
  /** Raporun sonundaki tek iş. */
  nextStep: string;
  /** Evde, uygulamasız yapılacak küçük iş. */
  atHome: string;
  skills: { id: string; label: string; value: number }[];
  tasks: { id: string; title: string; time: string; result: string; icon: IconData; words: string[] }[];
}

export interface FamilyReportProps {
  name: string;
  weeks: FamilyWeek[];
}

/** Ebeveynin haftalık raporu. Yüzde, sıralama ve kıyas yoktur; her hafta yapılacak tek işle biter. */
export function FamilyReport({ name, weeks }: FamilyReportProps) {
  const [weekId, setWeekId] = useState(weeks[0]!.id);
  const [taskId, setTaskId] = useState('');
  const [isOpen, setOpen] = useState(false);
  const week = weeks.find(({ id }) => id === weekId)!;
  const task = week.tasks.find(({ id }) => id === taskId);

  return (
    <SafeAreaScreen scroll>
      <PageHeader size="lg" title={`${name}'s week`} />
      <SegmentedControl label="Week" hideLabel fullWidth options={weeks.map(({ id, label }) => ({ value: id, label }))} value={weekId} onChange={setWeekId} />
      <ReportCard size="lg" title="Tasks finished" summary={week.summary} nextStep={week.nextStep}>
        <ReportBars caption="Tasks by skill" items={week.skills} />
      </ReportCard>
      <Surface tone="sun" paw="bottom-right" padding="lg" rounded>
        <Stack gap="xs">
          <Heading level={2} size="title">
            Try this at home
          </Heading>
          <Text size="question">{week.atHome}</Text>
        </Stack>
      </Surface>
      <Card>
        <Stack gap="sm">
          <Heading level={2} size="card">
            What {name} did
          </Heading>
          <List label={`What ${name} did`} divided>
            {week.tasks.map(({ id, title, time, result, icon }) => (
              <ActivityRow
                key={id}
                title={title}
                time={time}
                result={result}
                icon={icon}
                onPress={() => {
                  setTaskId(id);
                  setOpen(true);
                }}
              />
            ))}
          </List>
        </Stack>
      </Card>
      <Sheet open={isOpen} onOpenChange={setOpen} title={task?.title ?? ''} description={task && `${task.time}. ${task.result}.`}>
        <Stack gap="sm">
          <Text strong>New words in this task</Text>
          <Stack direction="horizontal" gap="xs" wrap>
            {task?.words.map((word) => (
              <Chip key={word}>{word}</Chip>
            ))}
          </Stack>
        </Stack>
      </Sheet>
    </SafeAreaScreen>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}
