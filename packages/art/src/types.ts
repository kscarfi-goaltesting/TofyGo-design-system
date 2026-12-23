/** SVG metni. Sayfaya yazılabilir ya da `svgToUrl` ile resim adresine çevrilir. */
export type SvgText = `<svg${string}`

/** Resim adresi. `<img src>` içine olduğu gibi konur. */
export type ImageUrl = `data:image/${string}`

/** Çizimin durduğu zemin: `dark` yalnızca Night Train için kullanılır. */
export type Surface = 'light' | 'dark'
