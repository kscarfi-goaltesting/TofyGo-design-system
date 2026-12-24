import { useAnswerFlow } from '@tofygo/core';
import { AnswerGroup, HintButton, QuestionHeader, Stack } from '@tofygo/ui';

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
      {/* İpucu ikinci denemeden sonra gelir. */}
      {flow.attempts >= 2 && <HintButton hint="Look at the sky in the picture." />}
    </Stack>
  );
}
