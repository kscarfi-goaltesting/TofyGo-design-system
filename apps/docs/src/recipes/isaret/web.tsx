import { CheckCircleIcon } from '@tofygo/icons';
import { Icon } from '@tofygo/react';
import './web.css';

export default function Mark() {
  return (
    <span className="mark">
      <Icon icon={CheckCircleIcon} size="lg" tone="inherit" label="Done" />
    </span>
  );
}
