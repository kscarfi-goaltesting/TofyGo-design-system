/** `.storybook/data.ts` üretir: `links.ts`in çıktısı. */
declare module 'virtual:ds/links' {
  const links: import('./links-types.ts').Links;
  export default links;
}
