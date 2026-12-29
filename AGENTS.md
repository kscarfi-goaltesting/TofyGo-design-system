# TofyGo Design System: instructions for coding agents

TofyGo is a free English app for children aged 8 and up. This repository holds its design system: one set of design tokens, the same components for React and React Native, icons, motion and brand artwork.

- **Part 1** is for an app that uses the system.
- **Part 2** is for work inside this repository.
- The visual language, with values, is in [DESIGN.md](DESIGN.md).

When rules conflict, this order decides: child safety and accessibility, brand, same behavior on both platforms, performance, visual effect.

# Part 1. Building an app with TofyGo

## Setup

The packages are not on a registry. They install from the GitHub release page of this repository: every package is a file named `tofygo-<name>-<version>.tgz`. Then put `AppProvider` once at the root. With pnpm, add `blockExoticSubdeps: false` to `pnpm-workspace.yaml`.

<!-- ds:begin root -->
React:

```bash
R=https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v2.0.1
npm install $R/tofygo-react-2.0.1.tgz $R/tofygo-icons-2.0.1.tgz $R/tofygo-art-2.0.1.tgz
```

```tsx
import '@tofygo/react/styles.css';
import '@tofygo/art/fonts.css';
import { AppProvider } from '@tofygo/react';
import App from './App';

export default function Root() {
  return (
    <AppProvider>
      <App />
    </AppProvider>
  );
}
```

React Native, with Expo:

```bash
R=https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v2.0.1
npm install $R/tofygo-react-native-2.0.1.tgz $R/tofygo-icons-2.0.1.tgz $R/tofygo-art-2.0.1.tgz $R/tofygo-motion-2.0.1.tgz
npx expo install expo-font lottie-react-native react-native-gesture-handler react-native-keyboard-controller react-native-reanimated react-native-safe-area-context react-native-svg react-native-worklets
```

Metro must know the `.lottie` files of Tofy, in `metro.config.js`:

```js
const { getDefaultConfig } = require('expo/metro-config');
const { withCharacterMotion } = require('@tofygo/motion/metro');

module.exports = withCharacterMotion(getDefaultConfig(__dirname));
```

```tsx
import { useFonts } from 'expo-font';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { fontSources } from '@tofygo/art/native';
import { AppProvider } from '@tofygo/react-native';
import App from './App';

export default function Root() {
  const [ready] = useFonts(fontSources);
  if (!ready) return null;

  return (
    <SafeAreaProvider>
      <AppProvider>
        <App />
      </AppProvider>
    </SafeAreaProvider>
  );
}
```

If the app shows messages with `useToast`, put `<ToastProvider>` right inside `AppProvider`.

Sound and haptics are one more package. Make the player once, outside of any component; everything stays off until the user turns it on.

```bash
R=https://github.com/kscarfi-goaltesting/TofyGo-design-system/releases/download/v2.0.1
npm install $R/tofygo-player-2.0.1.tgz
```

```tsx
import { createPlayer } from '@tofygo/player'; // React Native: '@tofygo/player/native', with expo-audio and expo-haptics

const player = createPlayer();

<AppProvider player={player}>…</AppProvider>
```
<!-- ds:end -->

<!-- ds:begin peers -->
The ranges of the native modules: `lottie-react-native` ^7.5.0, `react` ^19.0.0, `react-native` 0.88.x, `react-native-gesture-handler` ^3.3.0, `react-native-keyboard-controller` ^1.22.0, `react-native-reanimated` ~4.7.0, `react-native-safe-area-context` ^5.11.0, `react-native-svg` ^15.16.0, `react-native-worklets` 0.13.x.
<!-- ds:end -->

Two settings that are easy to miss in React Native. Without `"userInterfaceStyle": "automatic"` in `app.json` the dark theme never comes. Import icons one by one, `import { ListenIcon } from '@tofygo/icons/icons/Listen'`: Metro keeps all of them when you import from the root.

What `AppProvider` decides:

