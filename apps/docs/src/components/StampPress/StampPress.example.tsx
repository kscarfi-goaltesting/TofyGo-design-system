import { useState } from 'react';
import { Button, StampPress, type StampMark } from '@ds/ui';

/** İz dört sayıdır: saklanır, sonra `PassportPage` içinde `mark` olarak verilir. */
export default function Example({ onNext = () => {} }: { onNext?: () => void }) {
  const [mark, setMark] = useState<StampMark>();
  return (
    <StampPress
      city="london"
      stamps={[
        { city: 'istanbul', stamped: true, note: '24 May' },
        { city: 'london', stamped: true, note: '2 June' },
        { city: 'tokyo', stamped: false },
      ]}
      value={mark}
      onStamp={setMark}
    >
      <Button fullWidth onPress={onNext}>
        Go to Tokyo
      </Button>
    </StampPress>
  );
}
