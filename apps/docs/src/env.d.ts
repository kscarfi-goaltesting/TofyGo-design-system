/// <reference types="vite/client" />

declare module 'virtual:tofygo/api' {
  import type { ComponentApi } from '../../../scripts/lib/api.ts';
  const api: Record<string, ComponentApi>;
  export default api;
}
declare module 'virtual:tofygo/arg-types' {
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
