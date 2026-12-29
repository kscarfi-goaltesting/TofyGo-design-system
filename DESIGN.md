# TofyGo design language

For tools that draw or write interfaces. Tables between `ds:begin` and `ds:end` come from the design tokens; do not copy values from anywhere else. How to write the code is in [AGENTS.md](AGENTS.md).

## Feel

TofyGo is a journey through cities, made for children aged 8 and up. A bear named Tofy travels with the child, and every finished city leaves a stamp in a passport.

- **Everything comes from the paw print.** Soft pads, drop-shaped fingers, a slight tilt like a stamp. Do not invent other ornaments.
- **Four fingers are four skills, always in this order:** reading, listening, speaking, writing.
- **The paw print is a signature, not wallpaper.** It stands only where it does a job, and a screen gives it one job at a time.
- **Large, flat and warm.** Wide one-color surfaces, a large Tofy or a large drawing, thick headings, plain white cards. Not a dashboard of small boxes.
- **One thing at a time.** One main action, one highlight, one motion.
- **Calm while the child thinks.** Nothing moves and Tofy stays away until the answer is given.
- **Adults get the same language, quieter:** denser layout, no tilt, no character.

## Color

Use roles, not color names. Each role changes by itself in dark mode and in high contrast; code never asks which mode is on.

Surfaces:

<!-- ds:begin color-surface -->
| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `surface.canvas` | `#f7f5ff` | `#241640` | Page background |
| `surface.default` | `#ffffff` | `#2f1d52` | Cards and sections |
| `surface.raised` | `#ffffff` | `#3a2462` | A part that stands on a card: answer option, input, feedback bar |
| `surface.lifted` | `#ffffff` | `#4a3175` | The part that stands up inside a sunken area: the choice in SegmentedControl |
| `surface.sunken` | `#efe8fb` | `#241640` | A sunken area inside a card |
| `surface.selected` | `#efe8fb` | `#4a3175` | Selected row or option |
| `surface.overlay` | `#ffffff` | `#3a2462` | Dialog, Sheet, Popover, Toast |
| `surface.record` | `#fff4e0` | `#3a2462` | Passport page and speech bubble |
| `surface.inverse` | `#3a2462` | `#f7f5ff` | Inverse background: Tooltip |
| `surface.media` | `#241640` | `#241640` | Behind a video |
| `scrim` | `#241640a3` | `#241640cc` | The cover behind an overlay |
<!-- ds:end -->

Text:

<!-- ds:begin color-text -->
| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `text.default` | `#3a2462` | `#f7f5ff` | All text |
| `text.soft` | `#5f5180` | `#d7cbf7` | Helper text |
| `text.link` | `#7345c4` | `#d7cbf7` | Links (underlined) and quiet buttons |
| `text.disabled` | `#5f5180` | `#b596e9` | Text of a disabled control; stays readable |
| `text.inverse` | `#ffffff` | `#3a2462` | Text on an inverse background |
| `text.on-primary` | `#ffffff` | `#3a2462` | On the primary button |
| `text.on-secondary` | `#3a2462` | `#f7f5ff` | On the secondary button |
| `text.on-accent` | `#3a2462` | `#3a2462` | On the accent button |
| `text.on-correct` | `#3a2462` | `#3a2462` | On correct green; never white |
| `text.on-not-yet` | `#3a2462` | `#3a2462` | On the not-yet fill; never white |
| `text.on-danger` | `#ffffff` | `#3a2462` | On the delete button |
| `text.on-media` | `#ffffff` | `#ffffff` | Controls on video and pictures |
<!-- ds:end -->

Fills:

<!-- ds:begin color-fill -->
| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `fill.primary.default` | `#8350da` | `#b596e9` | Primary button; one on a screen |
| `fill.primary.pressed` | `#7345c4` | `#a98ae0` | Primary button while pressed |
| `fill.secondary.default` | `#e3ddfc` | `#5b4386` | Secondary button |
| `fill.accent.default` | `#ffd966` | `#ffd966` | Accent button, only on the `brand` and `finale` tones |
| `fill.neutral.default` | `#efe8fb` | `#4a3175` | Badge, chip and icon button background |
| `fill.correct.default` | `#57b269` | `#57b269` | Correct answer and confirmation |
| `fill.correct.subtle` | `#c8f0d0` | `#c8f0d0` | Background of the correct option |
| `fill.not-yet.default` | `#ffd966` | `#ffd966` | Not yet; at most one area on a screen |
| `fill.not-yet.subtle` | `#ffecb3` | `#ffecb3` | Background of the not-yet option |
| `fill.info.default` | `#8350da` | `#b596e9` | Information |
| `fill.danger.default` | `#c62838` | `#ff8e93` | Delete; adult screens only, with a trash icon and a verb |
| `fill.disabled` | `#efe8fb` | `#3a2462` | Disabled control |
| `fill.progress.full` | `#8350da` | `#b596e9` | Filled bar, switch that is on, filled finger |
| `fill.progress.empty` | `#d7cbf7` | `#5b4386` | Empty part of a bar, switch that is off, empty finger |
| `fill.star.full` | `#3a2462` | `#ffd966` | Full star |
| `fill.star.empty` | `#d7cbf7` | `#5b4386` | Empty star: light lilac, not gray |
<!-- ds:end -->

