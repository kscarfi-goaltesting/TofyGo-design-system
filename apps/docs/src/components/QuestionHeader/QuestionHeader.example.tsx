import { AnswerGroup, QuestionHeader, Stack } from '@tofygo/ui';

export default function Example({ onResult }: { onResult?: (isCorrect: boolean) => void }) {
  return (
    <Stack gap="md" align="stretch">
      <QuestionHeader audio="/audio/where-is-the-cat.mp3" position="Question 3 of 10">
        Where is the cat?
      </QuestionHeader>
      <AnswerGroup
        label="Where is the cat?"
        options={[
          { value: 'box', label: 'In the box' },
          { value: 'tree', label: 'In the tree' },
        ]}
        answer="tree"
        onResult={(_attempts, correct) => onResult?.(correct)}
      />
    </Stack>
  );
}
