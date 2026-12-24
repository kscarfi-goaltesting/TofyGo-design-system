// Testte klavyenin native modülü yoktur ve kitaplık yüklenirken durur. `index.ts` onu her testte yüklediği için
// jest bu klasördeki sahteyi kendiliğinden kullanır; sahteyi kitaplığın kendisi verir.
module.exports = require('react-native-keyboard-controller/jest');
