import { useState } from 'react';
import { AnswerGroup, FeedbackBar, LessonProgress, QuestionHeader, SafeAreaScreen, useAnswerFlow } from '@tofygo/react-native';

const options = [
  { value: 'cat', label: 'A cat' },
  { value: 'dog', label: 'A dog' },
  { value: 'bird', label: 'A bird' },
];
const questions = [
  { id: 'q1', title: 'Which one is a dog?', answer: 'dog', hint: 'It says woof.' },
  { id: 'q2', title: 'Which one can fly?', answer: 'bird', hint: 'It has two wings.' },
];

export default function QuestionScreen() {
  const [index, setIndex] = useState(0);
  const question = questions[index]!;
  const flow = useAnswerFlow({ questionId: question.id, answer: question.answer });

  // Doğru cevaptan sonra sıradaki soru gelir. "Henüz değil"de çocuk yeniden dener.
  const next = () => (flow.isFinished ? setIndex((index + 1) % questions.length) : flow.proceed());

  return (
    <SafeAreaScreen
      scroll
      footer={
        <FeedbackBar
          kind={flow.feedback}
          playKey={flow.attempts}
          hasAudio={false}
          message={flow.feedback === 'hint' ? question.hint : undefined}
          onAction={next}
        />
      }
    >
      <LessonProgress value={index + (flow.isFinished ? 1 : 0)} total={questions.length} />
      <QuestionHeader>{question.title}</QuestionHeader>
      <AnswerGroup label={question.title} options={options} flow={flow} />
    </SafeAreaScreen>
  );
}