Borders and icons:

<!-- ds:begin color-border -->
| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `border.control` | `#9c86cc` | `#876eba` | Answer option, input, quiet button |
| `border.selected` | `#8350da` | `#b596e9` | Selected control |
| `border.focus` | `#3a2462` | `#ffd966` | Focus ring |
| `border.correct` | `#2f6b3b` | `#57b269` | Correct result |
| `border.not-yet` | `#765e04` | `#ffd966` | Not-yet result |
| `border.divider` | `#d7cbf7` | `#5b4386` | Decorative line only |
| `border.overlay` | `#d7cbf7` | `#5b4386` | Edge of an overlay |
| `icon.default` | `#3a2462` | `#f7f5ff` | Icons beside text |
| `icon.soft` | `#5f5180` | `#d7cbf7` | Icons beside helper text |
| `icon.primary` | `#8350da` | `#b596e9` | Brand purple icon |
| `icon.correct` | `#2f6b3b` | `#57b269` | Correct mark |
| `icon.not-yet` | `#765e04` | `#ffd966` | Not-yet mark |
<!-- ds:end -->

Brand surfaces, used through `<Surface tone="…">` and `<SafeAreaScreen tone="…">`:

<!-- ds:begin color-tone -->
| Tone | Light | Dark | Use |
| --- | --- | --- | --- |
| `page` | `#f7f5ff` | `#241640` | Brand surface, very light |
| `calm` | `#e3ddfc` | `#2f1d52` | Loading screen |
| `welcome` | `#b596e9` | `#4a3175` | Welcome screen |
| `record` | `#fff4e0` | `#2f1d52` | Passport and empty screen |
| `notice` | `#ffecb3` | `#2f1d52` | Parent gate and offline screen |
| `success` | `#c8f0d0` | `#2f1d52` | Green surface |
| `play` | `#ffd4cc` | `#2f1d52` | Coral surface; decoration, never an error |
| `brand` | `#8350da` | `#7345c4` | Journey screen; parts inside it use dark mode |
| `finale` | `#3a2462` | `#3a2462` | First stamp and end of the day; parts inside it use dark mode |
| `accent` | `#ffd966` | `#ffd966` | The one highlighted area; parts inside it use light mode |
<!-- ds:end -->

- White text stands only on passport purple and night train. On green and yellow the text is dark.
- There is no gray or black. Red is `danger` and only adults see it: deleting and errors, always with an icon and words. A child's miss is `not-yet`, in yellow.
- Coral is decoration. It never means an error.
- Bright yellow (`fill.not-yet.default`, `fill.accent.default`, the `accent` tone) fills at most one area on a screen.
- Color never carries meaning alone. A state has an icon or a shape, a word and a color.
- `#CF8B5C` belongs to Tofy only.
- Drawings, stamps and Tofy keep their colors in dark mode; only the surface behind them changes.

## Type

Two typefaces. Baloo 2 is for screen titles, section titles and card names. Atkinson Hyperlegible Next is for everything else: questions, buttons, the word being taught, numbers.

