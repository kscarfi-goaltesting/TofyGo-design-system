interface Config {
  resolver: { assetExts: readonly string[] };
}

/** Metro'ya `.lottie` uzantısını tanıtır: `module.exports = withTofyMotion(getDefaultConfig(__dirname))`. */
export declare const withTofyMotion: <T extends object>(config: T & Partial<Config>) => T;
