'use strict';
// Reanimated'ın çözücüsü, üstüne seçilen marka: `BRAND=acme pnpm test`. Test aynıdır, üretilen dosyalar o markadan okunur.
const reanimated = require('react-native-reanimated/jest/resolver.js');
const { brandFile, chosenBrand } = require('../../brand/build/choose.ts');

const brand = chosenBrand();
module.exports = (request, options) => {
  const file = reanimated(request, options);
  return brandFile(file, brand) ?? file;
};
