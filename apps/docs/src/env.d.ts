/// <reference types="vite/client" />

/** Bu derlemenin markası ve bütün markalar: `.storybook/main.ts` yazar. */
declare const __BRAND__: string;
declare const __HOME__: string;
declare const __BRANDS__: readonly { id: string; name: string; description: string }[];

declare module 'virtual:ds/api' {
  import type { ComponentApi } from '../../../scripts/lib/api.ts';
  const api: Record<string, ComponentApi>;
  export default api;
}
declare module 'virtual:ds/arg-types' {
  interface ArgType { description: string; options?: string[]; type: { name: string; value?: unknown; required: boolean }; control: { type: string } | null; table: object }
  const types: Record<string, Record<string, ArgType>>;
  export default types;
}
declare module '*?code' {
  const code: import('./doc/data.ts').ExampleCode;
  export default code;
}
declare module '*?highlight' {
  const code: { text: string; html: string };
  export default code;
}