| Prop | Value |
| --- | --- |
| `theme` | `auto` (follows the device), `light`, `dark` |
| `audience` | `child` (default) or `adult`. Changes default sizes, headings and line length |
| `contrast`, `motion` | `auto` follows the device |
| `locale` | Language of built-in messages: `en` or `tr`. Child screens stay in English |
| `player` | Sound effects, vibration and music: `createPlayer()` from `@tofygo/player`, or `@tofygo/player/native`. Components name the moment, the player plays it. Silent without it, and all three channels start off |
| `createAudio`, `createVideo` | The players. Web uses the player of the browser; in React Native the app gives them |
| `createSpeech` | The microphone. Needed for `SpeakButton` |

Wrap adult screens in `<AppProvider audience="adult">`. The nearest provider wins. Never write code that asks which theme is on; tokens already know.

## Write a screen

1. Find the closest example screen (`list_screens`, `get_screen`, or `apps/docs/src/screens`) and start from it.
2. Put everything in `SafeAreaScreen`. Fixed content at the bottom goes into its `footer`.
3. Lay out with `Stack` and `Grid`. Gaps are names (`gap="md"`), never numbers.
4. Use one primary button, at the bottom. Others are `variant="secondary"` or `variant="quiet"`.
5. Look up every component you use before writing its props. Do not guess props.
6. If you must write a style, read tokens: `var(--tg-space-md)` in CSS, `t.space.md` from `useTokens()` or `createStyles` in React Native.
7. Components answer to their container, not to the screen. In CSS ask `@container (min-width: tg(breakpoint.md))` with the `@tofygo/tokens/postcss` plugin. For the layout of the screen itself (bottom bar or side bar) use `useAtLeast('md')`, and `useAtLeast('sm', 'height')` for a phone on its side. Build both layouts from the same element tree and only change how it is arranged. Two separate trees make the screen start over when the phone turns: focus, open sections and half-written text are lost.

A complete question screen. `useAnswerFlow` keeps the order of listen again, hint, answer:

<!-- ds:begin first-screen -->
```tsx
import { useState } from 'react';
import { AnswerGroup, FeedbackBar, LessonProgress, QuestionHeader, SafeAreaScreen, useAnswerFlow } from '@tofygo/react';

const options = [
  { value: 'cat', label: 'A cat' },
  { value: 'dog', label: 'A dog' },
  { value: 'bird', label: 'A bird' },
];
const questions = [
  { id: 'q1', title: 'Which one is a dog?', answer: 'dog', hint: 'It says woof.' },
  { id: 'q2', title: 'Which one can fly?', answer: 'bird', hint: 'It has two wings.' },
];

export default function QuestionScreen() {
  const [index, setIndex] = useState(0);
  const question = questions[index]!;
  const flow = useAnswerFlow({ questionId: question.id, answer: question.answer });

  // Doğru cevaptan sonra sıradaki soru gelir. "Henüz değil"de çocuk yeniden dener.
  const next = () => (flow.isFinished ? setIndex((index + 1) % questions.length) : flow.proceed());

  return (
    <SafeAreaScreen
      scroll
      footer={
        <FeedbackBar
          kind={flow.feedback}
          playKey={flow.attempts}
          hasAudio={false}
          message={flow.feedback === 'hint' ? question.hint : undefined}
          onAction={next}
        />
      }
    >
      <LessonProgress value={index + (flow.isFinished ? 1 : 0)} total={questions.length} />
      <QuestionHeader>{question.title}</QuestionHeader>
      <AnswerGroup label={question.title} options={options} flow={flow} />
    </SafeAreaScreen>
  );
}
```
<!-- ds:end -->

When the question has a sound, `useAudio` plays it. Give the result to `QuestionHeader`, so its button and "Listen" in the bar share one player. The hint opens under the options after "Show a hint":

```tsx
const talk = useAudio(question.audio);
const next = () => {
  if (flow.isFinished) return goToNextQuestion();
  if (flow.feedback === 'not-yet') talk.replay();
  flow.proceed();
};

<QuestionHeader audio={talk}>{question.title}</QuestionHeader>
{flow.isHintReady && !flow.feedback && <HintButton hint={question.hint} defaultOpen />}
<FeedbackBar kind={flow.feedback} playKey={flow.attempts} onAction={next} />
```