<!-- ds:begin type -->
| Token | Child | Adult | Use |
| --- | --- | --- | --- |
| `type.display.narrow` | Baloo 2 700, 36/1.1 | Baloo 2 700, 36/1.1 | Screen title in a container narrower than `breakpoint.md` |
| `type.display.wide` | Baloo 2 700, 64/1.1 | Baloo 2 700, 36/1.1 | Screen title in a container of `breakpoint.md` or more |
| `type.title.narrow` | Baloo 2 700, 28/1.1 | Baloo 2 700, 28/1.1 | Section title in a narrow container |
| `type.title.wide` | Baloo 2 700, 44/1.1 | Baloo 2 700, 28/1.1 | Section title in a wide container |
| `type.card.narrow` | Baloo 2 700, 22/1.2 | Baloo 2 700, 22/1.2 | Card name in a narrow container |
| `type.card.wide` | Baloo 2 700, 28/1.2 | Baloo 2 700, 22/1.2 | Card name in a wide container |
| `type.question` | Atkinson Hyperlegible Next 700, 20/1.3 | Atkinson Hyperlegible Next 700, 18/1.3 | Question sentence |
| `type.word` | Atkinson Hyperlegible Next 700, 36/1.2 | Atkinson Hyperlegible Next 700, 36/1.2 | The word being taught |
| `type.body` | Atkinson Hyperlegible Next 400, 18/1.5 | Atkinson Hyperlegible Next 400, 18/1.5 | Body text |
| `type.body-strong` | Atkinson Hyperlegible Next 700, 18/1.5 | Atkinson Hyperlegible Next 700, 18/1.5 | Emphasis inside body text |
| `type.label` | Atkinson Hyperlegible Next 700, 18/1.3 | Atkinson Hyperlegible Next 700, 18/1.3 | Form label and row name |
| `type.helper` | Atkinson Hyperlegible Next 400, 15/1.4 | Atkinson Hyperlegible Next 400, 15/1.4 | Helper text; the smallest text |
| `type.helper-strong` | Atkinson Hyperlegible Next 700, 15/1.4 | Atkinson Hyperlegible Next 700, 15/1.4 | Badge and counter |
| `type.number` | Atkinson Hyperlegible Next 700, 28/1.2 | Atkinson Hyperlegible Next 700, 28/1.2 | Large number: keypad, report, counter |
| `type.control.lg` | Atkinson Hyperlegible Next 700, 20/1.2 | Atkinson Hyperlegible Next 700, 20/1.2 | Text on a large button |
| `type.control.md` | Atkinson Hyperlegible Next 700, 18/1.2 | Atkinson Hyperlegible Next 700, 18/1.2 | Text on a medium button |
<!-- ds:end -->

- Use `Heading` and `Text`; they choose the style. A value reads: typeface, weight, size in px, line height. In CSS a type token is a whole `font` value: `font: var(--tg-type-body)`.
- A heading is at most two lines. Text is never all capitals, and only links are underlined.
- Text grows to 200% without being cut.

## Spacing and size

<!-- ds:begin space -->
| Token | Value | Use |
| --- | --- | --- |
| `space.none` | 0 px | No gap |
| `space.xs` | 8 px | Icon and text, two small parts |
| `space.sm` | 16 px | Rows inside a card |
| `space.md` | 24 px | Padding of a card, screen edge on a phone |
| `space.lg` | 32 px | Between cards, screen edge on a tablet |
| `space.xl` | 48 px | Between sections |
| `space.2xl` | 64 px | Between sections on a wide screen |
<!-- ds:end -->

Controls share one height scale. A button, a field and a select of the same size are exactly equally tall.

<!-- ds:begin size -->
| Token | Value | Use |
| --- | --- | --- |
| `measure` | child 400 px, adult 680 px | Longest line of reading text |
| `size.control.xs` | 32 px | Adult screens only: tables and toolbars on desktop |
| `size.control.sm` | 40 px | Inside a card, side job |
| `size.control.md` | 48 px | Form fields |
| `size.control.lg` | 56 px | Main button of a child screen |
| `size.control.xl` | 64 px | Welcome and finish screens |
| `size.icon.sm` | 24 px | Small icon |
| `size.icon.md` | 32 px | Medium icon |
| `size.icon.lg` | 48 px | Large icon |
| `size.touch` | 48 px | Smallest touch area |
| `size.content.narrow` | 480 px | One-column form and question |
| `size.content.default` | 680 px | Reading column |
| `size.content.wide` | 1280 px | Panel |
<!-- ds:end -->

- A child screen uses `lg` for its main button. `xs` exists only on adult screens.
- `xs` and `sm` look small, but their touch area is still `size.touch`. Two touch targets stand at least `offset.touch` apart.
- Space is generous. When in doubt, choose the larger gap.

Corners and lines:

