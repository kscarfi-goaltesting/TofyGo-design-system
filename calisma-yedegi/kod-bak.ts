import { momentCode, nativeSetup } from '/home/user/tofygo-design-system/apps/docs/src/doc/motion-code.ts';
for (const [name, what, tokens] of [['popover', 'Bağlı olduğu butondan büyür ve belirir.', ['motion.open', 'motion.fade']], ['select', 'Alandan büyüyerek açılır, ok yukarı döner.', ['motion.open', 'motion.fade']], ['carousel', 'Kart parmağı izler, bırakınca en yakın durağa oturur.', ['motion.open']]] as const) {
  const code = momentCode(name, { when: '', what, tokens: [...tokens] })!;
  console.log(`--- ${name}\n${code.web}\n\n${nativeSetup(code.native)}\n${code.native}\n`);
}