- No sound: `<FeedbackBar hasAudio={false} />`. The bar says "Look once more" and "Try again".
- A short hint can stand in the bar as `message`. Then leave `HintButton` out.
- After the right answer `flow.proceed()` does nothing. Move on yourself by changing `questionId`.

## Choose a component

Sentences come from the component list. For props, rules and examples use `get_component`, or `apps/docs/src/components/<Name>/<Name>.doc.ts`.

<!-- ds:begin components -->
The system has 144 components.

### Text and layout

- `Heading`: The name of a screen, a section or a card.
- `Text`: Every piece of text that is not a heading: question, body, label, helper and the word being taught.
- `Icon`: A small drawing for an action, an object or a state.
- `Stack`: Puts parts in a column or a row with the same gaps.
- `Card`: Groups related information in one box; the whole card can be pressable.
- `Divider`: A thin line between two groups in the same box.
- `Image`: A picture that keeps its place while loading and says what it is if it fails.
- `Avatar`: A small stamp-shaped mark for a person: initial, city stamp or object.
- `AvatarGroup`: Shows a class or a family as marks side by side and writes the rest as a number. Adult screens only.
- `Badge`: A small label, not pressable, that names a state or a type in one or two words.
- `Indicator`: A small dot on a corner that says there is something new.
- `Grid`: Puts equal parts in one or more columns, by the width of the container.
- `AspectRatio`: An empty frame that keeps its content at a fixed ratio.
- `ScrollArea`: Scrolls long content inside one part of the screen and shows that there is more.
- `SplitView`: A list of records on the left, the details of the chosen one on the right. Adult screens only.
- `VisuallyHidden`: Text that only the screen reader reads.
- `SafeAreaScreen`: The outermost container of a screen: surface color, safe area, side padding and the part fixed at the bottom.
- `Surface`: The large one-color brand surface of a cover, a message or a card.
- `Logo`: The TofyGo logo. Its shape comes from the brand file, its color from the surface.

### Actions

- `Button`: Does something when pressed: goes to the next question, saves, starts.
- `IconButton`: A button that shows only an icon; the screen reader says its name.
- `Link`: Goes to another page or document.
- `Chip`: A round option of one or two words: a filter, a topic or a removable label.
- `Toolbar`: Icon actions that work on the same content. Adult screens only.
- `SwipeActions`: Up to two actions behind a row, shown by swiping. React Native only. Adult screens only.
- `PullToRefresh`: Refreshes a list by pulling it down or pressing a button. React Native only. Adult screens only.
- `ButtonGroup`: Buttons that work on the same thing, joined or side by side; they stack when they do not fit.
- `ToggleButton`: Keeps something on or off: a kept word, slow sound. Its name stays the same, its icon changes.
- `CopyButton`: Copies a code or a link and says that it did, without moving the layout. Adult screens only.

### Forms

