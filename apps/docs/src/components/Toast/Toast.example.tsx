import { Button, ToastProvider, useToast } from '@tofygo/ui';

function SaveReport() {
  const toast = useToast();

  return (
    <Button variant="secondary" onPress={() => toast.show({ title: 'Report saved', tone: 'correct' })}>
      Save the report
    </Button>
  );
}

// ToastProvider uygulamanın kökünde, TofyProvider'ın içinde bir kez durur.
export default function Example() {
  return (
    <ToastProvider>
      <SaveReport />
    </ToastProvider>
  );
}
