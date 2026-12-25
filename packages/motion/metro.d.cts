interface Config {
  resolver: { assetExts: readonly string[] };
}

/** Metro'ya `.lottie` uzantısını tanıtır: `module.exports = withCharacterMotion(getDefaultConfig(__dirname))`. */
export declare const withCharacterMotion: <T extends object>(config: T & Partial<Config>) => T;