- `TextField`: A field for short text, with its label, help and result kept together.
- `Textarea`: Takes a few sentences and grows with the text.
- `SearchField`: Searches a list by name or word; results come while typing.
- `NumberInput`: A field where an adult types a number or changes it with two buttons. Adult screens only.
- `Checkbox`: Asks one yes or no question that applies when the form is saved.
- `CheckboxGroup`: Boxes for a question that can have more than one answer.
- `RadioGroup`: Lets the person choose exactly one of a few options.
- `Switch`: Turns a setting on or off right away.
- `Slider`: Picks an approximate value from a range by sliding.
- `SegmentedControl`: One row that shows two to five options side by side and picks one.
- `Select`: One choice from a list that opens when pressed.
- `Combobox`: A choice from a long list by typing. Adult screens only.
- `Calendar`: Shows the days of a month and picks one. Adult screens only.
- `DatePicker`: A day in a form: typed, or picked from a calendar. Adult screens only.
- `Fieldset`: Groups related fields under one title and can turn all of them off together.
- `FileUpload`: The place where an adult gives a file: chosen or dropped, one row per file. Adult screens only.
- `PasswordField`: Hides the password while it is typed and shows it when asked. Adult screens only.
- `PinInput`: One field that shows a short code character by character.
- `TimePicker`: A time of day: typed, or picked from a list. Adult screens only.
- `TagInput`: Short labels added by typing. Adult screens only.
- `RangeSlider`: Picks both ends of a range on one track. Adult screens only.
- `LanguageSwitch`: Changes the language of the interface. Adult screens only.
- `ThemeSwitch`: Light, dark or the setting of the device; lives in the settings of the adult. Adult screens only.
- `KeyboardAwareForm`: A form container that keeps the focused field and the main button visible above the keyboard. React Native only.
- `NumberPad`: Types a number with large keys and does not open the keyboard of the phone.
- `Form`: Sends a form once: finds what is missing, takes the focus there and keeps what was typed. Adult screens only.
- `ErrorSummary`: The problems of a form in one place; pressing a row goes to its field. Adult screens only.
- `MultiSelect`: Several choices from a list that stays open; the box shows the first one and how many more.
- `DateRangePicker`: Two days in one field, typed or picked, with ready ranges such as the last seven days. Adult screens only.
- `FilterBar`: The filters of a list in one row; in a narrow container they become one button and a sheet. Adult screens only.
- `Label`: The name of a field you build yourself, the same part the ready fields use.
- `HintText`: The help sentence under the name of a field you build yourself.
- `FieldMessage`: The result line of a field you build yourself: an icon and a sentence, read out when it comes.
- `SoundSettings`: Turns effects, vibration and music on or off one by one, each with a button to try it.

### Navigation

- `NavigationBar`: The menu at the bottom of the screen, between the main pages of the app.
- `PageHeader`: The name of the screen, a back button and at most one side action; can stay on top while the page scrolls.
- `Tabs`: Moves between parts of the same screen.
- `Breadcrumbs`: The path of the current page on an adult screen. Adult screens only.
- `Pagination`: Splits a long list into pages. Adult screens only.
- `Stepper`: Shows the steps of a short setup, where you are and what is left.
- `SkipLink`: Takes a keyboard user past the menu to the content. React only.
- `SideNavigation`: The menu on the left side of tablet and desktop, between main pages.
- `ActionBar`: The one main action at the bottom of the screen; stays in place while content scrolls.
- `Footer`: The end of a page for adults: links in groups, the language and the rights line. Adult screens only.

### Overlays and messages

- `Dialog`: A window in front of the screen that asks for a decision or a short task.
- `Sheet`: A panel that comes from the bottom and closes when pulled down.
- `Popover`: A small information panel next to a button that does not cover the screen.
- `DropdownMenu`: A list of actions that opens from a button. Adult screens only.
- `Tooltip`: A one-sentence explanation tied to a button.
- `Toast`: A short message that something is done; it leaves by itself.
- `Alert`: Stands inside the page, tells about a situation and what to do about it.
- `Banner`: News at the very top that concerns the whole screen.
- `ContextMenu`: A menu for a row or a card: right click, long press or three dots. Adult screens only.
- `AlertDialog`: Asks before something that cannot be undone; the button says what will be deleted and the safe choice has the focus. Adult screens only.
- `CoachMark`: Points at one part of the screen and tells what it does, in at most three steps; the part stays usable.

### Data and content

- `ListItem`: One row in a list: has a name and does one thing when pressed.
- `Table`: Shows records of the same kind in columns; in a narrow container each row becomes a card or a compact row. Adult screens only.
- `Accordion`: Titles one under another; the chosen section opens in place.
- `ProgressBar`: Shows with a bar and a number how much of a job is done.
- `Spinner`: Fills the four fingers of the paw print one by one while something is awaited.
- `Skeleton`: A still light shape that keeps the place of content until it comes.
- `EmptyState`: A screen with no content yet: what will be here, and the first step.
- `Collapsible`: One button that opens the rest of the content in place.
- `Carousel`: Puts a few cards of the same kind side by side; browsed one by one.
- `DescriptionList`: Lists the details of a record as name and value pairs. Adult screens only.
- `AudioPlayer`: Plays a long sound such as a story and shows its text.
- `VideoPlayer`: Plays a short explaining video with captions.
- `Timeline`: What happened, newest first, gathered under the names of the days. Adult screens only.
- `Timestamp`: A moment in the reader’s own time that keeps itself fresh: “12 minutes ago”, “Yesterday, 17:40”. Adult screens only.
- `QRCode`: A code that a phone camera reads, always dark on white, with the text to type under it. Adult screens only.
- `FoldCard`: A finished form or card folds into one row with a summary and "Change"; the next step opens below. Adult screens only.
- `PagePreview`: The first page of something to print, drawn small on white paper: word cards, writing lines or empty stamps. Adult screens only.

