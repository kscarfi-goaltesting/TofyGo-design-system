import { AnswerGroup, FeedbackBar, HintButton, QuestionHeader, Stack, useAnswerFlow } from '@tofygo/ui';

export default function Example() {
  const flow = useAnswerFlow({ answer: 'rainy' });
  return (
    <Stack gap="md" align="stretch">
      <QuestionHeader>How is the weather?</QuestionHeader>
      <AnswerGroup
        label="How is the weather?"
        flow={flow}
        options={[
          { value: 'sunny', label: 'It is sunny' },
          { value: 'rainy', label: 'It is rainy' },
          { value: 'snowy', label: 'It is snowy' },
        ]}
      />
      {/* İkinci denemeden sonra çubuk "Show a hint" der. Basınca çubuk kapanır, yerine ipucu gelir. */}
      {flow.isHintReady && !flow.feedback && <HintButton hint="Look at the sky in the picture." defaultOpen />}
      <FeedbackBar kind={flow.feedback} playKey={flow.attempts} hasAudio={false} onAction={flow.proceed} />
    </Stack>
  );
}
