import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react';
import { InfoIcon, WifiOffIcon } from '@ds/icons';
import { Alert, AlertDialog, AppProvider, Banner, Button, ChildRow, Dialog, IconButton, List, ListItem, PageHeader, Popover, RadioGroup, SafeAreaScreen, Sheet, Stack, Text, ToastProvider, useToast } from '@ds/react';
import { timing } from '@ds/core';
import { useSayfaninTemasi } from '../duvar/tema.ts';
import type { Cevap } from './veri.ts';
import './sahne.css';

/** Telefonun içi: öğretmenin sınıf listesi. Kitap React kullanmaz; ekran bu yüzden kendi çerçevesindedir. */
export function Sahne() {
  return (
    <AppProvider theme={useSayfaninTemasi()} audience="adult">
      <ToastProvider>
        <Sinif />
      </ToastProvider>
    </AppProvider>
  );
}

const cocuklar = [
  { ad: 'Ada', is: 'The blue boat, today' },
  { ad: 'Arda', is: 'At the market, yesterday' },
  { ad: 'Bora', is: 'The school trip, yesterday' },
  { ad: 'Defne', is: 'The blue boat, yesterday' },
  { ad: 'Ece', is: 'At the market, 21 December' },
  { ad: 'Kerem', is: 'The school trip, 20 December' },
  { ad: 'Leyla', is: 'The blue boat, 20 December' },
  { ad: 'Mert', is: 'At the market, 19 December' },
];
const kelimeler = [
  ['suitcase', 'You put your clothes in it.'],
  ['ticket', 'You show it on the train.'],
  ['map', 'It shows the streets.'],
  ['bridge', 'You cross the water on it.'],
  ['museum', 'You see old things there.'],
  ['market', 'You buy bread and fruit there.'],
  ['ferry', 'It takes you over the sea.'],
  ['station', 'You wait for the train there.'],
] as const;

/** Ekran kitap sayfasının bir parçasıdır: açılan pencere odağı basılan satırdan çekmez. Ekrana girilince odağı kendi yönetir. */
function useOdakSayfada() {
  useLayoutEffect(() => {
    const { focus } = HTMLElement.prototype;
    HTMLElement.prototype.focus = function (...secim) {
      if (document.hasFocus()) focus.apply(this, secim);
    };
    return () => {
      HTMLElement.prototype.focus = focus;
    };
  }, []);
}

function Sinif() {
  useOdakSayfada();
  const toast = useToast();
  const [acik, setAcik] = useState<Cevap>();
  const [gun, setGun] = useState('monday');
  const sira = useRef(0);

  /** Açık olan önce kapanır, sıradaki onun yeri boşalınca gelir. */
  const goster = useEffectEvent((cevap: Cevap | null) => {
    clearTimeout(sira.current);
    toast.dismiss();
    setAcik(undefined);
    if (!cevap) return;
    sira.current = window.setTimeout(() => (cevap === 'toast' ? toast.show({ title: 'Report saved', tone: 'correct' }) : setAcik(cevap)), acik ? timing.close + 60 : 0);
  });
  useEffect(() => {
    const dinle = ({ data, origin }: MessageEvent) => origin === location.origin && data?.cevap !== undefined && goster(data.cevap);
    addEventListener('message', dinle);
    parent.postMessage({ sahne: 'hazir' }, location.origin);
    return () => removeEventListener('message', dinle);
  }, []);

  const kapat = () => setAcik(undefined);
  const durum = (cevap: Cevap) => ({ open: acik === cevap, onOpenChange: (open: boolean) => setAcik(open ? cevap : undefined) });
  return (
    <SafeAreaScreen className="on-cevaplar__sinif" banner={acik === 'banner' && <Banner icon={WifiOffIcon} title="No internet right now" description="Reports wait on this phone." onClose={kapat} />}>
      <Stack gap="sm" align="stretch">
        <PageHeader
          title="Class 4B"
          action={
            <Popover {...durum('popover')} title="Weekly report" trigger={<IconButton variant="secondary" icon={InfoIcon} label="About the weekly report" />}>
              <Text>It goes to the families every Monday.</Text>
            </Popover>
          }
        />
        {acik === 'alert' && (
          <Alert live title="The report is ready">
            It goes to the families on Monday.
          </Alert>
        )}
        <List label="Children" divided>
          {cocuklar.map(({ ad, is }, at) => (
            <ChildRow key={ad} name={ad} activity={is} avatar={{ color: ((at % 5) + 1) as 1 | 2 | 3 | 4 | 5 }} />
          ))}
        </List>
      </Stack>
      <Dialog
        {...durum('dialog')}
        title="Pick the report day"
        actions={
          <>
            <Button variant="secondary" size="md" onPress={kapat}>
              Cancel
            </Button>
            <Button size="md" onPress={kapat}>
              Save day
            </Button>
          </>
        }
      >
        <RadioGroup label="Day" hideLabel options={[{ value: 'monday', label: 'Every Monday' }, { value: 'friday', label: 'Every Friday' }]} value={gun} onChange={setGun} />
      </Dialog>
      <AlertDialog {...durum('alert-dialog')} title="Delete Class 4B?" description="Its reports are deleted too. This cannot be undone." confirmLabel="Delete class" cancelLabel="Keep class" onConfirm={kapat} />
      <Sheet {...durum('sheet')} title="New words" description="Class 4B learns these this week.">
        <List label="Words" divided>
          {kelimeler.map(([kelime, anlam]) => (
            <ListItem key={kelime} title={kelime} description={anlam} />
          ))}
        </List>
      </Sheet>
    </SafeAreaScreen>
  );
}