### Questions

- `QuestionHeader`: The question sentence and the listen button that reads it.
- `SceneCard`: The place of a talk: the city scene, the speaking neighbour and the listen button.
- `LearningImage`: The large picture of a question or a text, with one sentence under it.
- `ProcessFrames`: Shows the steps of a process frame by frame; the child can also put them in order.
- `AnswerOption`: One option of a question; pressing it is answering.
- `AnswerGroup`: Runs the options, tries and order of a question: listen again, hint, answer.
- `FeedbackBar`: The bar that comes from the bottom after an answer: says the result and shows the next step.
- `HintButton`: A free hint after the second try that tells the child where to look.
- `LessonProgress`: Shows with a bar and a number which question of the lesson this is.

### Sound and speech

- `AudioButton`: A big button that plays a word or a sentence.
- `SpeakButton`: A big microphone button that listens to the child speak.
- `Waveform`: Bars that show sound is going on.

### Games

- `WordCard`: The card of a word, the same in every game: drawing on top, word below.
- `FlashCard`: A big word card that turns when pressed: drawing and word in front, meaning or example behind.
- `MemoryTile`: A tile of the memory game: closed, turns when pressed, stays green when its pair is found.
- `MatchPair`: A matching game: first the drawing on the left, then the word on the right.
- `LetterTile`: A tile with one letter; pressed, it goes to its place in the word.
- `SpellRow`: A spelling game: the child hears a word and builds it from letters.
- `HiddenObject`: A game where the child finds the named object in a city scene.
- `GameCard`: A card for choosing a game: one-color surface, paw print and the name of the game.

### Journey

- `SkillProgress`: Shows the four skills of a city with the four fingers of the paw.
- `Stamp`: The stamp of a finished city, or the place of a stamp not pressed yet.
- `PassportPage`: A page of the passport: pressed stamps and the places of the next cities.
- `StampPress`: The child presses the stamp of a finished city: picks a place, holds, lets go. Every press leaves a good print.
- `JourneyMap`: The road between cities: visited cities, where the child is, and the next stop.
- `CityWindow`: A window where four cities show through the fingers of a giant paw.
- `VisitedDays`: Shows the seven days of this week with prints, and the total days in words.
- `InkCounter`: Counts the ink drops collected from tasks.
- `TaskStars`: Shows how many of four stars a finished task got.

### Tofy

- `CharacterStage`: The stage of Tofy: plays one of his motions once, in the right place.
- `SpeechBubble`: The warm box, without a tail, that carries what Tofy says.
- `Celebration`: A full-screen moment that plays once when a task or a city is finished.
- `ScreenTransition`: Brings the new screen by sliding it like a passport page. Also opens the app from its cover and ends the day.

### States

- `LoadingState`: Four fingers that fill in turn while a whole screen is on its way.
- `OfflineState`: Says that there is no connection or that a page did not open, blames no one and offers to try again.
- `DayDone`: The night screen at the end of the day that makes closing the app a good ending.
- `ParentGate`: Asks a short multiplication before entering a place for adults.
- `AppOpening`: The first second of the app: the paw prints itself, the name comes, one short sound; pressing skips it.
- `SoundWelcome`: Asks once, at the first start, whether the app should make sounds, after playing an example.

### Reports

