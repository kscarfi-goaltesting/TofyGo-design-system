/** Bütün markalar ve klasörlerinde ne olduğu: `.storybook/brand-facts.ts`. */
declare module 'virtual:ds/brands' {
  const brands: import('./brand-facts-types.ts').BrandFacts[];
  export default brands;
}
/** `.storybook/data.ts` üretir: `links.ts`in çıktısı. */
declare module 'virtual:ds/links' {
  const links: import('./links-types.ts').Links;
  export default links;
}
/** Seslerin tepe değerleri: `packages/brand/build/peaks.ts`. */
declare module 'virtual:ds/waves' {
  const waves: { span: number; steps: number; top: number; peaks: Record<string, string> };
  export default waves;
}
