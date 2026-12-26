import { checkCode } from '/home/user/tofygo-design-system/packages/lint/src/check.js';
const bad = `
import { Animated, Text, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Button } from '@tofygo/react/src/Button/Button.tsx';
import { Card } from '@tofygo/ui';
const purple = '#8350DA';
export function ToeflScreen({ on }) {
  return (
    <div style={{ padding: 24, color: 'red', boxShadow: '0 2px 4px #000', transition: 'height 300ms ease', background: 'var(--tg-fill-primry-default)' }}>
      <h1>Oops! Wrong answer!</h1>
      <p>You have {n} words to learn today before you can finally go to the city</p>
      <Button>Yes</Button>
      <Button variant="primary" label="Are you sure — really? 🎉">Go</Button>
      {on && <Button>Other</Button>}
      <input type="file" /><a href="/toefl/1">TOFYGO</a>
    </div>
  );
}
`;
console.log(await checkCode(bad));
console.log(await checkCode(`.a { padding: 24px; color: white; background: linear-gradient(red, blue); box-shadow: 0 1px 2px #000; transition: height 0.3s ease; }
@keyframes x { from { height: 0; opacity: 0 } }
@media (min-width: 600px) { .a { color: var(--tg-text-defalt); /* token-dışı: */
 margin: 5px; /* token-dışı: neden */ z-index: 999; } }`, { filename: 'a.css' }));