- `ReportCard`: Tells a parent or a teacher about one subject and ends with one thing to do. Adult screens only.
- `ReportBars`: Horizontal bars or countable squares that compare a few numbers and bring out the largest; rows can be pressed for details. Adult screens only.
- `ChildRow`: The row of one child in a list: name and the last thing they did. Adult screens only.
- `ActivityRow`: The row of one finished job: what, when and its result in words. Adult screens only.
<!-- ds:end -->

Pairs that are often mixed up:

- Answer to a question: `AnswerGroup`, not `RadioGroup`. `RadioGroup` is for settings and forms.
- After an answer: `FeedbackBar`, not `Toast` or `Alert`. End of a task: `Celebration`. End of the day: `DayDone`.
- Whole screen is loading: `LoadingState`. One part is loading: `Spinner`. Layout is known: `Skeleton`.
- Progress in a lesson: `LessonProgress`. The four skills of a city: `SkillProgress`. A file: `ProgressBar`.
- A word: `AudioButton`. A story: `AudioPlayer`.
- Applies at once: `Switch`. Applies when saved: `Checkbox`.
- News that something is done: `Toast`. A situation inside the page: `Alert`. Something about the whole screen: `Banner`.
- A decision: `Dialog`. A list or a choice tied to this screen: `Sheet`.

Hooks with the logic already written, exported by both libraries. Also `useAudio`, `useAtLeast`, `useEffects`, `useReducedMotion` and `useApp`; `useScope` only in React, `useTokens` only in React Native:

<!-- ds:begin hooks -->
`useAnswerFlow`, `useAudioPlayer`, `useCelebration`, `useDayDone`, `useDisclosure`, `useFileUpload`, `useForm`, `useFormError`, `useHiddenObjects`, `useJourney`, `useLoadingDelay`, `useMatchPairs`, `useMemoryGame`, `useMessages`, `useMoment`, `usePagination`, `useReorder`, `useSelection`, `useSkillProgress`, `useSoundSettings`, `useSpeaking`, `useSpeech`, `useSpell`, `useSpokenPart`, `useStepper`, `useStopwatch`.
<!-- ds:end -->

## Never

Child safety:

- No lives, hearts, countdown, lost streak, ranking or comparison. Nothing a child earned is taken back.
- Never reveal the right option after the first miss. The order is: listen again, hint, answer.
- Never ask a child for a name, school, address, phone or photo. `FileUpload`, external links and account deletion are for adults only.
- Store, external links and settings stand behind `ParentGate`.
- Do not ask "Are you sure?" when a child leaves. Show no lock icon and do not call anything "missing".

Look:

- No gradient, shadow, glow, glass, blur, outlined drawing or puffy button. Show height with surface color.
- No raw color, size, duration, easing or font. Everything comes from tokens.
- Red is `danger` and only adults see it: deleting, a failed save, an invalid field. Always with an icon and words, at most one filled red button on a screen, and the button names what it deletes ("Delete class 4B"). A child's miss is `not-yet`, in yellow. The coral tone is not an error color.
- White text only on passport purple and night train. Never on green or yellow.
- At most one bright yellow area and one primary button on a screen.
- Do not redraw or recolor Tofy, the logo, stamps or scenes.
- No emoji in place of icons. Icons come from `@tofygo/icons`.

Code and words:

- Write `TofyGo` for the app and `Tofy` for the bear. Never `TOFYGO` or `TOFY Go!`.
- The name of the exam never appears on a child screen, in a code name or in a route.
- Animate only `transform` and `opacity`. In React Native use Reanimated, not `Animated`.
- Import from the package name. Do not import `@tofygo/core` or files inside `src`.
- No fake data, reviews or statistics. Mark sample data as sample.

## Check your work

Add the rules to the app once:

```js
// eslint.config.mjs
import tofygo from '@tofygo/lint';

export default [
  ...tofygo.configs.recommended,
  // Screens count as child screens. Name the adult folders:
  { files: ['src/parent/**'], rules: { 'tofygo/no-forbidden-copy': ['error', { audience: 'parent' }] } },
];
```

```js
// stylelint.config.mjs
export { recommended as default } from '@tofygo/lint/stylelint';
```

