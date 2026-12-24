import { GamepadIcon, HelpIcon, HomeIcon, LockIcon, MyJourneyIcon, PassportIcon, SettingsIcon } from '@tofygo/icons';
import { NavigationBar } from '@tofygo/ui';
import type { RuleExamples } from '../../doc.ts';

const home = { id: 'home', label: 'Home', icon: HomeIcon };
const games = { id: 'games', label: 'Games', icon: GamepadIcon };
const passport = { id: 'passport', label: 'Passport', icon: PassportIcon };

export default {
  'same-weight': {
    do: <NavigationBar label="Main" items={[home, games, passport]} value="home" />,
    dont: <NavigationBar label="Main" items={[home, games, { id: 'help', label: 'Help', icon: HelpIcon }, { id: 'settings', label: 'Settings', icon: SettingsIcon }]} value="home" />,
  },
  'short-words': {
    do: <NavigationBar label="Main" items={[home, { id: 'journey', label: 'Journey', icon: MyJourneyIcon }, passport]} value="journey" />,
    dont: <NavigationBar label="Main" items={[home, { id: 'journey', label: 'All my trips', icon: MyJourneyIcon }, { ...passport, label: 'See my passport' }]} value="journey" />,
  },
  'notice-with-meaning': {
    do: <NavigationBar label="Main" items={[home, games, { ...passport, notice: 'New stamp' }]} value="home" />,
    dont: <NavigationBar label="Main" items={[{ ...home, notice: 'New' }, { ...games, notice: 'New' }, { ...passport, notice: 'New' }]} value="home" />,
  },
  'no-closed-door': {
    do: <NavigationBar label="Main" items={[home, games, passport]} value="games" />,
    dont: <NavigationBar label="Main" items={[home, games, { ...passport, label: 'Closed', icon: LockIcon }]} value="games" />,
  },
} satisfies RuleExamples;
