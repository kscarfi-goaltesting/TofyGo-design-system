export const cssName = (id: string): string => `--tg-${id.replace(/\./g, '-')}`;
/** `fill.not-yet.default` → `['fill', 'notYet', 'default']` */
export const jsPath = (id: string): string[] => id.split('.').map((part) => part.replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase()));
export const jsKey = (key: string): string => (/^[A-Za-z_$][\w$]*$/.test(key) ? key : JSON.stringify(key));