<!-- ds:begin shape -->
| Token | Value | Use |
| --- | --- | --- |
| `radius.card` | 24 px | Card corner |
| `radius.inner` | 16 px | A part inside a card |
| `radius.control.md` | 16 px | Corner of a medium control |
| `radius.control.lg` | 20 px | Corner of a large control |
| `radius.tag` | 9999 px | Chip, count, status tag |
| `radius.bar` | 9999 px | Progress bar, slider track, divider |
| `radius.full` | 9999 px | A part that stays a circle in every brand |
| `line-width.control` | 2 px | Input, answer option, quiet button |
| `line-width.selected` | 3 px | Selected, or with a result |
| `line-width.focus` | 4 px | Focus ring |
| `line-width.divider` | 2 px | Decorative line |
<!-- ds:end -->

## Layout and breakpoints

<!-- ds:begin breakpoint -->
| Token | Value | Use |
| --- | --- | --- |
| `breakpoint.sm` | 480 px | Large phone, or phone on its side |
| `breakpoint.md` | 600 px | Small tablet |
| `breakpoint.lg` | 840 px | Tablet and window |
| `breakpoint.xl` | 1280 px | Desktop |
<!-- ds:end -->

- A component looks at its container, not at the screen.
- Phone: one column, main action at the bottom. From `breakpoint.lg`: `SideNavigation` in place of `NavigationBar`.
- Nothing scrolls sideways at 320, 390, 600, 840, 1280 or 1920 px.
- Nothing is shown only on hover.

## Surfaces and the paw print

- Height is told with color: `surface.canvas`, then `surface.default`, then `surface.raised`. In dark mode a higher surface is lighter.
- No shadow, elevation, gradient, glow, glass or blur.
- The giant paw print belongs to the cover, the first Welcome screen: `<SafeAreaScreen tone="welcome" paw="bottom-right">`. Every other surface is plain.
- Anywhere else a paw does a job: the four skills, the road on the map, your place on the lesson bar, an empty stamp place, loading, a transition. One of these jobs on a screen.
- Parts that repeat (cards, rows, days, menu items) and adult screens never carry a paw.
- Inside `brand` and `finale` every part turns to dark mode by itself; inside `accent`, to light mode.
- Cards are plain and flat. Do not put a card inside a card; use a `Divider` or a gap.

## Icons

<!-- ds:begin icons -->
There are 227 icons in `@tofygo/icons`. Pass the icon itself, not its name: `<Icon icon={ListenIcon} />`.
<!-- ds:end -->

- Icons are solid shapes in one color, never smaller than `size.icon.sm`. No thin outline icons, no emoji.
- On a child screen an icon stands alone only for close, back and listen. Everything else has a word.
- No lock or key on a child screen.

## Motion

Everything lifts slowly, presses fast and leaves a trace, like a paw. Four curves:

<!-- ds:begin ease -->
| Token | Value | Use |
| --- | --- | --- |
| `ease.lift` | 0.3, 0, 0.2, 1 | Leaves the ground slowly |
| `ease.press` | 0.6, 0, 1, 0.6 | Presses fast |
| `ease.settle` | 0.2, 1.4, 0.4, 1 | Settles into place; position, rotation and size only |
| `ease.flow` | 0.45, 0, 0.2, 1 | Flows |
<!-- ds:end -->

Motion tokens carry their duration and curve together:

<!-- ds:begin motion -->
| Token | Value | Use |
| --- | --- | --- |
| `motion.press-in` | 60 ms press | A button goes down and gets one tone darker |
| `motion.press-out` | 180 ms settle | The button comes back |
| `motion.trace` | 180 ms flow | The tone of the pressed place fades slowly |
| `motion.state` | 100 ms lift | The color of a state appears |
| `motion.fade` | 150 ms lift | Something appears; an image loads |
| `motion.check` | 180 ms settle | Check mark and radio dot |
| `motion.toggle` | 240 ms settle | Knob of a switch |
| `motion.appear` | 280 ms flow | A bubble, hint or card slides into place |
| `motion.open` | 280 ms flow | A panel, list or bar opens |
| `motion.close` | 180 ms lift | A panel closes |
| `motion.sheet` | 360 ms flow | A bottom sheet opens |
| `motion.fold` | 360 ms flow | A filled card folds into one row |
| `motion.slide` | 280 ms flow | The selection mark slides; a letter or card travels over the others |
| `motion.land` | 120 ms settle | What travelled far presses into its place |
| `motion.screen` | 280 ms flow | The screen slides sideways like a passport page |
| `motion.progress` | 360 ms flow | A bar fills |
| `motion.flip` | 360 ms flow | A word card turns |
| `motion.reduced` | 150 ms lift | The one transition left when motion is reduced |
<!-- ds:end -->

Longest time for a moment:

