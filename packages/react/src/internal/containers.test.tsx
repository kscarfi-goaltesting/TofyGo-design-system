import type { ReactNode } from 'react';
import { expect, it } from 'vitest';
import { render } from '../../test/render.tsx';
import { Alert } from '../Alert/Alert.tsx';
import { Banner } from '../Banner/Banner.tsx';
import { Card } from '../Card/Card.tsx';
import { DescriptionList } from '../DescriptionList/DescriptionList.tsx';
import { FeedbackBar } from '../FeedbackBar/FeedbackBar.tsx';
import { Grid } from '../Grid/Grid.tsx';
import { Stack } from '../Stack/Stack.tsx';
import { Surface } from '../Surface/Surface.tsx';

/*
 * Kap olan bileşen içeriğinden genişlik almaz, `contain-intrinsic-inline-size` ile bir varsayılan söyler.
 * O varsayılan ızgarada alt sınıra dönüşürse üç kart 390 px'lik ekranı 1500 px'e taşırır (başlangıç sayfasında yaşandı).
 */
const containers: Record<string, ReactNode> = {
  Surface: <Surface>Stamps</Surface>,
  Card: <Card>Stamps</Card>,
  Alert: <Alert title="Stamps" />,
  Banner: <Banner title="Stamps" />,
  DescriptionList: <DescriptionList items={[{ id: 'city', term: 'City', description: 'Istanbul' }]} />,
  FeedbackBar: <FeedbackBar kind="hint" title="Listen" onAction={() => {}} />,
};

const fits = (box: Element) => {
  const edge = box.getBoundingClientRect().left + 360;
  const parts = [...box.querySelectorAll('[class^="ds-"]')];
  // Bakılacak öğe yoksa denetim boşa geçer.
  expect(parts.length).toBeGreaterThan(0);
  return parts.filter((child) => child.getBoundingClientRect().right > edge + 0.5).map((child) => child.className);
};

it.each(Object.keys(containers))('%s ızgarada ve satırda yerine sığar', async (name) => {
  const { container } = await render(
    <>
      <div id="grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', inlineSize: 360 }}>
        {containers[name]}
        {containers[name]}
      </div>
      <div id="row" style={{ display: 'flex', inlineSize: 360 }}>
        {containers[name]}
        {containers[name]}
      </div>
    </>,
  );
  expect(fits(container.querySelector('#grid')!)).toEqual([]);
  expect(fits(container.querySelector('#row')!)).toEqual([]);
});

it.each(Object.keys(containers))('%s Grid ve Stack içinde sarmalansa da taşmaz', async (name) => {
  const { container } = await render(
    <div style={{ inlineSize: 360 }}>
      <Grid itemWidth="sm">
        <div>{containers[name]}</div>
        <div>{containers[name]}</div>
      </Grid>
      <Stack direction="horizontal">
        <div>{containers[name]}</div>
        <div>{containers[name]}</div>
      </Stack>
    </div>,
  );
  expect(fits(container.firstElementChild!.firstElementChild!)).toEqual([]);
});
