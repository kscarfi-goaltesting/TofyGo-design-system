import { nameOf, written } from './shared.js';

const inputs = /** @type {Record<string, string>} */ ({
  checkbox: 'Checkbox, or Switch when it applies right away',
  radio: 'RadioGroup, or AnswerGroup when it answers a question',
  range: 'Slider, or RangeSlider for two ends',
  search: 'SearchField',
  password: 'PasswordField',
  number: 'NumberInput',
  date: 'DatePicker',
  time: 'TimePicker',
  file: 'FileUpload (adult screens only; children never upload photos)',
  submit: 'Button',
  button: 'Button',
});
const html = /** @type {Record<string, string>} */ ({
  button: 'Button, IconButton when there is only an icon, or AnswerOption for an answer',
  a: 'Link, or ListItem with href for a row',
  select: 'Select, or SegmentedControl for two to four choices',
  textarea: 'Textarea',
  dialog: 'Dialog, or Sheet when it opens from the bottom',
  img: 'Image, or LearningImage in a question',
  p: 'Text',
  h1: 'Heading level={1}',
  h2: 'Heading level={2}',
  h3: 'Heading level={3}',
  h4: 'Heading level={4}',
  h5: 'Heading level={5}',
  h6: 'Heading level={6}',
  hr: 'Divider',
  table: 'Table',
  progress: 'ProgressBar, or LessonProgress in a lesson',
  details: 'Collapsible, or Accordion for several sections',
  fieldset: 'Fieldset',
  audio: 'AudioButton for a word, AudioPlayer for a story',
  video: 'VideoPlayer',
});
const native = /** @type {Record<string, string>} */ ({
  Pressable: 'Button, IconButton, Card or ListItem with onPress',
  TouchableOpacity: 'Button, IconButton, Card or ListItem with onPress',
  TouchableHighlight: 'Button, IconButton, Card or ListItem with onPress',
  TouchableWithoutFeedback: 'Button, IconButton, Card or ListItem with onPress',
  Button: 'Button from @tofygo/react-native',
  Text: 'Text or Heading from @tofygo/react-native',
  TextInput: 'TextField, Textarea or SearchField',
  Switch: 'Switch from @tofygo/react-native',
  Image: 'Image from @tofygo/react-native, or LearningImage in a question',
  Modal: 'Dialog or Sheet',
  Alert: 'Dialog for a decision, Toast for news',
  ActivityIndicator: 'Spinner, or LoadingPaws for a whole screen',
  SafeAreaView: 'SafeAreaScreen',
  RefreshControl: 'PullToRefresh (adult screens)',
  KeyboardAvoidingView: 'KeyboardAwareForm',
});
/** Başka ikon ve hareket kütüphaneleri. */
const packages = /** @type {[RegExp, string][]} */ ([
  [/^(?:lucide-react(?:-native)?|react-icons(?:\/.*)?|@expo\/vector-icons(?:\/.*)?|react-native-vector-icons(?:\/.*)?|@heroicons\/.*|phosphor-react(?:-native)?|@phosphor-icons\/.*|@mui\/icons-material(?:\/.*)?)$/, 'icons from @tofygo/icons: import { ListenIcon } from "@tofygo/icons"'],
  [/^(?:lottie-react|lottie-web|lottie-react-native|@lottiefiles\/.*)$/, 'TofyStage for Tofy, Celebration for the end of a task'],
  [/^(?:framer-motion|motion(?:\/.*)?|gsap|@react-spring\/.*|moti)$/, 'the motion that components already have, or a CSS transition with var(--tg-motion-…)'],
]);

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'suggestion',
    docs: { description: 'Çıplak öğe yerine TofyGo bileşeni kullanılır.' },
    messages: { found: '"{{ name }}" is bare. Use {{ component }}.' },
    schema: [],
  },
  create(context) {
    const say = (/** @type {any} */ node, /** @type {string} */ name, /** @type {string} */ component) => context.report({ node, messageId: 'found', data: { name, component } });
    return {
      JSXOpeningElement(/** @type {any} */ node) {
        const name = nameOf(node.name);
        if (name === 'input') {
          const type = written(node.parent, 'type') ?? 'text';
          if (type !== 'hidden') say(node, `<input type="${type}">`, inputs[type] ?? 'TextField');
        } else if (Object.hasOwn(html, name)) say(node, `<${name}>`, html[name]);
      },
      ImportDeclaration(/** @type {any} */ node) {
        const source = node.source.value;
        if (source === 'react-native') for (const item of node.specifiers) if (Object.hasOwn(native, item.imported?.name ?? '')) say(item, item.imported.name, native[item.imported.name]);
        const found = packages.find(([pattern]) => pattern.test(source));
        if (found) say(node, source, found[1]);
      },
    };
  },
};
