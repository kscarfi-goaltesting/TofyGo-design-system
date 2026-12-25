import { CheckCircleIcon } from '@ds/icons';
import { Icon } from '@ds/react';
import './web.css';

export default function Mark() {
  return (
    <span className="mark">
      <Icon icon={CheckCircleIcon} size="lg" tone="inherit" label="Done" />
    </span>
  );
}
