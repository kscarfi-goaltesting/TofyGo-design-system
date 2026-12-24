import { AnswerGroup, FeedbackBar, LessonProgress, Stack, Text, useAnswerFlow } from '@tofygo/react-native';

export default function QuestionScreen() {
  const flow = useAnswerFlow({ answer: 'dog', hasHint: true });

  return (
    <Stack gap="lg">
      <LessonProgress value={6} total={10} />
      <Text size="question">Which one is a dog?</Text>
      <AnswerGroup
        label="Which one is a dog?"
        flow={flow}
        options={[
          { value: 'cat', label: 'A cat' },
          { value: 'dog', label: 'A dog' },
          { value: 'bird', label: 'A bird' },
        ]}
      />
      <FeedbackBar kind={flow.feedback} playKey={flow.attempts} onAction={flow.proceed} />
    </Stack>
  );
}
