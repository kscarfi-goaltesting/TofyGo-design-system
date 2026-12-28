import { CharacterStage, QuestionHeader, SceneCard, Stack } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const listen = () => {};

export default {
  'no-clue': {
    do: (
      <Stack gap="sm">
        <SceneCard city="london" speaker="teen-with-ball" onListen={listen} size="md" />
        <QuestionHeader>What does he need?</QuestionHeader>
      </Stack>
    ),
    dont: (
      <Stack gap="sm">
        <SceneCard city="london" speaker="girl-with-umbrella" onListen={listen} size="md" />
        <QuestionHeader>What does she need?</QuestionHeader>
      </Stack>
    ),
  },
  'same-place': {
    do: (
      <Stack gap="sm">
        <SceneCard city="cairo" speaker="woman-at-market" size="md" />
        <SceneCard city="cairo" speaker="woman-at-market" size="md" />
      </Stack>
    ),
    dont: (
      <Stack gap="sm">
        <SceneCard city="cairo" speaker="woman-at-market" size="md" />
        <SceneCard city="tokyo" speaker="child-on-bicycle" size="md" />
      </Stack>
    ),
  },
  'one-button': {
    do: (
      <Stack gap="sm">
        <SceneCard city="lisbon" speaker="grandfather-reading" onListen={listen} size="md" />
        <QuestionHeader>What does he read?</QuestionHeader>
      </Stack>
    ),
    dont: (
      <Stack gap="sm">
        <SceneCard city="lisbon" speaker="grandfather-reading" onListen={listen} size="md" />
        <QuestionHeader onListen={listen}>What does he read?</QuestionHeader>
      </Stack>
    ),
  },
  'no-character': {
    do: <SceneCard city="rio" speaker="grandmother-with-flowers" onListen={listen} />,
    dont: (
      <Stack gap="sm">
        <SceneCard city="rio" speaker="grandmother-with-flowers" onListen={listen} />
        <CharacterStage motion="listen" size="sm" alt="" paused />
      </Stack>
    ),
  },
} satisfies RuleExamples;
