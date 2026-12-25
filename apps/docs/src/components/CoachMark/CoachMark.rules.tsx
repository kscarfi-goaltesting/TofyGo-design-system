import { HomeIcon, ListenIcon, PassportIcon } from '@ds/icons';
import { Button, CoachMark, IconButton, OverlayPreview, Stack, Text, type CoachMarkProps } from '@ds/ui';
import type { RuleExamples } from '../../doc.ts';

const none = () => {};
const draw = (message: string, props: Partial<CoachMarkProps> = {}) => (
  <OverlayPreview>
    <CoachMark open onOpenChange={none} message={message} {...props}>
      {props.children ?? <IconButton icon={PassportIcon} label="Passport" variant="secondary" />}
    </CoachMark>
  </OverlayPreview>
);
const listen = <Button icon={ListenIcon}>Listen</Button>;

export default {
  'one-thing': {
    do: draw('Your stamps live here.'),
    dont: (
      <Stack gap="lg">
        {draw('Your stamps live here.')}
        {draw('Go home from here.', { children: <IconButton icon={HomeIcon} label="Home" variant="secondary" /> })}
      </Stack>
    ),
  },
  'not-the-answer': {
    do: draw('Tap here to listen.', { children: listen }),
    dont: (
      <Stack gap="md">
        <Text size="question">Which one is a cat?</Text>
        {draw('Look at this one.', {
          children: (
            <Button variant="secondary" fullWidth>
              Cat
            </Button>
          ),
        })}
        <Button variant="secondary" fullWidth>
          Dog
        </Button>
      </Stack>
    ),
  },
  'say-what-to-do': {
    do: draw('Tap here to listen.', { children: listen }),
    dont: draw('This is the audio button of the app.', { children: listen }),
  },
  'three-steps': {
    do: draw('Tap here to listen.', { children: listen, step: { index: 1, count: 2 }, onNext: none }),
    dont: draw('Tap here to listen.', { children: listen, step: { index: 1, count: 9 }, onNext: none }),
  },
} satisfies RuleExamples;
