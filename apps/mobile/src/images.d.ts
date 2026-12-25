/** Metro bir resmi `Image`'ın `source` değerine çevirir. Hikâyelerin resim dizini onu web'deki gibi yazı sayar. */
declare module '*.webp' {
  const source: string;
  export default source;
}

/** Metro ses dosyasına bir numara verir, `expo-audio` onu kaynak olarak alır. */
declare module '*.m4a' {
  const source: number;
  export default source;
}
