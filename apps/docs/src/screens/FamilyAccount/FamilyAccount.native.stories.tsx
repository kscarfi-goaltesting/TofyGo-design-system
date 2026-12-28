import { KeyboardAwareForm } from '@ds/ui';
import type { Meta, StoryObj } from '../../story.ts';
import screen from './FamilyAccount.stories.tsx';
import { FamilyAccount } from './FamilyAccount.tsx';

const meta = {
  id: 'ekranlar-aile-hesabi',
  title: 'Ekranlar/Aile hesabı',
  component: FamilyAccount,
  args: { ...screen.args, body: KeyboardAwareForm },
  render: screen.render,
  parameters: screen.parameters,
} satisfies Meta<typeof FamilyAccount>;
export default meta;

/** Klavye açılınca yazılan alan onun üstüne kayar, başlık yerinde durur. */
export const WithKeyboard: StoryObj<typeof meta> = { args: { saved: { step: 1, draft: {} } } };
