// Cevabın açıldığı ekran: öğretmenin sınıf listesi. Yetişkin ekranıdır, karakter durmaz, silme kırmızıdır.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { InfoIcon, WifiOffIcon } from '@ds/icons';
import { Alert, AlertDialog, Banner, Button, ChildRow, Dialog, IconButton, List, ListItem, PageHeader, Popover, RadioGroup, SafeAreaScreen, Sheet, Stack, Text, ToastProvider, useToast } from '@ds/react';
import { timing } from '@ds/core';
import { host, show, useAsked } from '../cerceve.tsx';
import type { Choice } from './veri.ts';

const childrenInClass = [
  ['Ada', 'The blue boat, today'],
  ['Arda', 'At the market, yesterday'],
  ['Bora', 'The school trip, yesterday'],
  ['Defne', 'The blue boat, yesterday'],
  ['Ece', 'At the market, 21 December'],
  ['Kerem', 'The school trip, 20 December'],
  ['Leyla', 'The blue boat, 20 December'],
  ['Mert', 'At the market, 19 December'],
] as const;
const words = [
  ['suitcase', 'You put your clothes in it.'],
  ['ticket', 'You show it on the train.'],
  ['map', 'It shows the streets.'],
  ['bridge', 'You cross the water on it.'],
  ['museum', 'You see old things there.'],
  ['market', 'You buy bread and fruit there.'],
  ['ferry', 'It takes you over the sea.'],
  ['station', 'You wait for the train there.'],
] as const;

/** Ekran kitap sayfasının bir parçasıdır: açılan pencere odağı basılan butondan çekmez. Ekrana girilince odağı kendi yönetir. */
function useFocusStaysOutside() {
  useLayoutEffect(() => {
    const { focus } = HTMLElement.prototype;
    HTMLElement.prototype.focus = function (...options) {
      if (document.hasFocus()) focus.apply(this, options);
    };
    return () => {
      HTMLElement.prototype.focus = focus;
    };
  }, []);
}

function ClassScreen() {
  useFocusStaysOutside();
  const toast = useToast();
  const [open, setOpen] = useState<Choice['id']>();
  const [day, setDay] = useState('monday');
  const waiting = useRef(0);
  const shown = useRef(open);
  useEffect(() => void (shown.current = open), [open]);

  /** Açık olan önce kapanır, sıradaki onun yeri boşalınca gelir. */
  const { show: tell, dismiss } = toast;
  const answer = useCallback(
    (asked: string) => {
      const [id] = asked.split(':') as [Choice['id']];
      clearTimeout(waiting.current);
      dismiss();
      setOpen(undefined);
      // token-dışı: kapanan parçanın son karesinden sonra iki kare
      waiting.current = window.setTimeout(() => (id === 'toast' ? tell({ title: 'Report saved', tone: 'correct' }) : setOpen(id)), shown.current ? timing.close + 34 : 0);
    },
    [tell, dismiss],
  );
  useAsked('ac', answer);
  useEffect(() => {
    // İlk istek ekran çizildikten sonra gelir: açılan parça butonunun yerini bilir.
    if (host) waiting.current = window.setTimeout(answer, 0, host.dataset.ac!);
    return () => clearTimeout(waiting.current);
  }, [answer]);

  const close = () => setOpen(undefined);
  const part = (id: Choice['id']) => ({ open: open === id, onOpenChange: (next: boolean) => setOpen(next ? id : undefined) });
  return (
    <SafeAreaScreen className="sinif" banner={open === 'banner' && <Banner icon={WifiOffIcon} title="No internet right now" description="Reports wait on this phone." onClose={close} />}>
      <Stack gap="sm" align="stretch">
        <PageHeader
          title="Class 4B"
          action={
            <Popover {...part('popover')} title="Weekly report" trigger={<IconButton variant="secondary" icon={InfoIcon} label="About the weekly report" />}>
              <Text>It goes to the families every Monday.</Text>
            </Popover>
          }
        />
        {open === 'alert' && (
          <Alert live title="The report is ready">
            It goes to the families on Monday.
          </Alert>
        )}
        <List label="Children" divided>
          {childrenInClass.map(([name, activity], at) => (
            <ChildRow key={name} name={name} activity={activity} avatar={{ color: ((at % 5) + 1) as 1 | 2 | 3 | 4 | 5 }} />
          ))}
        </List>
      </Stack>
      <Dialog
        {...part('dialog')}
        title="Pick the report day"
        actions={
          <>
            <Button variant="secondary" size="md" onPress={close}>
              Cancel
            </Button>
            <Button size="md" onPress={close}>
              Save day
            </Button>
          </>
        }
      >
        <RadioGroup
          label="Day"
          hideLabel
          options={[
            { value: 'monday', label: 'Every Monday' },
            { value: 'friday', label: 'Every Friday' },
          ]}
          value={day}
          onChange={setDay}
        />
      </Dialog>
      <AlertDialog {...part('alert-dialog')} title="Delete Class 4B?" description="Its reports are deleted too. This cannot be undone." confirmLabel="Delete class" cancelLabel="Keep class" onConfirm={close} />
      <Sheet {...part('sheet')} title="New words" description="Class 4B learns these this week.">
        <List label="Words" divided>
          {words.map(([word, meaning]) => (
            <ListItem key={word} title={word} description={meaning} />
          ))}
        </List>
      </Sheet>
    </SafeAreaScreen>
  );
}
show(
  'adult',
  <ToastProvider>
    <ClassScreen />
  </ToastProvider>,
);
