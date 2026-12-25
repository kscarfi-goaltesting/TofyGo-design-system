// Ekranda yazan cümlelerin kuralları. ESLint kuralı, belge denetimi ve MCP sunucusu aynı listeyi kullanır.
import { language } from './brand.js';

const own = language.child ?? {};
/** Çocuğa denmeyenler. Kelime sınırıyla aranır. Sondakiler markanın kendi sözleridir. */
export const childWords = new RegExp(`\\b(${['wrong', 'lost', 'lose', 'fail(?:ed|ure)?', 'hurry', 'last chance', 'miss(?:ed)? you', 'genius', 'perfect', 'incorrect', 'error', 'oops', ...Object.keys(own)].join('|')})\\b`, 'i');
const childWordsTurkish = /(?<!\p{L})(yanlış|kaybettin|acele et|son şans|özledi[km]?|dahi|mükemmel)(?!\p{L})/iu;
/** Markanın adının yanlış yazılışları. Marka söylememişse aranmaz. */
export const brandSpelling = language.spelling ? new RegExp(language.spelling.wrong) : null;
export const longDash = /—|–/;
const sure = /\bare you sure\b|(?<!\p{L})emin misin/iu;
/** Metindeki resimli işaretler. ©, ® ve ™ yazıdır. */
const emoji = /(?![©®™])\p{Extended_Pictographic}|[✓✗★☆]/u;

/** Cümle başına en çok kelime. `adult`, hangi yetişkin olduğu bilinmeyen ekrandır. */
export const wordLimits = { child: 8, parent: 18, teacher: 22, adult: 22 };
/** @typedef {keyof typeof wordLimits} Audience */

export const countWords = (/** @type {string} */ text) => text.replace(/`[^`]*`/g, 'x').split(/\s+/).filter((word) => /[\p{L}\d]/u.test(word)).length;
export const sentences = (/** @type {string} */ text) => text.split(/(?<=[.!?…])\s+/).filter(Boolean);

const instead = /** @type {Record<string, string>} */ ({
  wrong: '"Not yet. Listen once more."',
  incorrect: '"Not yet. Listen once more."',
  error: 'what to do next: "Check your internet, then try again."',
  oops: 'what to do next: "Check your internet, then try again."',
  hurry: '"Take your time."',
  ...Object.fromEntries(Object.entries(own).map(([word, say]) => [word.toLowerCase(), say])),
});

/**
 * Bir metni yazı kurallarıyla okur.
 * @param {string} text
 * @param {{ audience?: Audience }} [options]
 * @returns {{ rule: 'word' | 'name' | 'sure' | 'dash' | 'exclamation' | 'emoji' | 'length', match: string, message: string }[]}
 */
export function checkCopy(text, { audience = 'child' } = {}) {
  /** @type {ReturnType<typeof checkCopy>} */
  const found = [];
  const child = audience === 'child';
  const word = child && (childWords.exec(text) ?? childWordsTurkish.exec(text));
  if (word) found.push({ rule: 'word', match: word[0], message: `Children never read "${word[0]}". Say ${instead[word[0].toLowerCase()] ?? 'what happens next, without blame, pressure or labels.'}` });
  const name = brandSpelling?.exec(text);
  if (name) found.push({ rule: 'name', match: name[0], message: `Write the name as ${language.spelling?.right}, not "${name[0]}".` });
  const asks = sure.exec(text);
  if (asks) found.push({ rule: 'sure', match: asks[0], message: child ? `Do not ask a child "${asks[0]}". Let them leave; progress stays where it is.` : `Replace "${asks[0]}" with a title that names the action: "Delete Class 4B?", with buttons "Delete class" and "Keep class".` });
  const dash = longDash.exec(text);
  if (dash) found.push({ rule: 'dash', match: dash[0], message: `Do not use the long dash "${dash[0]}". Write two sentences, or use a comma or a colon.` });
  if ((text.match(/!/g)?.length ?? 0) > 1) found.push({ rule: 'exclamation', match: '!', message: 'Use at most one exclamation mark on a screen.' });
  const picture = emoji.exec(text);
  if (picture) found.push({ rule: 'emoji', match: picture[0], message: `Replace "${picture[0]}" with an icon from @ds/icons, or remove it. Emoji are not icons here.` });
  for (const sentence of sentences(text)) {
    const words = countWords(sentence);
    if (words > wordLimits[audience]) found.push({ rule: 'length', match: sentence, message: `This sentence has ${words} words; the limit for ${audience} screens is ${wordLimits[audience]}. Split it: "${sentence.length > 60 ? `${sentence.slice(0, 60)}…` : sentence}"` });
  }
  return found;
}
