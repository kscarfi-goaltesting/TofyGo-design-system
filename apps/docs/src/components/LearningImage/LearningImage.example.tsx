import { AnswerGroup, LearningImage, QuestionHeader, Stack } from '@tofygo/ui';

export default function Example({ onChoose }: { onChoose?: (value: string) => void }) {
  return (
    <Stack gap="md" align="stretch">
      <QuestionHeader>What do we need today?</QuestionHeader>
      <LearningImage word="umbrella" alt="Something for rainy days" size="md" />
      <AnswerGroup
        label="What do we need today?"
        options={[
          { value: 'umbrella', label: 'An umbrella' },
          { value: 'hat', label: 'A hat' },
        ]}
        onChoose={(value) => onChoose?.(value)}
      />
    </Stack>
  );
}
