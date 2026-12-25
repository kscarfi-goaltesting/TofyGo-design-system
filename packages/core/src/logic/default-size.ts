// scripts/index.ts yazar, elle değiştirme. Boyu değiştirmek için packages/tokens/tokens/semantic/audience.{child,adult}.json.
/** Boy verilmezse kitle belirler. */
export const defaultSize = {
  /** `size` verilmeyen NavigationBar ve SideNavigation. `default-size.navigation` */
  navigation: { child: 'lg', adult: 'md' },
} as const;
