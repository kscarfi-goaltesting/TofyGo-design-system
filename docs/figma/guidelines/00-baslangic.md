# TofyGo

## Feel

TofyGo is a journey through cities, made for children aged 8 and up. A bear named Tofy travels with the child, and every finished city leaves a stamp in a passport.

- **Everything comes from the paw print.** Soft pads, drop-shaped fingers, a slight tilt like a stamp. Do not invent other ornaments.
- **Four fingers are four skills, always in this order:** reading, listening, speaking, writing.
- **The paw print is a signature, not wallpaper.** It stands only where it does a job, and a screen gives it one job at a time.
- **Large, flat and warm.** Wide one-color surfaces, a large Tofy or a large drawing, thick headings, plain white cards. Not a dashboard of small boxes.
- **One thing at a time.** One main action, one highlight, one motion.
- **Calm while the child thinks.** Nothing moves and Tofy stays away until the answer is given.
- **Adults get the same language, quieter:** denser layout, no tilt, no character.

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