| Rule | Catches |
| --- | --- |
| `no-raw-value` | Hand-written color, size, duration, easing, font and stacking order |
| `known-token` | A `--tg-…` name that does not exist; suggests the closest |
| `no-forbidden-style` | Shadow, elevation, gradient, blur, glass, outlined text |
| `motion-properties` | Anything but `transform` and `opacity` moving; motion on the JavaScript thread |
| `no-forbidden-copy` | Words children never read, spelling of the name, long dash, emoji, long sentences |
| `no-deep-import` | Importing a file inside a package |
| `one-primary-button` | Two primary buttons on one screen |
| `one-emblem` | The giant paw print anywhere but once, on the cover of the app (warning) |
| `danger-button` | A red button that has no icon, does not name what it deletes, is an icon with no words, or is the second one on a screen |
| `prefer-component` | Bare HTML or React Native parts that have a TofyGo component (warning) |

If no token fits, write the reason on the same line or the line above: `// token-dışı: width of the map drawing`. An empty reason does not count. Shadows and gradients have no such exception in an app.

After every screen:

1. Run TypeScript, ESLint and Stylelint. Fix findings; do not turn rules off.
2. Look at the screen in light and dark, at 390 px and 1280 px, and with text at 200%.
3. Go through it with the keyboard and a screen reader.

The same rules run in the MCP server: `check_code` for a file, `check_copy` for a sentence. To connect it, install `@tofygo/mcp-server` and add:

```json
{ "mcpServers": { "tofygo": { "command": "npx", "args": ["--no-install", "tofygo-mcp"] } } }
```

# Part 2. Working in this repository

## Repository

Documents are Turkish; code, props and file names are English. Read [CLAUDE.md](CLAUDE.md) first, then `docs/BRIEF.md`, `docs/ilerleme.md` and `docs/decisions/`. How to write a component is in [docs/bilesen-yazimi.md](docs/bilesen-yazimi.md).

| Path | What it holds |
| --- | --- |
| `brands/tofygo` | Everything that is TofyGo: raw colors, fonts, corners, curves, logo, paw print, Tofy, stamps, sounds, own sentences |
| `packages/brand` | Reads and checks a brand folder, writes the generated half of the packages |
| `packages/tokens` | The only source of color, size, type, motion and sound values; raw values come from the brand |
| `packages/core` | Prop types, state machines and built-in messages; no interface |
| `packages/react`, `packages/react-native` | The two libraries, same names and props |
| `packages/icons`, `packages/motion`, `packages/art` | Icons, character motions, artwork; files come from the brand |
| `packages/player` | Plays the sound and the haptics of a moment on one clock, and the music; files come from the brand |
| `packages/lint` | ESLint, Stylelint and copy rules |
| `packages/mcp-server` | This system as an MCP server |
| `apps/docs`, `apps/docs-native` | Storybook for web, and for React Native in the browser |
| `docs/bilesen-matrisi.json` | The list of components: platforms, audience, sizes |

```bash
pnpm install                        # also builds every brand into the packages
pnpm marka                          # again after a change in brands/ or in the tokens
node scripts/check.ts Button Card   # every check for these components
pnpm lint                           # ESLint and Stylelint, no warnings allowed
pnpm ai                             # rewrites the generated parts below; --check only looks
```

- `pnpm ai` writes the blocks between `ds:begin` and `ds:end` in this file and in DESIGN.md, all of `llms.txt` and `llms-full.txt`, and `packages/mcp-server/generated/data.json`. Do not edit those by hand.
- Code in `packages/` is brand-free: names are `@ds/…`, `ds-…` and `--ds-…`, and no brand word appears there, not even in a comment. `scripts/pack.ts` writes the brand's own names into the published packages.
- `pnpm marka:yeni <name>` opens an empty brand and lists what is missing, in order. `pnpm marka:renk <name> brand=#1f6feb` derives the whole palette from one color, `marka:font` reads the font files, `marka:ciz` drafts the logo. `BRAND=<name>` selects a brand in any command.
- A new component needs one English line in `scripts/lib/ai-catalog.ts`.
- A component is one commit: code for both platforms, tests, stories and document together.
- Never write that a test passed if you did not run it.
