import { AnswerGroup, QuestionHeader, SceneCard, Stack } from '@ds/ui';

export default function Example({ onResult }: { onResult?: (isCorrect: boolean) => void }) {
  return (
    <Stack gap="md" align="stretch">
      <SceneCard city="cairo" speaker="woman-at-market" audio="/audio/at-the-market.mp3" />
      <QuestionHeader>What does she buy?</QuestionHeader>
      <AnswerGroup
        label="What does she buy?"
        options={[
          { value: 'dates', label: 'A bag of dates' },
          { value: 'scarf', label: 'A warm scarf' },
        ]}
        answer="dates"
        onResult={(_attempts, correct) => onResult?.(correct)}
      />
    </Stack>
  );
}
