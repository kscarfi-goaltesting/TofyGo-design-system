---
description: "Ebeveynin haftalık raporu. Haftanın cümlesiyle başlar, evde yapılacak tek işle biter: arasını okumayan da haftayı bilir. Yüzde, sıralama ve kıyas yoktur."
icon: house
tone: notice
keywords:
  - "Ebeveyn raporu"
  - "örnek ekran"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Ebeveyn raporu

[Bu ekranı Storybook'ta](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/ekranlar-ebeveyn-raporu--belge) telefon, tablet ve masaüstü boyunda deneyin.

## Canlı ekran

### İlk hâli

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-ebeveyn-raporu--default&viewMode=story&example=1&device=phone" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-ebeveyn-raporu--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

### Uzun cümle

Sınırı aşan cümle kesilmez ve küçülmez: alt satıra iner, kartlar aşağı kayar.

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-ebeveyn-raporu--long-sentence&viewMode=story&example=1&device=phone" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-ebeveyn-raporu--long-sentence&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

### Sessiz hafta

Görevsiz hafta: sıfır yazılmaz, suçlayan söz de yoktur.

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-ebeveyn-raporu--quiet-week&viewMode=story&example=1&device=phone" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-ebeveyn-raporu--quiet-week&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

### Aşağı çekince yenilenir

Telefon uygulamasında rapor aşağı çekilince ya da butonuyla yenilenir.

{% tabs %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-ebeveyn-raporu--refreshed&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir. Ekrandaki veri örnektir.

## Bu ekranın kuralları

- Yüzde, sıralama ve kıyas yoktur.
- Rapor yapılacak tek işle biter.
- Tofy bu ekranda durmaz.

## Kullandığı bileşenler

Ekran 14 hazır bileşenden kurulur. Kendi rengi ve ölçüsü yoktur.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>ActivityRow</strong></td><td>Yapılmış tek bir işin satırı: ne, ne zaman ve sonucu kelimeyle.</td><td><a href="../bilesenler/activity-row.md">../bilesenler/activity-row.md</a></td><td></td></tr><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="../bilesenler/card.md">../bilesenler/card.md</a></td><td></td></tr><tr><td><strong>Chip</strong></td><td>Bir iki kelimelik, tam yuvarlak seçenek: süzgeç, konu seçimi ya da kaldırılabilen etiket.</td><td><a href="../bilesenler/chip.md">../bilesenler/chip.md</a></td><td></td></tr><tr><td><strong>Grid</strong></td><td>Eşit genişlikte parçaları kaba göre bir ya da birkaç sütuna dizen düzen.</td><td><a href="../bilesenler/grid.md">../bilesenler/grid.md</a></td><td></td></tr><tr><td><strong>Heading</strong></td><td>Ekranın, bölümün ya da kartın adı.</td><td><a href="../bilesenler/heading.md">../bilesenler/heading.md</a></td><td></td></tr><tr><td><strong>Image</strong></td><td>Yerini baştan ayıran, gelmezse yerine ne olduğunu yazan görsel.</td><td><a href="../bilesenler/image.md">../bilesenler/image.md</a></td><td></td></tr><tr><td><strong>PageHeader</strong></td><td>Ekranın adı, geri butonu ve en fazla bir yan iş; çocuğun ana sayfasında yanında Tofy durur.</td><td><a href="../bilesenler/page-header.md">../bilesenler/page-header.md</a></td><td></td></tr><tr><td><strong>ReportBars</strong></td><td>Birkaç sayıyı yan yana koyup en büyüğünü öne çıkaran yatay çubuklar.</td><td><a href="../bilesenler/report-bars.md">../bilesenler/report-bars.md</a></td><td></td></tr><tr><td><strong>SafeAreaScreen</strong></td><td>Ekranın dış kabı: zemin rengi, güvenli alan payı, kenar boşluğu ve altta duran parça.</td><td><a href="../bilesenler/safe-area-screen.md">../bilesenler/safe-area-screen.md</a></td><td></td></tr><tr><td><strong>SegmentedControl</strong></td><td>İki ile beş seçenekten birini seçtiren, bütün seçenekleri yan yana gösteren tek satır.</td><td><a href="../bilesenler/segmented-control.md">../bilesenler/segmented-control.md</a></td><td></td></tr><tr><td><strong>Sheet</strong></td><td>Ekranın altından gelen, parmakla aşağı çekilerek kapanan panel.</td><td><a href="../bilesenler/sheet.md">../bilesenler/sheet.md</a></td><td></td></tr><tr><td><strong>Stack</strong></td><td>Parçaları alt alta ya da yan yana, hep aynı boşluklarla dizer.</td><td><a href="../bilesenler/stack.md">../bilesenler/stack.md</a></td><td></td></tr><tr><td><strong>Surface</strong></td><td>Markanın tek renkli büyük yüzeyi: kapakta köşesinden dev pati izi taşar.</td><td><a href="../bilesenler/surface.md">../bilesenler/surface.md</a></td><td></td></tr><tr><td><strong>Text</strong></td><td>Başlık dışındaki her yazı: soru, metin, etiket, yardımcı cümle ve öğretilen kelime.</td><td><a href="../bilesenler/text.md">../bilesenler/text.md</a></td><td></td></tr></tbody></table>

## Kod

Kopyalayın, verileri kendi verinizle değiştirin.

{% tabs %}

{% tab title="React" %}

{% code title="FamilyReport.tsx" %}
```tsx
import type { IconData } from '@tofygo/icons';
import { Fragment, useState, type ComponentType, type ReactNode } from 'react';
import { ActivityRow, Card, Chip, Grid, Heading, Image, type ImageSource, List, PageHeader, ReportBars, SafeAreaScreen, SegmentedControl, Sheet, Stack, Surface, Text, useAtLeast } from '@tofygo/react';

export interface FamilyWeek {
  id: string;
  label: string;
  /** Haftanın cümlenin içindeki adı: "14 tasks this week". */
  when: string;
  /**
   * Haftanın cümlesi: bu hafta ne yapabiliyor? En çok 60 karakter, telefonda iki üç satırdır.
   * Uzunu kesilmez ve küçülmez: alt satıra iner, kartlar aşağı kayar.
   */
  summary: string;
  /** Raporun sonundaki tek iş: evde, uygulamasız yapılır. */
  atHome: string;
  /** O işin iki çizimi: ebeveyn ne arayacağını okumadan görür. */
  pictures: ImageSource[];
  skills: { id: string; label: string; value: number }[];
  /** `result` satırın sonunda kısa durur. Söyleyecek daha çok şey varsa `detail` açılan panelde yazar. */
  tasks: { id: string; title: string; time: string; result: string; detail?: string; icon: IconData; words: string[] }[];
}

export interface FamilyReportProps {
  name: string;
  weeks: FamilyWeek[];
  /** Telefon uygulamasında haftayı saran ve kaydıran parça: `PullToRefresh`. */
  body?: ComponentType<{ children: ReactNode }>;
}

/**
 * Ebeveynin haftalık raporu. Haftanın cümlesiyle başlar, evde yapılacak tek işle biter: arasını okumayan da haftayı bilir.
 * Yüzde, sıralama ve kıyas yoktur.
 */
export function FamilyReport({ name, weeks, body: Body = Fragment }: FamilyReportProps) {
  const [weekId, setWeekId] = useState(weeks[0]!.id);
  const [taskId, setTaskId] = useState('');
  const [isOpen, setOpen] = useState(false);
  const tablet = useAtLeast('md');
  const week = weeks.find(({ id }) => id === weekId)!;
  const task = week.tasks.find(({ id }) => id === taskId);
  // Görevsiz haftada sıfırlar sayılmaz, boş kart çizilmez: haftanın cümlesi ve evdeki iş kalır.
  const quiet = week.tasks.length === 0;
  const finished = week.skills.reduce((sum, { value }) => sum + value, 0);

  return (
    <SafeAreaScreen width="wide" scroll={Body === Fragment}>
      <PageHeader title={`${name}’s week`} />
      <Body>
        <SegmentedControl label="Week" hideLabel fullWidth={!tablet} options={weeks.map(({ id, label }) => ({ value: id, label }))} value={weekId} onChange={setWeekId} />
        <Heading level={2} size={tablet ? 'display' : 'title'}>
          {week.summary}
        </Heading>
        <Stack gap="lg">
          {!quiet && (
            <Grid itemWidth="lg" maxColumns={2} gap="lg">
              <Card size="lg">
                <Stack gap="sm">
                  <Heading level={2} size="card">
                    {finished} {finished === 1 ? 'task' : 'tasks'} {week.when}
                  </Heading>
                  <ReportBars marks="emblem" caption="Tasks by skill" items={week.skills} />
                </Stack>
              </Card>
              <Card size="lg">
                <Stack gap="sm">
                  <Heading level={2} size="card">
                    Newest tasks
                  </Heading>
                  <List label="Newest tasks" divided>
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
            </Grid>
          )}
          {/* Rapor tek işle biter. Kartı kelimelerin kendi çizimleri taşır: raporda karakter ve dev iz yoktur (karar 0019, 0020). */}
          <Surface tone="notice" padding="md" rounded>
            <Stack gap="md" horizontalFrom="md">
              <Stack gap="xs" justify="center" grow>
                <Heading level={2} size="title">
                  Try this at home
                </Heading>
                <Text>{week.atHome}</Text>
              </Stack>
              <Stack direction="horizontal" gap="sm">
                {week.pictures.map((picture, index) => (
                  <Image key={index} source={picture} alt="" ratio="1:1" width="sm" fit="contain" corner="none" />
                ))}
              </Stack>
            </Stack>
          </Surface>
        </Stack>
      </Body>
      <Sheet open={isOpen} onOpenChange={setOpen} title={task?.title ?? ''} description={task && `${task.time}. ${task.detail ?? task.result}.`}>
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
import { Fragment, useState, type ComponentType, type ReactNode } from 'react';
import { ActivityRow, Card, Chip, Grid, Heading, Image, type ImageSource, List, PageHeader, ReportBars, SafeAreaScreen, SegmentedControl, Sheet, Stack, Surface, Text, useAtLeast } from '@tofygo/react-native';

export interface FamilyWeek {
  id: string;
  label: string;
  /** Haftanın cümlenin içindeki adı: "14 tasks this week". */
  when: string;
  /**
   * Haftanın cümlesi: bu hafta ne yapabiliyor? En çok 60 karakter, telefonda iki üç satırdır.
   * Uzunu kesilmez ve küçülmez: alt satıra iner, kartlar aşağı kayar.
   */
  summary: string;
  /** Raporun sonundaki tek iş: evde, uygulamasız yapılır. */
  atHome: string;
  /** O işin iki çizimi: ebeveyn ne arayacağını okumadan görür. */
  pictures: ImageSource[];
  skills: { id: string; label: string; value: number }[];
  /** `result` satırın sonunda kısa durur. Söyleyecek daha çok şey varsa `detail` açılan panelde yazar. */
  tasks: { id: string; title: string; time: string; result: string; detail?: string; icon: IconData; words: string[] }[];
}

export interface FamilyReportProps {
  name: string;
  weeks: FamilyWeek[];
  /** Telefon uygulamasında haftayı saran ve kaydıran parça: `PullToRefresh`. */
  body?: ComponentType<{ children: ReactNode }>;
}

/**
 * Ebeveynin haftalık raporu. Haftanın cümlesiyle başlar, evde yapılacak tek işle biter: arasını okumayan da haftayı bilir.
 * Yüzde, sıralama ve kıyas yoktur.
 */
export function FamilyReport({ name, weeks, body: Body = Fragment }: FamilyReportProps) {
  const [weekId, setWeekId] = useState(weeks[0]!.id);
  const [taskId, setTaskId] = useState('');
  const [isOpen, setOpen] = useState(false);
  const tablet = useAtLeast('md');
  const week = weeks.find(({ id }) => id === weekId)!;
  const task = week.tasks.find(({ id }) => id === taskId);
  // Görevsiz haftada sıfırlar sayılmaz, boş kart çizilmez: haftanın cümlesi ve evdeki iş kalır.
  const quiet = week.tasks.length === 0;
  const finished = week.skills.reduce((sum, { value }) => sum + value, 0);

  return (
    <SafeAreaScreen width="wide" scroll={Body === Fragment}>
      <PageHeader title={`${name}’s week`} />
      <Body>
        <SegmentedControl label="Week" hideLabel fullWidth={!tablet} options={weeks.map(({ id, label }) => ({ value: id, label }))} value={weekId} onChange={setWeekId} />
        <Heading level={2} size={tablet ? 'display' : 'title'}>
          {week.summary}
        </Heading>
        <Stack gap="lg">
          {!quiet && (
            <Grid itemWidth="lg" maxColumns={2} gap="lg">
              <Card size="lg">
                <Stack gap="sm">
                  <Heading level={2} size="card">
                    {finished} {finished === 1 ? 'task' : 'tasks'} {week.when}
                  </Heading>
                  <ReportBars marks="emblem" caption="Tasks by skill" items={week.skills} />
                </Stack>
              </Card>
              <Card size="lg">
                <Stack gap="sm">
                  <Heading level={2} size="card">
                    Newest tasks
                  </Heading>
                  <List label="Newest tasks" divided>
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
            </Grid>
          )}
          {/* Rapor tek işle biter. Kartı kelimelerin kendi çizimleri taşır: raporda karakter ve dev iz yoktur (karar 0019, 0020). */}
          <Surface tone="notice" padding="md" rounded>
            <Stack gap="md" horizontalFrom="md">
              <Stack gap="xs" justify="center" grow>
                <Heading level={2} size="title">
                  Try this at home
                </Heading>
                <Text>{week.atHome}</Text>
              </Stack>
              <Stack direction="horizontal" gap="sm">
                {week.pictures.map((picture, index) => (
                  <Image key={index} source={picture} alt="" ratio="1:1" width="sm" fit="contain" corner="none" />
                ))}
              </Stack>
            </Stack>
          </Surface>
        </Stack>
      </Body>
      <Sheet open={isOpen} onOpenChange={setOpen} title={task?.title ?? ''} description={task && `${task.time}. ${task.detail ?? task.result}.`}>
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
