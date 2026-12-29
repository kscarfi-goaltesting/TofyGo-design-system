---
description: "Aile hesabının kurulumu: önce kapı, sonra üç kısa adım. Geri dönülünce yazılanlar yerinde durur."
icon: user-plus
tone: calm
keywords:
  - "Aile hesabı"
  - "örnek ekran"
uretildi: "Bu dosyayı node scripts/kitap.ts yazar. Elle değiştirme."
---

# Aile hesabı

[Bu ekranı Storybook'ta](https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/?path=/docs/ekranlar-aile-hesabi--belge) telefon, tablet ve masaüstü boyunda deneyin.

## Canlı ekran

### İlk hâli

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-aile-hesabi--default&viewMode=story&example=1&device=phone" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-aile-hesabi--default&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

### Son adım

Gizlilik yazısından dönüş: son adım açılır, seçilenler yerindedir.

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-aile-hesabi--last-step&viewMode=story&example=1&device=phone" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-aile-hesabi--last-step&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

### Bağlantı yokken

Bağlantı kopuk: ilk kod gitmez, neden gitmediği yerinde yazar. İkinci deneme gider.

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-aile-hesabi--offline&viewMode=story&example=1&device=phone" %}

{% endtab %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-aile-hesabi--offline&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

### Web sitesinde

Web sitesinde: ilk Tab durağı menüyü atlatır, sayfa Footer ile biter.

{% tabs %}

{% tab title="React" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/storybook/iframe.html?id=ekranlar-aile-hesabi--web-page&viewMode=story&example=1&device=phone" %}

{% endtab %}

{% endtabs %}

### Klavye açıkken

Klavye açılınca yazılan alan onun üstüne kayar, başlık yerinde durur.

{% tabs %}

{% tab title="React Native" %}

{% embed url="https://kscarfi-goaltesting.github.io/TofyGo-design-system/native/iframe.html?id=ekranlar-aile-hesabi--with-keyboard&viewMode=story&example=1" %}

{% endtab %}

{% endtabs %}

React Native sekmesi tarayıcıdaki önizlemedir. Ekrandaki veri örnektir.

## Bu ekranın kuralları

- Kurulum ebeveyn kapısının arkasındadır.
- Çocuğun gerçek adı ve fotoğrafı istenmez.
- Hata yalnızca yazılan alandan çıkınca söylenir.

## Kullandığı bileşenler

Ekran 37 hazır bileşenden kurulur. Kendi rengi ve ölçüsü yoktur.

<table data-view="cards"><thead><tr><th></th><th></th><th data-hidden data-card-target data-type="content-ref"></th><th data-hidden data-card-cover data-type="files"></th></tr></thead><tbody><tr><td><strong>Accordion</strong></td><td>Başlıkları alt alta duran, istenen bölümü yerinde açılan içerik.</td><td><a href="../bilesenler/accordion.md">../bilesenler/accordion.md</a></td><td></td></tr><tr><td><strong>Avatar</strong></td><td>Kişinin damga biçimindeki küçük işareti: baş harfi, şehir damgası ya da eşyası.</td><td><a href="../bilesenler/avatar.md">../bilesenler/avatar.md</a></td><td></td></tr><tr><td><strong>Button</strong></td><td>Dokununca bir iş yapar: sonraki soruya geçer, kaydeder, dinletir.</td><td><a href="../bilesenler/button.md">../bilesenler/button.md</a></td><td></td></tr><tr><td><strong>Card</strong></td><td>İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.</td><td><a href="../bilesenler/card.md">../bilesenler/card.md</a></td><td></td></tr><tr><td><strong>CheckboxGroup</strong></td><td>Aynı soruya birden çok cevap verilebilen kutular.</td><td><a href="../bilesenler/checkbox-group.md">../bilesenler/checkbox-group.md</a></td><td></td></tr><tr><td><strong>ChildRow</strong></td><td>Listede bir çocuğun satırı: adı ve son yaptığı iş.</td><td><a href="../bilesenler/child-row.md">../bilesenler/child-row.md</a></td><td></td></tr><tr><td><strong>Collapsible</strong></td><td>İçeriğin devamını yerinde açan tek buton.</td><td><a href="../bilesenler/collapsible.md">../bilesenler/collapsible.md</a></td><td></td></tr><tr><td><strong>Combobox</strong></td><td>Uzun bir listede yazarak seçim, yalnızca yetişkin ekranında.</td><td><a href="../bilesenler/combobox.md">../bilesenler/combobox.md</a></td><td></td></tr><tr><td><strong>DatePicker</strong></td><td>Formda bir gün: elle yazılır ya da takvimden seçilir.</td><td><a href="../bilesenler/date-picker.md">../bilesenler/date-picker.md</a></td><td></td></tr><tr><td><strong>DescriptionList</strong></td><td>Bir kaydın bilgilerini ad ve değer çiftleri olarak dizer.</td><td><a href="../bilesenler/description-list.md">../bilesenler/description-list.md</a></td><td></td></tr><tr><td><strong>FieldMessage</strong></td><td>Kendi kurduğunuz alanın altında sonucu ikon ve tek cümleyle söyler.</td><td><a href="../bilesenler/field-message.md">../bilesenler/field-message.md</a></td><td></td></tr><tr><td><strong>Fieldset</strong></td><td>İlgili alanları tek başlık altında toplar ve hepsini birlikte kapatabilir.</td><td><a href="../bilesenler/fieldset.md">../bilesenler/fieldset.md</a></td><td></td></tr><tr><td><strong>Footer</strong></td><td>Tanıtım sayfasının ve ayarların sonu: logo, bağlantı öbekleri ve hak satırı.</td><td><a href="../bilesenler/footer.md">../bilesenler/footer.md</a></td><td></td></tr><tr><td><strong>Form</strong></td><td>Birlikte gönderilen alanları denetler, hatayı alanına götürür, kaydın sonucunu söyler.</td><td><a href="../bilesenler/form.md">../bilesenler/form.md</a></td><td></td></tr><tr><td><strong>Grid</strong></td><td>Eşit genişlikte parçaları kaba göre bir ya da birkaç sütuna dizen düzen.</td><td><a href="../bilesenler/grid.md">../bilesenler/grid.md</a></td><td></td></tr><tr><td><strong>Heading</strong></td><td>Ekranın, bölümün ya da kartın adı.</td><td><a href="../bilesenler/heading.md">../bilesenler/heading.md</a></td><td></td></tr><tr><td><strong>HintText</strong></td><td>Kendi kurduğunuz alanın adı altında, doldurmadan önce bilinmesi gerekeni söyler.</td><td><a href="../bilesenler/hint-text.md">../bilesenler/hint-text.md</a></td><td></td></tr><tr><td><strong>Label</strong></td><td>Kendi kurduğunuz alanın adını yazar ve hazır alanların etiketiyle aynı görünür.</td><td><a href="../bilesenler/label.md">../bilesenler/label.md</a></td><td></td></tr><tr><td><strong>LanguageSwitch</strong></td><td>Arayüzün dilini değiştirir; üç dile kadar hepsi görünür, fazlası listededir.</td><td><a href="../bilesenler/language-switch.md">../bilesenler/language-switch.md</a></td><td></td></tr><tr><td><strong>Link</strong></td><td>Başka bir sayfaya ya da belgeye götürür.</td><td><a href="../bilesenler/link.md">../bilesenler/link.md</a></td><td></td></tr><tr><td><strong>ListItem</strong></td><td>Alt alta duran satırlardan biri: adı var, dokununca tek bir iş yapar.</td><td><a href="../bilesenler/list-item.md">../bilesenler/list-item.md</a></td><td></td></tr><tr><td><strong>NumberInput</strong></td><td>Bir sayıyı yazarak ya da iki butonla değiştirten alan.</td><td><a href="../bilesenler/number-input.md">../bilesenler/number-input.md</a></td><td></td></tr><tr><td><strong>PageHeader</strong></td><td>Ekranın adı, geri butonu ve en fazla bir yan iş; çocuğun ana sayfasında yanında Tofy durur.</td><td><a href="../bilesenler/page-header.md">../bilesenler/page-header.md</a></td><td></td></tr><tr><td><strong>ParentGate</strong></td><td>Yetişkine ait bir yere girmeden önce kısa bir çarpma sorusu soran pencere.</td><td><a href="../bilesenler/parent-gate.md">../bilesenler/parent-gate.md</a></td><td></td></tr><tr><td><strong>PasswordField</strong></td><td>Şifreyi gizli yazdırır, istenince gösterir.</td><td><a href="../bilesenler/password-field.md">../bilesenler/password-field.md</a></td><td></td></tr><tr><td><strong>PinInput</strong></td><td>Kısa bir kodu karakter karakter gösteren tek alan.</td><td><a href="../bilesenler/pin-input.md">../bilesenler/pin-input.md</a></td><td></td></tr><tr><td><strong>RadioGroup</strong></td><td>Birkaç seçenekten yalnızca birini seçtirir.</td><td><a href="../bilesenler/radio-group.md">../bilesenler/radio-group.md</a></td><td></td></tr><tr><td><strong>RangeSlider</strong></td><td>Bir aralığın iki ucunu aynı şeritte seçtiren yetişkin alanı.</td><td><a href="../bilesenler/range-slider.md">../bilesenler/range-slider.md</a></td><td></td></tr><tr><td><strong>SafeAreaScreen</strong></td><td>Ekranın dış kabı: zemin rengi, güvenli alan payı, kenar boşluğu ve altta duran parça.</td><td><a href="../bilesenler/safe-area-screen.md">../bilesenler/safe-area-screen.md</a></td><td></td></tr><tr><td><strong>ScreenTransition</strong></td><td>Yeni ekranı pasaport sayfası gibi yana kaydırarak getirir, eskisini gönderir.</td><td><a href="../bilesenler/screen-transition.md">../bilesenler/screen-transition.md</a></td><td></td></tr><tr><td><strong>Slider</strong></td><td>Bir aralıktan yaklaşık bir değeri kaydırarak seçtiren şerit.</td><td><a href="../bilesenler/slider.md">../bilesenler/slider.md</a></td><td></td></tr><tr><td><strong>Stack</strong></td><td>Parçaları alt alta ya da yan yana, hep aynı boşluklarla dizer.</td><td><a href="../bilesenler/stack.md">../bilesenler/stack.md</a></td><td></td></tr><tr><td><strong>Stepper</strong></td><td>Kısa bir kurulumun adımlarını, bulunulan yeri ve kalanını gösteren sıra.</td><td><a href="../bilesenler/stepper.md">../bilesenler/stepper.md</a></td><td></td></tr><tr><td><strong>Text</strong></td><td>Başlık dışındaki her yazı: soru, metin, etiket, yardımcı cümle ve öğretilen kelime.</td><td><a href="../bilesenler/text.md">../bilesenler/text.md</a></td><td></td></tr><tr><td><strong>TextField</strong></td><td>Kısa bir yazının girildiği alan: etiketi, yardımı ve sonucu hep birlikte durur.</td><td><a href="../bilesenler/text-field.md">../bilesenler/text-field.md</a></td><td></td></tr><tr><td><strong>ThemeSwitch</strong></td><td>Açık, koyu ya da cihazın ayarı; yetişkinin ayarlar ekranında durur.</td><td><a href="../bilesenler/theme-switch.md">../bilesenler/theme-switch.md</a></td><td></td></tr><tr><td><strong>VisuallyHidden</strong></td><td>Ekranda görünmeyen, yalnızca ekran okuyucunun okuduğu yazı.</td><td><a href="../bilesenler/visually-hidden.md">../bilesenler/visually-hidden.md</a></td><td></td></tr></tbody></table>

## Kod

Kopyalayın, verileri kendi verinizle değiştirin.

{% tabs %}

{% tab title="React" %}

{% code title="FamilyAccount.tsx" %}
```tsx
import { Fragment, createContext, use, useCallback, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { CalendarIcon, CatIcon, FishIcon, LeafIcon, MailIcon, PaletteIcon, RocketIcon } from '@tofygo/icons';
import { Accordion, AppProvider, Avatar, Button, Card, CheckboxGroup, ChildRow, Collapsible, Combobox, DatePicker, DescriptionList, FieldMessage, Fieldset, Footer, Form, Grid, Heading, HintText, Label, LanguageSwitch, Link, List, ListItem, NumberInput, PageHeader, ParentGate, PasswordField, PinInput, RadioGroup, RangeSlider, SafeAreaScreen, ScreenTransition, Slider, Stack, Stepper, Text, TextField, ThemeSwitch, VisuallyHidden, enMessages, formatDay, trMessages, useAtLeast, useFormError, useStepper, type ButtonProps, type DayString, type Locale, type ThemeChoice } from '@tofygo/react';

export interface AccountDraft {
  email: string;
  password: string;
  /** Kodu doğrulanan adres. E-posta değişirse yeniden kod istenir. */
  confirmed: string;
  nickname: string;
  /** Okuyamayan çocuk kendi haritasını bu resimden tanır. */
  picture: string | null;
  level: string;
  days: string[];
  minutes: number;
  firstDay: DayString | null;
  /** Akşamdan sabaha. 24'ü geçen saat ertesi sabahtır: 31, 07:00 demektir. */
  quiet: [number, number];
  timeZone: string | null;
  /** Raporların saklandığı ay sayısı. */
  keep: number;
  theme: ThemeChoice;
}

export interface FamilyAccountProps {
  /** Cihazın bildikleri. Ebeveyne sorulmaz, alanlar bunlarla dolu gelir. */
  device: { language: Locale; today: DayString; timeZone: string };
  timeZones: { value: string; label: string }[];
  /** Yarıda kalan kurulum: gizlilik yazısından dönen ebeveyn kaldığı adımı bulur. Bellekte tutulur, şifre cihaza yazılmaz. */
  saved?: { step: number; draft: Partial<AccountDraft> };
  onSendCode: (email: string) => Promise<void>;
  /** Kod tutuyorsa `true`. */
  onCheckCode: (code: string) => Promise<boolean>;
  onCreate: (draft: AccountDraft) => Promise<void>;
  onOpen: (page: string) => void;
  onBack: () => void;
  onDone: () => void;
  /** Adımın kabı. Native'de `KeyboardAwareForm` verilir: kaydırmayı o yapar, klavye yazılan alanı örtmez. */
  body?: ComponentType<{ children: ReactNode }>;
  /** Web sitesinin çatısı: menü ve `main`. Verilirse adımlar sitenin bağlantılarıyla biter; uygulamada onlar ayarların sonundadır. */
  site?: ComponentType<{ language: Locale; children: ReactNode }>;
}

/** Her sahnenin bildiği: dil, yerleşim ve adımın kabı. `roomy`: tablet ve bilgisayar. `low`: yan tutulan telefon, enine yer vardır, boyuna yoktur. */
const SetupContext = createContext<Pick<FamilyAccountProps, 'body' | 'onOpen'> & { language: Locale; wide: boolean; roomy: boolean; low: boolean }>({ language: 'en', wide: false, roomy: false, low: false, onOpen: () => {} });

/** Ekranın iki dildeki sözü yan yana durur. Uygulamada bunun yerini çeviri dosyası alır. */
function useWords() {
  const { language } = use(SetupContext);
  return (en: string, tr: string) => (language === 'tr' ? tr : en);
}

/** Kapının saydığı üç iş, adım çubuğunda da aynı adla durur. */
function useSteps() {
  const say = useWords();
  return [
    { id: '1', icon: MailIcon, label: say('Your sign-in', 'Giriş bilgileriniz'), text: say('An email and a password.', 'Bir e-posta ve bir şifre.') },
    { id: '2', icon: CalendarIcon, label: say('Your child’s week', 'Çocuğunuzun haftası'), text: say('A nickname, days and minutes.', 'Bir takma ad, günler ve süre.') },
    { id: '3', icon: PaletteIcon, label: say('Look and privacy', 'Görünüm ve gizlilik'), text: say('Colors, language and reports.', 'Renk, dil ve raporlar.') },
  ];
}

/** Aile hesabının kurulumu: önce kapı, sonra üç kısa adım. Geri dönülünce yazılanlar yerinde durur. */
export function FamilyAccount({ device, timeZones, saved, onSendCode, onCheckCode, onCreate, onBack, onDone, ...page }: FamilyAccountProps) {
  const [draft, setDraft] = useState<AccountDraft>({ email: '', password: '', confirmed: '', nickname: '', picture: null, level: 'words', days: ['weekdays'], minutes: 10, firstDay: device.today, quiet: [20, 31], timeZone: device.timeZone, keep: 12, theme: 'auto', ...saved?.draft });
  const [language, setLanguage] = useState(device.language);
  const [asks, setAsks] = useState(false);
  const [direction, setDirection] = useState<'forward' | 'back'>('forward');
  // Kapı 0, adımlar 1, 2 ve 3; sonrası hazır hesap.
  const { step, next, previous, isDone } = useStepper({ count: 4, defaultStep: saved?.step ?? 0 });
  const wide = useAtLeast('lg');
  const [broad, tall] = [useAtLeast('md'), useAtLeast('md', 'height')];
  const go = (way: 'forward' | 'back') => () => {
    setDirection(way);
    if (way === 'forward') next();
    else previous();
  };
  const set = <Key extends keyof AccountDraft>(key: Key) => (value: AccountDraft[Key]) => setDraft((before) => ({ ...before, [key]: value }));
  const part = { draft, set, onBack: go('back'), onNext: go('forward') };
  const isSetup = step > 0 && !isDone;
  const { site: Site } = page;
  const scenes = (
    <ScreenTransition screenKey={String(step)} direction={direction}>
      {step === 0 && <Door onBack={onBack} onStart={() => setAsks(true)} />}
      {step === 1 && <SignIn {...part} onSendCode={onSendCode} onCheckCode={onCheckCode} />}
      {step === 2 && <Week {...part} today={device.today} timeZones={timeZones} />}
      {step === 3 && <Review {...part} device={device} timeZones={timeZones} onLanguage={setLanguage} onCreate={onCreate} />}
      {isDone && <Ready draft={draft} onDone={onDone} />}
    </ScreenTransition>
  );

  return (
    <AppProvider locale={language} theme={draft.theme === 'auto' ? undefined : draft.theme}>
      <SetupContext value={{ ...page, language, wide, roomy: broad && tall, low: broad && !tall }}>
        {Site ? <Site language={language}>{scenes}</Site> : scenes}
        {/* Kapıya ve sona çocuk da bakar: sitenin bağlantıları yalnızca adımların altında durur. */}
        {Site && isSetup && <SiteFooter />}
        {/* Adım değişince odak başlığa gider, çizimle anlatılan sıra okunmaz. Bölge bu yüzden geçişin dışındadır. */}
        <VisuallyHidden live="polite">{isSetup ? (language === 'tr' ? trMessages : enMessages).Stepper.position(step, 3) : ''}</VisuallyHidden>
        <ParentGate open={asks} onOpenChange={setAsks} description={language === 'tr' ? 'Aile hesabını bir yetişkin kurar.' : 'The family account is for a grown-up.'} onPass={go('forward')} />
      </SetupContext>
    </AppProvider>
  );
}

function SiteFooter() {
  const { onOpen } = use(SetupContext);
  const say = useWords();
  const link = (label: string, page: string) => ({ label, href: `#${page}`, onPress: () => onOpen(page) });
  return <Footer logo groups={[{ title: say('For parents', 'Ebeveynler için'), links: [link(say('Help', 'Yardım'), 'help'), link(say('Privacy notice', 'Gizlilik yazısı'), 'privacy'), link(say('Terms of use', 'Kullanım koşulları'), 'terms')] }]} legal="© 2026" />;
}

interface SceneProps {
  title: string;
  text: string;
  onBack?: () => void;
  children: ReactNode;
}

/**
 * Üç adımın çatısı. Telefonda tek sütun. Geniş ekranda başlık solda durur, form sağa geçer.
 * İki düzen aynı ağaçtır: ekran çevrilince form yeniden kurulmaz, yazılan alan odağını, açık bölüm yerini korur.
 */
function Page({ title, text, step, onBack, children }: SceneProps & { step: number }) {
  const { body: Body = Fragment, wide } = use(SetupContext);
  const say = useWords();
  const steps = useSteps();
  const gap = wide ? 'lg' : 'md';
  const header = <PageHeader title={title} description={text} onBack={onBack} />;
  return (
    <SafeAreaScreen width={wide ? 'wide' : 'default'} scroll={Body === Fragment}>
      {!wide && header}
      <Body>
        <Stack direction={wide ? 'horizontal' : 'vertical'} align="stretch" gap={gap} grow>
          <Stack gap={gap} grow={wide}>
            {wide && header}
            <Stepper label={say('Set up', 'Kurulum')} steps={steps} current={String(step)} />
          </Stack>
          <Stack gap="md" grow>
            {children}
          </Stack>
        </Stack>
      </Body>
    </SafeAreaScreen>
  );
}

/**
 * Kapı ve son: zemin tam renktir. Başlık, içerik ve tek iş bir bloktur, okuma eninde ekranın ortasında durur.
 * Yan tutulan telefonda blok ikiye ayrılır: buton orada da kaydırmadan görünür.
 */
function Cover({ title, text, action, onBack, children }: SceneProps & { action: ButtonProps }) {
  const { body: Body = Fragment, roomy, low } = use(SetupContext);
  return (
    <SafeAreaScreen tone="calm" width={low ? 'wide' : 'default'} scroll={Body === Fragment}>
      <Body>
        <Stack direction={low ? 'horizontal' : 'vertical'} align={low ? 'center' : 'stretch'} justify="center" gap={low ? 'lg' : 'md'} grow>
          <Stack grow={low}>
            <PageHeader title={title} description={text} onBack={onBack} size="lg" />
          </Stack>
          <Stack grow={low}>
            <Card size={low ? 'md' : 'lg'}>
              <Stack gap={low ? 'sm' : 'md'}>
                {children}
                <Button size="xl" fullWidth={!roomy} {...action} />
              </Stack>
            </Card>
          </Stack>
        </Stack>
      </Body>
    </SafeAreaScreen>
  );
}

/** Kapı: ne sorulacağı baştan yazar. Çocuk buradan öteye geçmez. */
function Door({ onStart, onBack }: { onStart: () => void; onBack: () => void }) {
  const { roomy } = use(SetupContext);
  const say = useWords();
  const steps = useSteps();
  return (
    <Cover title={say('Family account', 'Aile hesabı')} text={say('Three short steps for a grown-up.', 'Bir yetişkin için üç kısa adım.')} onBack={onBack} action={{ children: say('Start', 'Başla'), onPress: onStart }}>
      <List label={say('The steps', 'Adımlar')} divided>
        {steps.map(({ id, icon, label, text }) => (
          <ListItem key={id} size={roomy ? 'lg' : 'md'} icon={icon} title={label} description={text} />
        ))}
      </List>
    </Cover>
  );
}

interface StepProps {
  draft: AccountDraft;
  set: <Key extends keyof AccountDraft>(key: Key) => (value: AccountDraft[Key]) => void;
  onNext: () => void;
  onBack: () => void;
}

/** Yazılan alandan çıkınca söylenen hata. Boş geçilen alana bir şey söylenmez, düzelince kalkar. */
function useProblem(problem: string | undefined) {
  const [left, setLeft] = useState(false);
  const message = left ? problem : undefined;
  return { status: message ? 'danger' : 'default', message, onBlur: (typed: string) => setLeft(typed !== '') } as const;
}

type Focusable = { focus: () => void } | null;
/** Açılan alan odağı alır: klavye hazırdır. */
const takeFocus = (field: Focusable) => field?.focus();

/** Birinci adım: e-posta ve şifre. Kod gidince alanlar yerini koda bırakır: kod ve uyarısı küçük telefonda da bir arada görünür. */
function SignIn({ draft, set, onNext, onBack, onSendCode, onCheckCode }: StepProps & Pick<FamilyAccountProps, 'onSendCode' | 'onCheckCode'>) {
  const say = useWords();
  /** `code`: kod gitti, beklenir. `editing`: ebeveyn adresi düzeltmeye döndü. */
  const [state, setState] = useState<'sending' | 'failed' | 'code' | 'editing'>();
  const isWaiting = state === 'code';
  const isSending = state === 'sending';
  const email = draft.email.trim();
  const isConfirmed = email !== '' && draft.confirmed === email;

  const rules = [
    { id: 'length', label: say('At least 10 characters', 'En az 10 karakter'), met: draft.password.length >= 10 },
    { id: 'number', label: say('One number', 'Bir rakam'), met: /\d/.test(draft.password) },
  ];
  const problems = {
    email: /^\S+@\S+\.\S+$/.test(email) ? undefined : say('Write the full address, with @ and a dot.', 'Adresin tamamını yazın: @ ve nokta da olsun.'),
    password: rules.every(({ met }) => met) ? undefined : say('Follow both rules below.', 'Alttaki iki kurala da uyun.'),
  };
  const emailProblem = useProblem(problems.email);
  const passwordProblem = useProblem(problems.password);

  const send = async () => {
    setState('sending');
    try {
      await onSendCode(email);
      setState('code');
    } catch {
      setState('failed');
    }
  };

  return (
    <Page
      step={1}
      title={isWaiting ? say('Confirm your email', 'E-postanızı doğrulayın') : say('Start with your email', 'E-postanızla başlayın')}
      text={say('Reports come to this address.', 'Raporlar bu adrese gelir.')}
      onBack={isWaiting ? () => setState('editing') : onBack}
    >
      <Card size="lg">
        {isWaiting ? (
          <CodeField email={email} onSendCode={onSendCode} onCheckCode={onCheckCode} onConfirm={() => set('confirmed')(email)} onNext={onNext} />
        ) : (
          <Form
            label={say('Your sign-in', 'Giriş bilgileriniz')}
            validate={() => problems}
            onSubmit={isConfirmed ? onNext : send}
            phase={state === 'failed' ? 'failed' : 'idle'}
            savingMessage={say('Sending the code…', 'Kod gönderiliyor…')}
            failedMessage={say('The code was not sent. Check the connection and try again.', 'Kod gönderilmedi. Bağlantıya bakıp yeniden deneyin.')}
            actions={
              <Button submit loading={isSending}>
                {isConfirmed ? say('Continue', 'Devam et') : say('Send me a code', 'Kod gönder')}
              </Button>
            }
          >
            <Fieldset legend={say('Email and password', 'E-posta ve şifre')}>
              <TextField ref={state === 'editing' ? takeFocus : undefined} label={say('Email', 'E-posta')} name="email" kind="email" autoComplete="email" placeholder="name@example.com" readOnly={isSending} value={draft.email} onChange={set('email')} {...emailProblem} />
              <PasswordField label={say('Password', 'Şifre')} name="password" purpose="new" rules={rules} readOnly={isSending} value={draft.password} onChange={set('password')} {...passwordProblem} />
            </Fieldset>
            {isConfirmed ? (
              <FieldMessage status="correct">{say('This address is confirmed.', 'Bu adres doğrulandı.')}</FieldMessage>
            ) : (
              <HintText>{say('We send a six-digit code to your email.', 'E-postanıza altı rakamlı bir kod göndeririz.')}</HintText>
            )}
          </Form>
        )}
      </Card>
    </Page>
  );
}

interface CodeFieldProps extends Pick<FamilyAccountProps, 'onSendCode' | 'onCheckCode'> {
  email: string;
  onConfirm: () => void;
  onNext: () => void;
}

/** E-postaya gelen kod. Altıncı rakamda kendisi denetler: basılacak buton yoktur. */
function CodeField({ email, onSendCode, onCheckCode, onConfirm, onNext }: CodeFieldProps) {
  const say = useWords();
  /** Kaç yeni kod istendi. Alan her birinde boş açılır. */
  const [again, setAgain] = useState(0);
  const [state, setState] = useState<'sending' | 'sent' | 'unsent' | 'checking' | 'wrong' | 'failed'>();
  const pin = useRef<Focusable>(null);
  const openPin = useCallback((field: Focusable) => {
    pin.current = field;
    takeFocus(field);
  }, []);
  const send = async () => {
    setState('sending');
    try {
      await onSendCode(email);
      setAgain((before) => before + 1);
      setState('sent');
    } catch {
      setState('unsent');
    }
  };
  const check = async (code: string) => {
    setState('checking');
    try {
      if (!(await onCheckCode(code))) return setState('wrong');
      onConfirm();
      // Bu arada geri dönüldüyse alan gitmiştir: ebeveyn ileri itilmez.
      if (pin.current) onNext();
    } catch {
      setState('failed');
    }
  };
  return (
    <Stack gap="md">
      <PinInput
        key={again}
        ref={openPin}
        label={say('Code from the email', 'E-postadaki kod')}
        description={say(`We sent it to ${email}. The next step opens by itself.`, `${email} adresine gönderdik. Sonraki adım kendiliğinden açılır.`)}
        length={6}
        onChange={() => setState(undefined)}
        onComplete={(code) => void check(code)}
        readOnly={state === 'checking' || state === 'sending'}
        status={state === 'unsent' || state === 'wrong' || state === 'failed' ? 'danger' : 'default'}
        message={
          state &&
          {
            sending: say('We are sending a new code.', 'Yeni bir kod gönderiyoruz.'),
            sent: say('A new code is on its way.', 'Yeni kod yola çıktı.'),
            unsent: say('The code was not sent. Check the connection and try again.', 'Kod gönderilmedi. Bağlantıya bakıp yeniden deneyin.'),
            checking: say('We are checking the code.', 'Kodu denetliyoruz.'),
            wrong: say('This is not the code we sent. Look at the newest email.', 'Gönderdiğimiz kod bu değil. Son gelen koda bakın.'),
            failed: say('No connection. Ask for a new code when it is back.', 'Bağlantı yok. Gelince yeni bir kod isteyin.'),
          }[state]
        }
      />
      <Button variant="quiet" loading={state === 'sending'} onPress={send}>
        {say('Send a new code', 'Yeni kod gönder')}
      </Button>
    </Stack>
  );
}

const clock = (hour: number) => `${String(hour % 24).padStart(2, '0')}:00`;

const pictures = [
  { id: 'rocket', en: 'Rocket', tr: 'Roket', icon: RocketIcon, color: 1 },
  { id: 'cat', en: 'Cat', tr: 'Kedi', icon: CatIcon, color: 2 },
  { id: 'leaf', en: 'Leaf', tr: 'Yaprak', icon: LeafIcon, color: 3 },
  { id: 'fish', en: 'Fish', tr: 'Balık', icon: FishIcon, color: 4 },
] as const;
const avatarOf = (picture: string | null) => pictures.filter(({ id }) => id === picture).map(({ icon, color }) => ({ item: icon, color }))[0];

/** Seçeneklerin iki dildeki adı. Özet de aynı adları okur. */
function useChoices() {
  const say = useWords();
  return {
    levels: [
      { value: 'words', label: say('First words', 'İlk kelimeler'), description: say('Not sure? Start here.', 'Emin değilseniz buradan başlayın.') },
      { value: 'short', label: say('Short stories', 'Kısa hikâyeler'), description: say('Follows a few easy sentences.', 'Birkaç kolay cümleyi izler.') },
      { value: 'long', label: say('Longer stories', 'Uzun hikâyeler'), description: say('Reads a page alone.', 'Bir sayfayı tek başına okur.') },
    ],
    days: [
      { value: 'weekdays', label: say('Weekdays', 'Hafta içi') },
      { value: 'saturday', label: say('Saturday', 'Cumartesi') },
      { value: 'sunday', label: say('Sunday', 'Pazar') },
    ],
  };
}

/** İkinci adım: çocuk ve öğrenme zamanı. Kapalı bölümde yalnızca hazır gelen ve yanlış yazılamayan ayarlar durur: hata gizli kalmaz. */
function Week({ draft, set, onNext, onBack, today, timeZones }: StepProps & { today: DayString; timeZones: FamilyAccountProps['timeZones'] }) {
  const say = useWords();
  const { levels, days } = useChoices();
  return (
    <Page step={2} title={say('Plan the week', 'Haftayı planlayın')} text={say('You can change all of this later.', 'Hepsini sonra değiştirebilirsiniz.')} onBack={onBack}>
      <Card size="lg">
        <Form
          label={say('Your child’s week', 'Çocuğunuzun haftası')}
          validate={() => ({
            nickname: draft.nickname.trim() ? undefined : say('Write a nickname.', 'Bir takma ad yazın.'),
            picture: draft.picture ? undefined : say('Pick a picture.', 'Bir resim seçin.'),
            days: draft.days.length ? undefined : say('Pick at least one.', 'En az birini seçin.'),
          })}
          onSubmit={onNext}
          actions={<Button submit>{say('Continue', 'Devam et')}</Button>}
        >
          <Fieldset legend={say('Your child', 'Çocuğunuz')} description={say('We never ask for a real name or a photo.', 'Gerçek adını ya da fotoğrafını istemeyiz.')}>
            <TextField label={say('Nickname', 'Takma ad')} name="nickname" autoComplete="off" value={draft.nickname} onChange={set('nickname')} />
            <PictureField value={draft.picture} onChange={set('picture')} />
            <RadioGroup label={say('Your child’s English', 'Çocuğunuzun İngilizcesi')} options={levels} value={draft.level} onChange={set('level')} />
          </Fieldset>
          <Fieldset legend={say('Learning time', 'Öğrenme zamanı')}>
            <CheckboxGroup label={say('On which days?', 'Hangi günler?')} name="days" description={say('On the other days the map waits.', 'Öbür günler harita bekler.')} orientation="horizontal" options={days} value={draft.days} onChange={set('days')} />
            <Slider label={say('Time each day', 'Günlük süre')} min={5} max={30} step={5} value={draft.minutes} onChange={set('minutes')} formatValue={(minutes) => say(`${minutes} minutes`, `${minutes} dakika`)} />
            <DatePicker label={say('First day', 'İlk gün')} name="firstDay" min={today} value={draft.firstDay} onChange={set('firstDay')} />
            <Collapsible label={say('Show quiet hours', 'Sessiz saatleri göster')} openLabel={say('Hide quiet hours', 'Sessiz saatleri gizle')}>
              <Stack gap="md">
                <Stack gap="xs">
                  <RangeSlider label={say('Quiet hours', 'Sessiz saatler')} startLabel={say('From', 'Başlangıç')} endLabel={say('To', 'Bitiş')} min={18} max={32} value={draft.quiet} onChange={set('quiet')} formatValue={clock} />
                  <HintText>{say('We send no reminders during these hours.', 'Bu saatlerde hatırlatma göndermeyiz.')}</HintText>
                </Stack>
                <Combobox label={say('Time zone', 'Saat dilimi')} placeholder={say('Type a city', 'Bir şehir yazın')} emptyMessage={say('No match. Try a bigger city nearby.', 'Bulunamadı. Yakındaki büyük bir şehri deneyin.')} options={timeZones} value={draft.timeZone} onChange={set('timeZone')} />
              </Stack>
            </Collapsible>
          </Fieldset>
        </Form>
      </Card>
    </Page>
  );
}

/** Hazırı olmayan bir alan: adı, ipucu ve hatası sistemin parçalarıdır, seçimi ekran kurar. */
function PictureField({ value, onChange }: { value: string | null; onChange: (picture: string) => void }) {
  const say = useWords();
  const first = useRef<Focusable>(null);
  const label = say('Picture', 'Resim');
  const { error, changed } = useFormError('picture', () => first.current?.focus(), label);
  return (
    <Stack gap="xs">
      <Label>{label}</Label>
      <HintText>{say('This is how your child finds their map.', 'Çocuğunuz kendi haritasını ondan tanır.')}</HintText>
      <Grid itemWidth="xs" gap="xs">
        {pictures.map(({ id, en, tr, icon, color }, index) => (
          <Card
            key={id}
            ref={(card: Focusable) => {
              if (index === 0) first.current = card;
            }}
            size="md"
            accessibilityLabel={`${label}: ${say(en, tr)}`}
            selected={value === id}
            onPress={() => {
              onChange(id);
              changed?.();
            }}
          >
            <Stack gap="xs" align="start">
              <Avatar name={say(en, tr)} item={icon} color={color} decorative />
              <Text size="label">{say(en, tr)}</Text>
            </Stack>
          </Card>
        ))}
      </Grid>
      <FieldMessage status={error ? 'danger' : 'default'}>{error}</FieldMessage>
    </Stack>
  );
}

/** Üçüncü adım: görünüm, saklananlar ve özet. Dil ve tema seçilince ekran hemen değişir. */
function Review({ draft, set, onNext, onBack, device, timeZones, onLanguage, onCreate }: StepProps & Pick<FamilyAccountProps, 'device' | 'timeZones' | 'onCreate'> & { onLanguage: (language: Locale) => void }) {
  const { language, onOpen } = use(SetupContext);
  const say = useWords();
  const { levels, days } = useChoices();
  const nameOf = (options: { value: string; label: string }[], value: string) => options.find((option) => option.value === value)?.label ?? '';
  const [from, to] = draft.quiet.map(clock);
  // Boşaltılan seçim hazır geldiği değere döner.
  const account = { ...draft, firstDay: draft.firstDay ?? device.today, timeZone: draft.timeZone ?? device.timeZone };
  return (
    <Page step={3} title={say('Check and create', 'Gözden geçirin ve kurun')} text={say('One last look at your choices.', 'Seçtiklerinize son bir bakış.')} onBack={onBack}>
      <Card size="lg">
        <Stack gap="md">
          <Heading level={2} size="card">
            {say('Look', 'Görünüm')}
          </Heading>
          <LanguageSwitch
            label={say('App language', 'Uygulamanın dili')}
            languages={[
              { code: 'en', name: 'English' },
              { code: 'tr', name: 'Türkçe' },
            ]}
            value={language}
            onChange={(code) => onLanguage(code === 'tr' ? 'tr' : 'en')}
          />
          <ThemeSwitch value={draft.theme} onChange={set('theme')} />
        </Stack>
      </Card>
      <Card size="lg">
        <Stack gap="md">
          <Heading level={2} size="card">
            {say('Privacy', 'Gizlilik')}
          </Heading>
          <NumberInput label={say('Keep reports for', 'Raporların saklandığı süre')} description={say('Older reports are deleted automatically.', 'Daha eski raporlar kendiliğinden silinir.')} unit={say('months', 'ay')} min={1} max={24} value={draft.keep} onChange={(months) => set('keep')(months ?? 12)} />
          <Accordion
            level={3}
            items={[
              { id: 'kept', title: say('What do you keep?', 'Neleri saklıyorsunuz?'), content: say('Your email, the nickname, stamps, words and reports.', 'E-postanızı, takma adı, damgaları, kelimeleri ve raporları.') },
              { id: 'voice', title: say('Do you keep my child’s voice?', 'Çocuğumun sesini saklıyor musunuz?'), content: say('No. The recording stays on the device.', 'Hayır. Kayıt cihazda kalır.') },
              { id: 'delete', title: say('Can I delete everything?', 'Her şeyi silebilir miyim?'), content: say('Yes, in Settings, at any time.', 'Evet, istediğiniz zaman Ayarlar’dan silebilirsiniz.') },
            ]}
          />
          <Link standalone href="#privacy" onPress={() => onOpen('privacy')}>
            {say('Privacy notice', 'Gizlilik yazısı')}
          </Link>
        </Stack>
      </Card>
      <Card size="lg">
        <Form
          label={say('Your choices', 'Seçtikleriniz')}
          onSubmit={async () => {
            await onCreate(account);
            onNext();
          }}
          savingMessage={say('Making the account…', 'Hesap açılıyor…')}
          failedMessage={say('The account was not created. Your choices are still here.', 'Hesap kurulmadı. Seçtikleriniz burada duruyor.')}
          actions={<Button submit>{say('Create the account', 'Hesabı kur')}</Button>}
        >
          <Heading level={2} size="card">
            {say('Your choices', 'Seçtikleriniz')}
          </Heading>
          <ChildRow name={draft.nickname.trim()} activity={nameOf(levels, draft.level)} avatar={avatarOf(draft.picture)} />
          <DescriptionList
            items={[
              { id: 'time', term: say('Learning time', 'Öğrenme zamanı'), description: `${days.filter(({ value }) => draft.days.includes(value)).map(({ label }) => label).join(', ')}, ${say(`${draft.minutes} minutes a day`, `günde ${draft.minutes} dakika`)}` },
              { id: 'first', term: say('First day', 'İlk gün'), description: formatDay(account.firstDay, language) },
              { id: 'quiet', term: say('Quiet hours', 'Sessiz saatler'), description: `${say(`${from} to ${to}`, `${from} ile ${to} arası`)}, ${nameOf(timeZones, account.timeZone)}` },
              { id: 'email', term: say('Your email', 'E-postanız'), description: draft.email.trim() },
            ]}
          />
        </Form>
      </Card>
    </Page>
  );
}

/** Son: hesap hazır. Tek iş, sırayı çocuğa vermek. */
function Ready({ draft, onDone }: { draft: AccountDraft; onDone: () => void }) {
  const say = useWords();
  const name = draft.nickname.trim();
  return (
    <Cover title={say('The account is ready.', 'Hesap hazır.')} text={say(`${name} is next.`, `Sırada ${name} var.`)} action={{ children: say('Open the map', 'Haritayı aç'), onPress: onDone }}>
      <ChildRow size="lg" name={name} activity={say('This picture is on the map.', 'Haritada bu resim durur.')} avatar={avatarOf(draft.picture)} />
    </Cover>
  );
}
```
{% endcode %}

{% endtab %}

{% tab title="React Native" %}

{% code title="FamilyAccount.tsx" %}
```tsx
import { Fragment, createContext, use, useCallback, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { CalendarIcon, CatIcon, FishIcon, LeafIcon, MailIcon, PaletteIcon, RocketIcon } from '@tofygo/icons';
import { Accordion, AppProvider, Avatar, Button, Card, CheckboxGroup, ChildRow, Collapsible, Combobox, DatePicker, DescriptionList, FieldMessage, Fieldset, Footer, Form, Grid, Heading, HintText, Label, LanguageSwitch, Link, List, ListItem, NumberInput, PageHeader, ParentGate, PasswordField, PinInput, RadioGroup, RangeSlider, SafeAreaScreen, ScreenTransition, Slider, Stack, Stepper, Text, TextField, ThemeSwitch, VisuallyHidden, enMessages, formatDay, trMessages, useAtLeast, useFormError, useStepper, type ButtonProps, type DayString, type Locale, type ThemeChoice } from '@tofygo/react-native';

export interface AccountDraft {
  email: string;
  password: string;
  /** Kodu doğrulanan adres. E-posta değişirse yeniden kod istenir. */
  confirmed: string;
  nickname: string;
  /** Okuyamayan çocuk kendi haritasını bu resimden tanır. */
  picture: string | null;
  level: string;
  days: string[];
  minutes: number;
  firstDay: DayString | null;
  /** Akşamdan sabaha. 24'ü geçen saat ertesi sabahtır: 31, 07:00 demektir. */
  quiet: [number, number];
  timeZone: string | null;
  /** Raporların saklandığı ay sayısı. */
  keep: number;
  theme: ThemeChoice;
}

export interface FamilyAccountProps {
  /** Cihazın bildikleri. Ebeveyne sorulmaz, alanlar bunlarla dolu gelir. */
  device: { language: Locale; today: DayString; timeZone: string };
  timeZones: { value: string; label: string }[];
  /** Yarıda kalan kurulum: gizlilik yazısından dönen ebeveyn kaldığı adımı bulur. Bellekte tutulur, şifre cihaza yazılmaz. */
  saved?: { step: number; draft: Partial<AccountDraft> };
  onSendCode: (email: string) => Promise<void>;
  /** Kod tutuyorsa `true`. */
  onCheckCode: (code: string) => Promise<boolean>;
  onCreate: (draft: AccountDraft) => Promise<void>;
  onOpen: (page: string) => void;
  onBack: () => void;
  onDone: () => void;
  /** Adımın kabı. Native'de `KeyboardAwareForm` verilir: kaydırmayı o yapar, klavye yazılan alanı örtmez. */
  body?: ComponentType<{ children: ReactNode }>;
  /** Web sitesinin çatısı: menü ve `main`. Verilirse adımlar sitenin bağlantılarıyla biter; uygulamada onlar ayarların sonundadır. */
  site?: ComponentType<{ language: Locale; children: ReactNode }>;
}

/** Her sahnenin bildiği: dil, yerleşim ve adımın kabı. `roomy`: tablet ve bilgisayar. `low`: yan tutulan telefon, enine yer vardır, boyuna yoktur. */
const SetupContext = createContext<Pick<FamilyAccountProps, 'body' | 'onOpen'> & { language: Locale; wide: boolean; roomy: boolean; low: boolean }>({ language: 'en', wide: false, roomy: false, low: false, onOpen: () => {} });

/** Ekranın iki dildeki sözü yan yana durur. Uygulamada bunun yerini çeviri dosyası alır. */
function useWords() {
  const { language } = use(SetupContext);
  return (en: string, tr: string) => (language === 'tr' ? tr : en);
}

/** Kapının saydığı üç iş, adım çubuğunda da aynı adla durur. */
function useSteps() {
  const say = useWords();
  return [
    { id: '1', icon: MailIcon, label: say('Your sign-in', 'Giriş bilgileriniz'), text: say('An email and a password.', 'Bir e-posta ve bir şifre.') },
    { id: '2', icon: CalendarIcon, label: say('Your child’s week', 'Çocuğunuzun haftası'), text: say('A nickname, days and minutes.', 'Bir takma ad, günler ve süre.') },
    { id: '3', icon: PaletteIcon, label: say('Look and privacy', 'Görünüm ve gizlilik'), text: say('Colors, language and reports.', 'Renk, dil ve raporlar.') },
  ];
}

/** Aile hesabının kurulumu: önce kapı, sonra üç kısa adım. Geri dönülünce yazılanlar yerinde durur. */
export function FamilyAccount({ device, timeZones, saved, onSendCode, onCheckCode, onCreate, onBack, onDone, ...page }: FamilyAccountProps) {
  const [draft, setDraft] = useState<AccountDraft>({ email: '', password: '', confirmed: '', nickname: '', picture: null, level: 'words', days: ['weekdays'], minutes: 10, firstDay: device.today, quiet: [20, 31], timeZone: device.timeZone, keep: 12, theme: 'auto', ...saved?.draft });
  const [language, setLanguage] = useState(device.language);
  const [asks, setAsks] = useState(false);
  const [direction, setDirection] = useState<'forward' | 'back'>('forward');
  // Kapı 0, adımlar 1, 2 ve 3; sonrası hazır hesap.
  const { step, next, previous, isDone } = useStepper({ count: 4, defaultStep: saved?.step ?? 0 });
  const wide = useAtLeast('lg');
  const [broad, tall] = [useAtLeast('md'), useAtLeast('md', 'height')];
  const go = (way: 'forward' | 'back') => () => {
    setDirection(way);
    if (way === 'forward') next();
    else previous();
  };
  const set = <Key extends keyof AccountDraft>(key: Key) => (value: AccountDraft[Key]) => setDraft((before) => ({ ...before, [key]: value }));
  const part = { draft, set, onBack: go('back'), onNext: go('forward') };
  const isSetup = step > 0 && !isDone;
  const { site: Site } = page;
  const scenes = (
    <ScreenTransition screenKey={String(step)} direction={direction}>
      {step === 0 && <Door onBack={onBack} onStart={() => setAsks(true)} />}
      {step === 1 && <SignIn {...part} onSendCode={onSendCode} onCheckCode={onCheckCode} />}
      {step === 2 && <Week {...part} today={device.today} timeZones={timeZones} />}
      {step === 3 && <Review {...part} device={device} timeZones={timeZones} onLanguage={setLanguage} onCreate={onCreate} />}
      {isDone && <Ready draft={draft} onDone={onDone} />}
    </ScreenTransition>
  );

  return (
    <AppProvider locale={language} theme={draft.theme === 'auto' ? undefined : draft.theme}>
      <SetupContext value={{ ...page, language, wide, roomy: broad && tall, low: broad && !tall }}>
        {Site ? <Site language={language}>{scenes}</Site> : scenes}
        {/* Kapıya ve sona çocuk da bakar: sitenin bağlantıları yalnızca adımların altında durur. */}
        {Site && isSetup && <SiteFooter />}
        {/* Adım değişince odak başlığa gider, çizimle anlatılan sıra okunmaz. Bölge bu yüzden geçişin dışındadır. */}
        <VisuallyHidden live="polite">{isSetup ? (language === 'tr' ? trMessages : enMessages).Stepper.position(step, 3) : ''}</VisuallyHidden>
        <ParentGate open={asks} onOpenChange={setAsks} description={language === 'tr' ? 'Aile hesabını bir yetişkin kurar.' : 'The family account is for a grown-up.'} onPass={go('forward')} />
      </SetupContext>
    </AppProvider>
  );
}

function SiteFooter() {
  const { onOpen } = use(SetupContext);
  const say = useWords();
  const link = (label: string, page: string) => ({ label, href: `#${page}`, onPress: () => onOpen(page) });
  return <Footer logo groups={[{ title: say('For parents', 'Ebeveynler için'), links: [link(say('Help', 'Yardım'), 'help'), link(say('Privacy notice', 'Gizlilik yazısı'), 'privacy'), link(say('Terms of use', 'Kullanım koşulları'), 'terms')] }]} legal="© 2026" />;
}

interface SceneProps {
  title: string;
  text: string;
  onBack?: () => void;
  children: ReactNode;
}

/**
 * Üç adımın çatısı. Telefonda tek sütun. Geniş ekranda başlık solda durur, form sağa geçer.
 * İki düzen aynı ağaçtır: ekran çevrilince form yeniden kurulmaz, yazılan alan odağını, açık bölüm yerini korur.
 */
function Page({ title, text, step, onBack, children }: SceneProps & { step: number }) {
  const { body: Body = Fragment, wide } = use(SetupContext);
  const say = useWords();
  const steps = useSteps();
  const gap = wide ? 'lg' : 'md';
  const header = <PageHeader title={title} description={text} onBack={onBack} />;
  return (
    <SafeAreaScreen width={wide ? 'wide' : 'default'} scroll={Body === Fragment}>
      {!wide && header}
      <Body>
        <Stack direction={wide ? 'horizontal' : 'vertical'} align="stretch" gap={gap} grow>
          <Stack gap={gap} grow={wide}>
            {wide && header}
            <Stepper label={say('Set up', 'Kurulum')} steps={steps} current={String(step)} />
          </Stack>
          <Stack gap="md" grow>
            {children}
          </Stack>
        </Stack>
      </Body>
    </SafeAreaScreen>
  );
}

/**
 * Kapı ve son: zemin tam renktir. Başlık, içerik ve tek iş bir bloktur, okuma eninde ekranın ortasında durur.
 * Yan tutulan telefonda blok ikiye ayrılır: buton orada da kaydırmadan görünür.
 */
function Cover({ title, text, action, onBack, children }: SceneProps & { action: ButtonProps }) {
  const { body: Body = Fragment, roomy, low } = use(SetupContext);
  return (
    <SafeAreaScreen tone="calm" width={low ? 'wide' : 'default'} scroll={Body === Fragment}>
      <Body>
        <Stack direction={low ? 'horizontal' : 'vertical'} align={low ? 'center' : 'stretch'} justify="center" gap={low ? 'lg' : 'md'} grow>
          <Stack grow={low}>
            <PageHeader title={title} description={text} onBack={onBack} size="lg" />
          </Stack>
          <Stack grow={low}>
            <Card size={low ? 'md' : 'lg'}>
              <Stack gap={low ? 'sm' : 'md'}>
                {children}
                <Button size="xl" fullWidth={!roomy} {...action} />
              </Stack>
            </Card>
          </Stack>
        </Stack>
      </Body>
    </SafeAreaScreen>
  );
}

/** Kapı: ne sorulacağı baştan yazar. Çocuk buradan öteye geçmez. */
function Door({ onStart, onBack }: { onStart: () => void; onBack: () => void }) {
  const { roomy } = use(SetupContext);
  const say = useWords();
  const steps = useSteps();
  return (
    <Cover title={say('Family account', 'Aile hesabı')} text={say('Three short steps for a grown-up.', 'Bir yetişkin için üç kısa adım.')} onBack={onBack} action={{ children: say('Start', 'Başla'), onPress: onStart }}>
      <List label={say('The steps', 'Adımlar')} divided>
        {steps.map(({ id, icon, label, text }) => (
          <ListItem key={id} size={roomy ? 'lg' : 'md'} icon={icon} title={label} description={text} />
        ))}
      </List>
    </Cover>
  );
}

interface StepProps {
  draft: AccountDraft;
  set: <Key extends keyof AccountDraft>(key: Key) => (value: AccountDraft[Key]) => void;
  onNext: () => void;
  onBack: () => void;
}

/** Yazılan alandan çıkınca söylenen hata. Boş geçilen alana bir şey söylenmez, düzelince kalkar. */
function useProblem(problem: string | undefined) {
  const [left, setLeft] = useState(false);
  const message = left ? problem : undefined;
  return { status: message ? 'danger' : 'default', message, onBlur: (typed: string) => setLeft(typed !== '') } as const;
}

type Focusable = { focus: () => void } | null;
/** Açılan alan odağı alır: klavye hazırdır. */
const takeFocus = (field: Focusable) => field?.focus();

/** Birinci adım: e-posta ve şifre. Kod gidince alanlar yerini koda bırakır: kod ve uyarısı küçük telefonda da bir arada görünür. */
function SignIn({ draft, set, onNext, onBack, onSendCode, onCheckCode }: StepProps & Pick<FamilyAccountProps, 'onSendCode' | 'onCheckCode'>) {
  const say = useWords();
  /** `code`: kod gitti, beklenir. `editing`: ebeveyn adresi düzeltmeye döndü. */
  const [state, setState] = useState<'sending' | 'failed' | 'code' | 'editing'>();
  const isWaiting = state === 'code';
  const isSending = state === 'sending';
  const email = draft.email.trim();
  const isConfirmed = email !== '' && draft.confirmed === email;

  const rules = [
    { id: 'length', label: say('At least 10 characters', 'En az 10 karakter'), met: draft.password.length >= 10 },
    { id: 'number', label: say('One number', 'Bir rakam'), met: /\d/.test(draft.password) },
  ];
  const problems = {
    email: /^\S+@\S+\.\S+$/.test(email) ? undefined : say('Write the full address, with @ and a dot.', 'Adresin tamamını yazın: @ ve nokta da olsun.'),
    password: rules.every(({ met }) => met) ? undefined : say('Follow both rules below.', 'Alttaki iki kurala da uyun.'),
  };
  const emailProblem = useProblem(problems.email);
  const passwordProblem = useProblem(problems.password);

  const send = async () => {
    setState('sending');
    try {
      await onSendCode(email);
      setState('code');
    } catch {
      setState('failed');
    }
  };

  return (
    <Page
      step={1}
      title={isWaiting ? say('Confirm your email', 'E-postanızı doğrulayın') : say('Start with your email', 'E-postanızla başlayın')}
      text={say('Reports come to this address.', 'Raporlar bu adrese gelir.')}
      onBack={isWaiting ? () => setState('editing') : onBack}
    >
      <Card size="lg">
        {isWaiting ? (
          <CodeField email={email} onSendCode={onSendCode} onCheckCode={onCheckCode} onConfirm={() => set('confirmed')(email)} onNext={onNext} />
        ) : (
          <Form
            label={say('Your sign-in', 'Giriş bilgileriniz')}
            validate={() => problems}
            onSubmit={isConfirmed ? onNext : send}
            phase={state === 'failed' ? 'failed' : 'idle'}
            savingMessage={say('Sending the code…', 'Kod gönderiliyor…')}
            failedMessage={say('The code was not sent. Check the connection and try again.', 'Kod gönderilmedi. Bağlantıya bakıp yeniden deneyin.')}
            actions={
              <Button submit loading={isSending}>
                {isConfirmed ? say('Continue', 'Devam et') : say('Send me a code', 'Kod gönder')}
              </Button>
            }
          >
            <Fieldset legend={say('Email and password', 'E-posta ve şifre')}>
              <TextField ref={state === 'editing' ? takeFocus : undefined} label={say('Email', 'E-posta')} name="email" kind="email" autoComplete="email" placeholder="name@example.com" readOnly={isSending} value={draft.email} onChange={set('email')} {...emailProblem} />
              <PasswordField label={say('Password', 'Şifre')} name="password" purpose="new" rules={rules} readOnly={isSending} value={draft.password} onChange={set('password')} {...passwordProblem} />
            </Fieldset>
            {isConfirmed ? (
              <FieldMessage status="correct">{say('This address is confirmed.', 'Bu adres doğrulandı.')}</FieldMessage>
            ) : (
              <HintText>{say('We send a six-digit code to your email.', 'E-postanıza altı rakamlı bir kod göndeririz.')}</HintText>
            )}
          </Form>
        )}
      </Card>
    </Page>
  );
}

interface CodeFieldProps extends Pick<FamilyAccountProps, 'onSendCode' | 'onCheckCode'> {
  email: string;
  onConfirm: () => void;
  onNext: () => void;
}

/** E-postaya gelen kod. Altıncı rakamda kendisi denetler: basılacak buton yoktur. */
function CodeField({ email, onSendCode, onCheckCode, onConfirm, onNext }: CodeFieldProps) {
  const say = useWords();
  /** Kaç yeni kod istendi. Alan her birinde boş açılır. */
  const [again, setAgain] = useState(0);
  const [state, setState] = useState<'sending' | 'sent' | 'unsent' | 'checking' | 'wrong' | 'failed'>();
  const pin = useRef<Focusable>(null);
  const openPin = useCallback((field: Focusable) => {
    pin.current = field;
    takeFocus(field);
  }, []);
  const send = async () => {
    setState('sending');
    try {
      await onSendCode(email);
      setAgain((before) => before + 1);
      setState('sent');
    } catch {
      setState('unsent');
    }
  };
  const check = async (code: string) => {
    setState('checking');
    try {
      if (!(await onCheckCode(code))) return setState('wrong');
      onConfirm();
      // Bu arada geri dönüldüyse alan gitmiştir: ebeveyn ileri itilmez.
      if (pin.current) onNext();
    } catch {
      setState('failed');
    }
  };
  return (
    <Stack gap="md">
      <PinInput
        key={again}
        ref={openPin}
        label={say('Code from the email', 'E-postadaki kod')}
        description={say(`We sent it to ${email}. The next step opens by itself.`, `${email} adresine gönderdik. Sonraki adım kendiliğinden açılır.`)}
        length={6}
        onChange={() => setState(undefined)}
        onComplete={(code) => void check(code)}
        readOnly={state === 'checking' || state === 'sending'}
        status={state === 'unsent' || state === 'wrong' || state === 'failed' ? 'danger' : 'default'}
        message={
          state &&
          {
            sending: say('We are sending a new code.', 'Yeni bir kod gönderiyoruz.'),
            sent: say('A new code is on its way.', 'Yeni kod yola çıktı.'),
            unsent: say('The code was not sent. Check the connection and try again.', 'Kod gönderilmedi. Bağlantıya bakıp yeniden deneyin.'),
            checking: say('We are checking the code.', 'Kodu denetliyoruz.'),
            wrong: say('This is not the code we sent. Look at the newest email.', 'Gönderdiğimiz kod bu değil. Son gelen koda bakın.'),
            failed: say('No connection. Ask for a new code when it is back.', 'Bağlantı yok. Gelince yeni bir kod isteyin.'),
          }[state]
        }
      />
      <Button variant="quiet" loading={state === 'sending'} onPress={send}>
        {say('Send a new code', 'Yeni kod gönder')}
      </Button>
    </Stack>
  );
}

const clock = (hour: number) => `${String(hour % 24).padStart(2, '0')}:00`;

const pictures = [
  { id: 'rocket', en: 'Rocket', tr: 'Roket', icon: RocketIcon, color: 1 },
  { id: 'cat', en: 'Cat', tr: 'Kedi', icon: CatIcon, color: 2 },
  { id: 'leaf', en: 'Leaf', tr: 'Yaprak', icon: LeafIcon, color: 3 },
  { id: 'fish', en: 'Fish', tr: 'Balık', icon: FishIcon, color: 4 },
] as const;
const avatarOf = (picture: string | null) => pictures.filter(({ id }) => id === picture).map(({ icon, color }) => ({ item: icon, color }))[0];

/** Seçeneklerin iki dildeki adı. Özet de aynı adları okur. */
function useChoices() {
  const say = useWords();
  return {
    levels: [
      { value: 'words', label: say('First words', 'İlk kelimeler'), description: say('Not sure? Start here.', 'Emin değilseniz buradan başlayın.') },
      { value: 'short', label: say('Short stories', 'Kısa hikâyeler'), description: say('Follows a few easy sentences.', 'Birkaç kolay cümleyi izler.') },
      { value: 'long', label: say('Longer stories', 'Uzun hikâyeler'), description: say('Reads a page alone.', 'Bir sayfayı tek başına okur.') },
    ],
    days: [
      { value: 'weekdays', label: say('Weekdays', 'Hafta içi') },
      { value: 'saturday', label: say('Saturday', 'Cumartesi') },
      { value: 'sunday', label: say('Sunday', 'Pazar') },
    ],
  };
}

/** İkinci adım: çocuk ve öğrenme zamanı. Kapalı bölümde yalnızca hazır gelen ve yanlış yazılamayan ayarlar durur: hata gizli kalmaz. */
function Week({ draft, set, onNext, onBack, today, timeZones }: StepProps & { today: DayString; timeZones: FamilyAccountProps['timeZones'] }) {
  const say = useWords();
  const { levels, days } = useChoices();
  return (
    <Page step={2} title={say('Plan the week', 'Haftayı planlayın')} text={say('You can change all of this later.', 'Hepsini sonra değiştirebilirsiniz.')} onBack={onBack}>
      <Card size="lg">
        <Form
          label={say('Your child’s week', 'Çocuğunuzun haftası')}
          validate={() => ({
            nickname: draft.nickname.trim() ? undefined : say('Write a nickname.', 'Bir takma ad yazın.'),
            picture: draft.picture ? undefined : say('Pick a picture.', 'Bir resim seçin.'),
            days: draft.days.length ? undefined : say('Pick at least one.', 'En az birini seçin.'),
          })}
          onSubmit={onNext}
          actions={<Button submit>{say('Continue', 'Devam et')}</Button>}
        >
          <Fieldset legend={say('Your child', 'Çocuğunuz')} description={say('We never ask for a real name or a photo.', 'Gerçek adını ya da fotoğrafını istemeyiz.')}>
            <TextField label={say('Nickname', 'Takma ad')} name="nickname" autoComplete="off" value={draft.nickname} onChange={set('nickname')} />
            <PictureField value={draft.picture} onChange={set('picture')} />
            <RadioGroup label={say('Your child’s English', 'Çocuğunuzun İngilizcesi')} options={levels} value={draft.level} onChange={set('level')} />
          </Fieldset>
          <Fieldset legend={say('Learning time', 'Öğrenme zamanı')}>
            <CheckboxGroup label={say('On which days?', 'Hangi günler?')} name="days" description={say('On the other days the map waits.', 'Öbür günler harita bekler.')} orientation="horizontal" options={days} value={draft.days} onChange={set('days')} />
            <Slider label={say('Time each day', 'Günlük süre')} min={5} max={30} step={5} value={draft.minutes} onChange={set('minutes')} formatValue={(minutes) => say(`${minutes} minutes`, `${minutes} dakika`)} />
            <DatePicker label={say('First day', 'İlk gün')} name="firstDay" min={today} value={draft.firstDay} onChange={set('firstDay')} />
            <Collapsible label={say('Show quiet hours', 'Sessiz saatleri göster')} openLabel={say('Hide quiet hours', 'Sessiz saatleri gizle')}>
              <Stack gap="md">
                <Stack gap="xs">
                  <RangeSlider label={say('Quiet hours', 'Sessiz saatler')} startLabel={say('From', 'Başlangıç')} endLabel={say('To', 'Bitiş')} min={18} max={32} value={draft.quiet} onChange={set('quiet')} formatValue={clock} />
                  <HintText>{say('We send no reminders during these hours.', 'Bu saatlerde hatırlatma göndermeyiz.')}</HintText>
                </Stack>
                <Combobox label={say('Time zone', 'Saat dilimi')} placeholder={say('Type a city', 'Bir şehir yazın')} emptyMessage={say('No match. Try a bigger city nearby.', 'Bulunamadı. Yakındaki büyük bir şehri deneyin.')} options={timeZones} value={draft.timeZone} onChange={set('timeZone')} />
              </Stack>
            </Collapsible>
          </Fieldset>
        </Form>
      </Card>
    </Page>
  );
}

/** Hazırı olmayan bir alan: adı, ipucu ve hatası sistemin parçalarıdır, seçimi ekran kurar. */
function PictureField({ value, onChange }: { value: string | null; onChange: (picture: string) => void }) {
  const say = useWords();
  const first = useRef<Focusable>(null);
  const label = say('Picture', 'Resim');
  const { error, changed } = useFormError('picture', () => first.current?.focus(), label);
  return (
    <Stack gap="xs">
      <Label>{label}</Label>
      <HintText>{say('This is how your child finds their map.', 'Çocuğunuz kendi haritasını ondan tanır.')}</HintText>
      <Grid itemWidth="xs" gap="xs">
        {pictures.map(({ id, en, tr, icon, color }, index) => (
          <Card
            key={id}
            ref={(card: Focusable) => {
              if (index === 0) first.current = card;
            }}
            size="md"
            accessibilityLabel={`${label}: ${say(en, tr)}`}
            selected={value === id}
            onPress={() => {
              onChange(id);
              changed?.();
            }}
          >
            <Stack gap="xs" align="start">
              <Avatar name={say(en, tr)} item={icon} color={color} decorative />
              <Text size="label">{say(en, tr)}</Text>
            </Stack>
          </Card>
        ))}
      </Grid>
      <FieldMessage status={error ? 'danger' : 'default'}>{error}</FieldMessage>
    </Stack>
  );
}

/** Üçüncü adım: görünüm, saklananlar ve özet. Dil ve tema seçilince ekran hemen değişir. */
function Review({ draft, set, onNext, onBack, device, timeZones, onLanguage, onCreate }: StepProps & Pick<FamilyAccountProps, 'device' | 'timeZones' | 'onCreate'> & { onLanguage: (language: Locale) => void }) {
  const { language, onOpen } = use(SetupContext);
  const say = useWords();
  const { levels, days } = useChoices();
  const nameOf = (options: { value: string; label: string }[], value: string) => options.find((option) => option.value === value)?.label ?? '';
  const [from, to] = draft.quiet.map(clock);
  // Boşaltılan seçim hazır geldiği değere döner.
  const account = { ...draft, firstDay: draft.firstDay ?? device.today, timeZone: draft.timeZone ?? device.timeZone };
  return (
    <Page step={3} title={say('Check and create', 'Gözden geçirin ve kurun')} text={say('One last look at your choices.', 'Seçtiklerinize son bir bakış.')} onBack={onBack}>
      <Card size="lg">
        <Stack gap="md">
          <Heading level={2} size="card">
            {say('Look', 'Görünüm')}
          </Heading>
          <LanguageSwitch
            label={say('App language', 'Uygulamanın dili')}
            languages={[
              { code: 'en', name: 'English' },
              { code: 'tr', name: 'Türkçe' },
            ]}
            value={language}
            onChange={(code) => onLanguage(code === 'tr' ? 'tr' : 'en')}
          />
          <ThemeSwitch value={draft.theme} onChange={set('theme')} />
        </Stack>
      </Card>
      <Card size="lg">
        <Stack gap="md">
          <Heading level={2} size="card">
            {say('Privacy', 'Gizlilik')}
          </Heading>
          <NumberInput label={say('Keep reports for', 'Raporların saklandığı süre')} description={say('Older reports are deleted automatically.', 'Daha eski raporlar kendiliğinden silinir.')} unit={say('months', 'ay')} min={1} max={24} value={draft.keep} onChange={(months) => set('keep')(months ?? 12)} />
          <Accordion
            level={3}
            items={[
              { id: 'kept', title: say('What do you keep?', 'Neleri saklıyorsunuz?'), content: say('Your email, the nickname, stamps, words and reports.', 'E-postanızı, takma adı, damgaları, kelimeleri ve raporları.') },
              { id: 'voice', title: say('Do you keep my child’s voice?', 'Çocuğumun sesini saklıyor musunuz?'), content: say('No. The recording stays on the device.', 'Hayır. Kayıt cihazda kalır.') },
              { id: 'delete', title: say('Can I delete everything?', 'Her şeyi silebilir miyim?'), content: say('Yes, in Settings, at any time.', 'Evet, istediğiniz zaman Ayarlar’dan silebilirsiniz.') },
            ]}
          />
          <Link standalone href="#privacy" onPress={() => onOpen('privacy')}>
            {say('Privacy notice', 'Gizlilik yazısı')}
          </Link>
        </Stack>
      </Card>
      <Card size="lg">
        <Form
          label={say('Your choices', 'Seçtikleriniz')}
          onSubmit={async () => {
            await onCreate(account);
            onNext();
          }}
          savingMessage={say('Making the account…', 'Hesap açılıyor…')}
          failedMessage={say('The account was not created. Your choices are still here.', 'Hesap kurulmadı. Seçtikleriniz burada duruyor.')}
          actions={<Button submit>{say('Create the account', 'Hesabı kur')}</Button>}
        >
          <Heading level={2} size="card">
            {say('Your choices', 'Seçtikleriniz')}
          </Heading>
          <ChildRow name={draft.nickname.trim()} activity={nameOf(levels, draft.level)} avatar={avatarOf(draft.picture)} />
          <DescriptionList
            items={[
              { id: 'time', term: say('Learning time', 'Öğrenme zamanı'), description: `${days.filter(({ value }) => draft.days.includes(value)).map(({ label }) => label).join(', ')}, ${say(`${draft.minutes} minutes a day`, `günde ${draft.minutes} dakika`)}` },
              { id: 'first', term: say('First day', 'İlk gün'), description: formatDay(account.firstDay, language) },
              { id: 'quiet', term: say('Quiet hours', 'Sessiz saatler'), description: `${say(`${from} to ${to}`, `${from} ile ${to} arası`)}, ${nameOf(timeZones, account.timeZone)}` },
              { id: 'email', term: say('Your email', 'E-postanız'), description: draft.email.trim() },
            ]}
          />
        </Form>
      </Card>
    </Page>
  );
}

/** Son: hesap hazır. Tek iş, sırayı çocuğa vermek. */
function Ready({ draft, onDone }: { draft: AccountDraft; onDone: () => void }) {
  const say = useWords();
  const name = draft.nickname.trim();
  return (
    <Cover title={say('The account is ready.', 'Hesap hazır.')} text={say(`${name} is next.`, `Sırada ${name} var.`)} action={{ children: say('Open the map', 'Haritayı aç'), onPress: onDone }}>
      <ChildRow size="lg" name={name} activity={say('This picture is on the map.', 'Haritada bu resim durur.')} avatar={avatarOf(draft.picture)} />
    </Cover>
  );
}
```
{% endcode %}

{% endtab %}

{% endtabs %}
