/** @param {string} a @param {string} b */
function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}
const parts = (/** @type {string} */ name) =>
  name
    .replace(/([a-z\d])([A-Z])/g, '$1-$2')
    .toLowerCase()
    .split(/[^\p{L}\d]+/u)
    .filter((part) => part && part !== 'tg');

/**
 * Yazılana en yakın adlar: ortak parçalar ve harf farkı birlikte sayılır. Hiçbiri benzemiyorsa boş döner.
 * @param {string} name
 * @param {Iterable<string>} candidates
 * @returns {string[]}
 */
export function nearest(name, candidates, count = 3) {
  const own = parts(name);
  const text = own.join('');
  return [...candidates]
    .map((candidate) => {
      const other = parts(candidate);
      const shared = own.filter((part) => other.includes(part)).length / Math.max(own.length, other.length, 1);
      const joined = other.join('');
      return { candidate, score: shared + 1 - distance(text, joined) / Math.max(text.length, joined.length, 1) };
    })
    .filter(({ score }) => score > 0.55)
    .sort((a, b) => b.score - a.score || a.candidate.length - b.candidate.length)
    .slice(0, count)
    .map(({ candidate }) => candidate);
}
