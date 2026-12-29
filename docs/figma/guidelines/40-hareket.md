# Hareket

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