<!-- ds:begin budget -->
| Token | Value | Use |
| --- | --- | --- |
| `budget.press` | 100 ms | A press |
| `budget.screen` | 280 ms | A screen change |
| `budget.icon` | 420 ms | One turn of an icon |
| `budget.correct` | 900 ms | The correct moment |
| `budget.not-yet` | 1500 ms | The not-yet moment |
| `budget.task-done` | 1900 ms | The end of a task |
| `budget.city-done` | 2800 ms | The end of a city |
<!-- ds:end -->

- Only `transform` and `opacity` move. `settle` overshoots, so it is never used for opacity.
- A touch cuts the motion short. The child never waits for an animation.
- After an answer: first the color, then the mark and the bar, last Tofy.
- One motion on a screen at a time. No shaking, no red flash, no confetti for every correct answer.
- With reduced motion the last frame appears; tokens do this by themselves.

## Tofy

Tofy is a bear who travels with the child. He comes only through `CharacterStage` and the components that already show him: `FeedbackBar`, `HintButton`, `SpeakButton`, `EmptyState`, `Celebration`, `DayDone`. Never draw him, stretch him or change his colors.

He stands: on the welcome screen, on an empty screen, in a hint, beside the microphone while the child speaks, after an answer, at the end of a task or a city, at the end of the day.

He does not stand: next to a question before it is answered, in reports, in errors and delete warnings, in legal text.

Tofy listens while the child speaks: his face does not show the answer. `SpeakButton` brings him when the recording starts and lets him go when the words are heard. The microphone does not move for him, and he stays away when there is no room.

He stands still, holding his map, on the child's full-size `OfflineState`, and with his suitcase on the child's full-size `LoadingState`. In a card and on adult screens an icon takes his place. He never looks sad there, and the sentence blames no one.

<!-- ds:begin character -->
| Motion | Length | What he does |
| --- | --- | --- |
| `hello` | 2200 ms | Tofy smiles and waves. |
| `peek-in` | 2000 ms | Tofy peeks over the edge. |
| `breathe` | 4000 ms, loops | Tofy stands and smiles. |
| `listen` | 2400 ms, loops | Tofy holds a paw to one ear. |
| `speak` | 2400 ms, loops | Tofy is talking, paws open. |
| `point` | 1900 ms | Tofy points to one side. |
| `correct` | 900 ms | Tofy smiles with joy. |
| `not-yet` | 1500 ms | Tofy holds out a paw, smiling. |
| `think` | 3200 ms, loops | Tofy thinks, paw on the chin. |
| `found` | 1500 ms | Tofy looks surprised and happy. |
| `stamp` | 1900 ms | Tofy presses a yellow paw print. |
| `high-five` | 1900 ms | Tofy holds up a paw to high-five. |
| `jump` | 2200 ms | Tofy jumps with both paws up. |
| `walk` | 960 ms, loops | Tofy is walking. |
| `pass-by` | 2400 ms | Tofy walks past, leaving paw prints. |
| `rest` | 4000 ms, loops | Tofy sits and rests, eyes closed. |
<!-- ds:end -->

- One Tofy on a screen, never smaller than 96 px. He is large: he fills the room the task leaves, and never pushes a question, an answer or the main button away.
- Tofy stands on the interface, not in a box: his feet on the edge of a bar, a card or a balloon, his head above it.
- Tofy never looks sad or angry. A child must not read their miss in his face.

## Sound

- Sounds are wood, paper, ink and the whistle of Tofy. Tofy does not say words.
- A component names a moment, such as `correct`; the player starts its sound and its vibration together, on the frame where the motion lands.
- Effects, vibration and music are three separate settings, and all three start off. The word being taught belongs to none of them.
- No effect plays while an English word is playing.
- Every sound also has something to see.

<!-- ds:begin sound -->
Names of the moments: `tap`, `press`, `select`, `back`, `switch-on`, `switch-off`, `step`, `hold`, `listen`, `danger`, `screen-change`, `notice`, `correct`, `not-yet`, `hint`, `your-turn`, `recorded`, `skill-reading`, `skill-listening`, `skill-speaking`, `skill-writing`, `ink`, `stamp`, `task-done`, `city-done`, `passport-open`, `card-flip`, `match`, `letter`, `object-found`, `character-hello`, `character-correct`, `character-not-yet`, `character-found`, `character-think`, `character-rest`, `character-jump`, `character-high-five`, `character-walk`, `app-open`, `signature`, `signature-short`.

