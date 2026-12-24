import { Accordion, Card } from '@tofygo/ui';

const questions = [
  { id: 'task', title: 'What is a task?', content: 'One small job. You read, listen, speak or write.' },
  { id: 'stamp', title: 'How do I get a stamp?', content: 'Fill the paw. Each city gives one stamp.' },
  { id: 'day', title: 'Can I stop early?', content: 'Yes. Tofy keeps your place.' },
];

export default function Example() {
  return (
    <Card>
      <Accordion items={questions} defaultValue={['task']} />
    </Card>
  );
}
