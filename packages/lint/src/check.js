// Düz metin hâlindeki kodu denetler. MCP sunucusu ve depo betikleri kullanır. Ağır araçlar ilk istekte yüklenir.

/** @typedef {{ rule: string, line: number, column: number, severity: 'error' | 'warning', message: string, match: string }} Finding */
/** @typedef {import('./words.js').Audience} Audience */

import { named } from './space.js';

/** Kuralın önündeki ad alanı. */
const before = /^[\w-]+\//;

/**
 * `system` bu deponun bileşen kaynağını, `recommended` uygulama kodunu okur.
 * @param {string} code
 * @param {{ filename?: string, audience?: Audience, preset?: 'recommended' | 'system' }} [options]
 * @returns {Promise<Finding[]>}
 */
export async function checkCode(code, { filename = 'Screen.tsx', audience = 'child', preset = 'recommended' } = {}) {
  const lines = code.split('\n');
  const slice = (/** @type {{ line: number, column: number, endLine?: number, endColumn?: number }} */ { line, column, endLine, endColumn }) =>
    lines[line - 1]?.slice(column - 1, endLine === line ? (endColumn ?? column) - 1 : undefined) ?? '';
  if (/\.(?:css|scss)$/.test(filename)) {
    const [{ default: stylelint }, configs] = await Promise.all([import('stylelint'), import('./stylelint.js')]);
    const { results } = await stylelint.lint({ code, config: configs[preset] });
    return (results[0]?.warnings ?? []).map((warning) => ({
      rule: warning.rule.replace(before, ''),
      line: warning.line,
      column: warning.column,
      severity: /** @type {Finding['severity']} */ (warning.severity === 'warning' ? 'warning' : 'error'),
      message: warning.text.replace(/ \([\w-]+\/[\w-]+\)$/, ''),
      match: slice(warning),
    })).sort((a, b) => a.line - b.line || a.column - b.column);
  }
  const [{ Linter }, configs] = await Promise.all([import('eslint'), import('./index.js')]);
  /** @type {import('eslint').Linter.RulesRecord} */
  const rules = named({ 'no-forbidden-copy': ['error', { audience }], ...(preset === 'system' ? { 'no-raw-value': ['error', { everywhere: true }] } : {}) });
  const messages = new Linter().verify(code, [...configs[preset], { files: ['**/*'], rules }], { filename });
  return messages.map((message) => ({
    rule: message.ruleId?.replace(before, '') ?? 'syntax',
    line: message.line,
    column: message.column,
    severity: /** @type {Finding['severity']} */ (message.severity === 1 ? 'warning' : 'error'),
    message: message.message.trim(),
    match: slice(message),
  }));
}