The ones that can also be felt: `tap`, `press`, `select`, `back`, `switch-on`, `switch-off`, `step`, `hold`, `danger`, `correct`, `not-yet`, `your-turn`, `recorded`, `skill-reading`, `skill-listening`, `skill-speaking`, `skill-writing`, `stamp`, `task-done`, `city-done`, `card-flip`, `match`, `letter`, `object-found`.

The ones that have no sound: `step`, `hold`, `listen`, `danger`.
<!-- ds:end -->

## Writing

Child screens are in English. Parent and teacher screens are in Turkish or English.

<!-- ds:begin writing -->
| Reader | Longest sentence | Tone |
| --- | --- | --- |
| child | 8 words | A friend who shows the next step |
| parent | 18 words | Plain and calm: what happened, what to do |
| teacher | 22 words | Short and exact: a number and the next step |
<!-- ds:end -->

- After a miss say: "Not yet. Listen once more."
- A button names what will happen: "Listen again", "Next city". Not "OK" or "Submit".
- At most one exclamation mark on a screen. No long dash.
- Children never read: wrong, incorrect, lost, fail, error, oops, hurry, last chance, miss you, genius, perfect.
- Do not praise the child as a person. Say what they did: "You matched six words."
- For an adult, name the action instead of "Are you sure?": "Delete Class 4B?" with "Delete class" and "Keep class". Count what goes with it in a short list: "48 words", "6 reports".
- The app is TofyGo, the bear is Tofy.

## Accessibility

The floor is WCAG 2.2 AA. In addition:

- Touch targets are at least 48 × 48 px and 8 px apart.
- The smallest text is 15 px, body text is 18 px.
- Text at 200% does not overflow. Nothing flashes more than three times a second.
- Every control has a name; every sound has something to see.
- Arrow keys move focus between options and do not answer. Space, Enter or a touch answers.
- The alternative text of a question picture does not give away the answer.
- A state is still clear in gray and with protanopia, deuteranopia and tritanopia.

## Child safety

- No lives, hearts, countdown, lost streak, ranking or comparison.
- Nothing earned is taken back. Progress never goes backwards.
- After a miss: listen again, then a hint, then the answer. Never the answer first.
- Never collect a name, school, address, phone or photo from a child.
- Store, external links and settings are behind `ParentGate`.
- Leaving is always free. No "Are you sure?", no sad bear, no "come back tomorrow or lose it".
- What is not open yet is shown as the next stop. No lock, no "missing".

## Do and do not

| Do | Do not |
| --- | --- |
| One primary button, at the bottom | Two filled buttons side by side |
| A flat dusk surface with one paw print | A purple gradient with a soft shadow |
| "Not yet. Listen once more." with a yellow mark | A red cross and "Wrong!" |
| A finished city keeps its stamp | A seven-day streak that can be lost |
| `Spinner` with four fingers | A turning ring |
| A light lilac `Skeleton` that stands still | A shimmering skeleton |
| "3 of 10" beside the lesson bar | "30%" on a child screen |
| `ReportCard` with one next step for a parent | A chart wall with Tofy on it |

## Prompts

Ready requests for tools that build interfaces. Each one names the surface, the parts and the copy.

**Question screen.** Build a listening question for a child on a phone with TofyGo. Use `SafeAreaScreen`. At the top a close button and `LessonProgress` at 3 of 10. Then `QuestionHeader` with "Which one is a dog?" and three options in `AnswerGroup`, run by `useAnswerFlow`. `FeedbackBar` goes into the footer. No Tofy before the answer.

**Welcome screen.** Build the first screen on the `welcome` tone with the giant paw print at the bottom right. Tofy waves with `<CharacterStage motion="hello" />`. Heading: "Hello! I am Tofy." One primary button at the bottom: "Start".

**Empty passport.** Build a passport with no stamps on the `record` tone with `EmptyState`. Say "Your first stamp comes here." One button: "Open Istanbul".

**Parent report.** Build a weekly report inside `<AppProvider audience="adult">`. Use `PageHeader`, then the week in one plain sentence as a `Heading`, at most 60 characters and without a card. Below it a `Card` with `ReportBars` for the four skills, headed "14 tasks this week". End with one thing to do at home on a `notice` `Surface`. No Tofy, no stars, no comparison with other children. Mark the numbers as sample data.

**Class list.** Build a teacher screen for desktop with `SideNavigation`, `SearchField` and a `Table` of the class. In a narrow container the rows become cards. Deleting opens an `AlertDialog` that names the class; its red button says "Delete class 4B".
