import { describe, expect, it } from 'vitest';
import {
  acceptNames,
  clampNumber,
  fileUpload,
  formatFileSize,
  formatNumberText,
  matchesAccept,
  nearestThumb,
  parseNumber,
  pinCells,
  pinText,
  roundLike,
  runMachine,
  selectionExtent,
  sliderRatio,
  sliderValue,
  snapNumber,
  sortPickedFiles,
  stepNumber,
  tagInput,
  toggleAll,
  toggleSelected,
  ratioOf,
  realLimit,
  realNumber,
  toggleOption,
} from '../src/logic/index.ts';

describe('sayı alanı', () => {
  it('Türkçede ondalık virgüldür, İngilizcede nokta', () => {
    expect(parseNumber('1,5', 'tr')).toBe(1.5);
    expect(parseNumber('1.5', 'en')).toBe(1.5);
    expect(parseNumber('1.234,5', 'tr')).toBe(1234.5);
    expect(parseNumber('1,234.5', 'en')).toBe(1234.5);
    expect(parseNumber('1.234', 'tr')).toBe(1234);
    expect(parseNumber('1,234', 'en')).toBe(1234);
  });

  it('öbür dilin ondalık işaretini de anlar', () => {
    expect(parseNumber('1.5', 'tr')).toBe(1.5);
    expect(parseNumber('1,5', 'en')).toBe(1.5);
  });

  it('eksi işaretini ve boşluğu okur, sayı olmayanı okumaz', () => {
    expect(parseNumber(' −3 ', 'tr')).toBe(-3);
    expect(parseNumber('1 234', 'tr')).toBe(1234);
    for (const text of ['', '-', ',', 'abc', '1,2,3', '12a', '1.2.3']) expect(parseNumber(text, 'tr'), text).toBeNull();
  });

  it('alanda dilin ondalık işaretiyle durur', () => {
    expect(formatNumberText(1.5, 'tr')).toBe('1,5');
    expect(formatNumberText(1234.5, 'en')).toBe('1234.5');
    expect(formatNumberText(null, 'tr')).toBe('');
  });

  it('adım atar, sınırda durur, kayan nokta artığı bırakmaz', () => {
    expect(stepNumber(5, 1, { min: 0, max: 60, step: 5 })).toBe(10);
    expect(stepNumber(60, 1, { min: 0, max: 60, step: 5 })).toBe(60);
    expect(stepNumber(0.2, 1, { step: 0.1 })).toBe(0.3);
    expect(stepNumber(0.3, -1, { step: 0.1 })).toBe(0.2);
    expect(roundLike(0.1 + 0.2, 0.1)).toBe(0.3);
  });

  it('arada kalan sayı en yakın adıma oturur, boş alan alt sınırdan başlar', () => {
    expect(stepNumber(7, 1, { min: 0, step: 5 })).toBe(10);
    expect(stepNumber(7, -1, { min: 0, step: 5 })).toBe(5);
    expect(stepNumber(null, 1, { min: 5, max: 60, step: 5 })).toBe(5);
    expect(stepNumber(null, 1)).toBe(0);
  });

  it('elle yazılanı sınıra ve adıma çeker', () => {
    expect(snapNumber(22, { min: 5, max: 60, step: 5 })).toBe(20);
    expect(snapNumber(99, { min: 5, max: 60, step: 5 })).toBe(60);
    expect(snapNumber(7.3)).toBe(7.3);
    expect(clampNumber(-1, { min: 0 })).toBe(0);
  });

  it('geçersiz sayı sınırda durur, oran hep 0 ile 1 arasındadır', () => {
    for (const wrong of [Number.NaN, Infinity, -Infinity, null as never]) {
      expect(clampNumber(wrong)).toBe(0);
      expect(ratioOf(wrong, 10), String(wrong)).toBeGreaterThanOrEqual(0);
      expect(ratioOf(3, wrong)).toBe(0);
      expect(realLimit(wrong)).toBeUndefined();
      expect(realNumber(wrong)).toBeUndefined();
    }
    expect(clampNumber(Number.NaN, { min: 5, max: 9 })).toBe(5);
    expect([ratioOf(5, 10), ratioOf(15, 10), ratioOf(-5, 10), ratioOf(4, 6, 2), ratioOf(3, 0), ratioOf(3, -4), ratioOf(2, 2, 2)]).toEqual([0.5, 1, 0, 0.5, 0, 0, 0]);
    expect([realNumber(-2), realLimit(-2), realLimit(0), realLimit(4)]).toEqual([-2, undefined, undefined, 4]);
  });
});

describe('kaydırıcı', () => {
  const limits = { min: 5, max: 60, step: 5 };

  it('yeri değere, değeri yere çevirir', () => {
    expect(sliderValue(0, limits)).toBe(5);
    expect(sliderValue(1, limits)).toBe(60);
    expect(sliderValue(0.5, limits)).toBe(35);
    expect(sliderRatio(60, limits)).toBe(1);
    expect(sliderRatio(5, limits)).toBe(0);
    expect(sliderRatio(3, { min: 3, max: 3 })).toBe(0);
  });

  it('basılan yere yakın topuzu seçer', () => {
    expect(nearestThumb([10, 30], 12)).toBe(0);
    expect(nearestThumb([10, 30], 29)).toBe(1);
    expect(nearestThumb([20, 20], 10)).toBe(0);
    expect(nearestThumb([20, 20], 40)).toBe(1);
  });
});

describe('kod alanı', () => {
  it('yapıştırılan kodu temizler', () => {
    expect(pinText('12-34 56', 6)).toBe('123456');
    expect(pinText('1234567', 6)).toBe('123456');
    expect(pinText('ab12', 4, 'letters')).toBe('AB12');
  });

  it('Türkçe klavyenin i harflerini I sayar', () => {
    expect(pinText('ıiİI', 4, 'letters')).toBe('IIII');
  });

  it('boş kutuyu ayırır', () => {
    expect(pinCells('12', 4)).toEqual(['1', '2', null, null]);
  });
});

describe('etiket alanı', () => {
  const field = tagInput({ max: 3 });

  it('virgül etiketi bitirir, yapıştırılan listeyi ayırır', () => {
    expect(runMachine(field, [{ type: 'write', text: 'cat,' }])).toEqual({ tags: ['cat'], text: '', news: { type: 'added', tags: ['cat'] } });
    expect(runMachine(field, [{ type: 'write', text: 'cat, dog;bird' }])).toMatchObject({ tags: ['cat', 'dog'], text: 'bird' });
  });

  it('aynı etiketi ikinci kez eklemez; büyük harf ve ı ayrımı saymaz', () => {
    const state = runMachine(field, [{ type: 'add', text: 'Işık' }, { type: 'add', text: 'ışık' }]);
    expect(state.tags).toEqual(['Işık']);
    expect(state.news).toEqual({ type: 'duplicate', tags: ['ışık'] });
  });

  it('sığmayan etiket yazılı kalır', () => {
    const state = runMachine(field, [{ type: 'add', text: 'a,b,c' }, { type: 'write', text: 'd' }, { type: 'add' }]);
    expect(state).toEqual({ tags: ['a', 'b', 'c'], text: 'd', news: { type: 'full', tags: ['d'] } });
  });

  it('geri tuşu yalnızca alan boşken son etiketi kaldırır', () => {
    const typing = runMachine(field, [{ type: 'add', text: 'a,b' }, { type: 'write', text: 'x' }]);
    expect(field.reduce(typing, { type: 'back' })).toBe(typing);
    const empty = runMachine(field, [{ type: 'add', text: 'a,b' }, { type: 'back' }]);
    expect(empty).toMatchObject({ tags: ['a'], news: { type: 'removed', tags: ['b'] } });
    expect(field.reduce(field.initial, { type: 'back' })).toBe(field.initial);
  });

  it('boşluktan etiket çıkmaz', () => {
    expect(runMachine(field, [{ type: 'add', text: '  ' }]).tags).toEqual([]);
  });

  it('sınırı aşan listenin sığmayan bütün parçaları yazılı kalır', () => {
    expect(runMachine(field, [{ type: 'write', text: 'a,b,c,d, e,f' }])).toMatchObject({ tags: ['a', 'b', 'c'], text: 'd, e, f' });
    expect(runMachine(field, [{ type: 'add', text: 'a,b,c,d,e' }])).toMatchObject({ tags: ['a', 'b', 'c'], text: 'd, e' });
  });
});

describe('dosya yükleme', () => {
  const pdf = { name: 'class.PDF', bytes: 2000, mimeType: 'application/pdf' };

  it('türü uzantıdan ya da türden tanır', () => {
    expect(matchesAccept(pdf, ['.pdf'])).toBe(true);
    expect(matchesAccept({ name: 'photo', mimeType: 'image/png' }, ['image/*'])).toBe(true);
    expect(matchesAccept({ name: 'list.csv' }, ['.pdf', 'image/*'])).toBe(false);
    expect(matchesAccept({ name: 'list.csv' })).toBe(true);
    expect(acceptNames(['application/pdf', '.pdf', '.csv', 'image/*'])).toEqual(['PDF', 'CSV', 'image']);
  });

  it('alınmayanı nedeniyle ayırır', () => {
    const files = [pdf, { name: 'a.txt', bytes: 10 }, { name: 'empty.pdf', bytes: 0 }, { name: 'big.pdf', bytes: 9000 }, { name: 'b.pdf', bytes: 10 }];
    const { accepted, refused } = sortPickedFiles(files, { accept: ['.pdf'], maxBytes: 5000, maxFiles: 1 });
    expect(accepted.map((file) => file.name)).toEqual(['class.PDF']);
    expect(refused.map(({ file, issue }) => [file.name, issue])).toEqual([
      ['a.txt', 'type'],
      ['empty.pdf', 'empty'],
      ['big.pdf', 'size'],
      ['b.pdf', 'count'],
    ]);
  });

  it('boyu bilinmeyen dosyayı boyu yüzünden geri çevirmez', () => {
    expect(sortPickedFiles([{ name: 'a.pdf' }], { maxBytes: 1 }).accepted).toHaveLength(1);
  });

  it('ilerleme geri gitmez, yarıda kalan yeniden denenir', () => {
    const list = fileUpload();
    const state = runMachine(list, [{ type: 'add', files: [pdf] }, { type: 'progress', id: 'file-1', progress: 0.6 }, { type: 'progress', id: 'file-1', progress: 0.4 }]);
    expect(state.items[0]).toMatchObject({ state: 'loading', progress: 0.6 });
    const stopped = list.reduce(state, { type: 'stop', id: 'file-1', message: 'Try again.' });
    expect(stopped.items[0]).toMatchObject({ state: 'not-yet', message: 'Try again.' });
    expect(list.reduce(stopped, { type: 'progress', id: 'file-1', progress: 0.9 })).toBe(stopped);
    const again = list.reduce(stopped, { type: 'retry', id: 'file-1' });
    expect(again.items[0]).toMatchObject({ state: 'loading', progress: undefined, message: undefined });
    const done = list.reduce(again, { type: 'done', id: 'file-1' });
    expect(done.items[0]).toMatchObject({ state: 'done', progress: 1 });
    expect(list.reduce(done, { type: 'stop', id: 'file-1' })).toBe(done);
  });

  it('kaldırılan dosyanın kimliği yeniden kullanılmaz', () => {
    const list = fileUpload();
    const state = runMachine(list, [{ type: 'add', files: [pdf] }, { type: 'remove', id: 'file-1' }, { type: 'add', files: [pdf] }]);
    expect(state.items.map((item) => item.id)).toEqual(['file-2']);
    expect(list.reduce(state, { type: 'remove', id: 'file-1' })).toBe(state);
  });

  it('boyu dilin düzeninde yazar', () => {
    expect(formatFileSize(2_516_582, 'tr')).toBe('2,4\u00a0MB');
    expect(formatFileSize(2_516_582, 'en')).toBe('2.4\u00a0MB');
    expect(formatFileSize(10 * 1024 * 1024, 'tr')).toBe('10\u00a0MB');
    expect(formatFileSize(512, 'en')).toBe('512\u00a0B');
  });
});

describe('seçim', () => {
  it('tekli seçim yenisine geçer, çoklu seçim ekler', () => {
    expect(toggleSelected(['a'], 'b')).toEqual(['b']);
    expect(toggleSelected(['a'], 'b', { mode: 'multiple' })).toEqual(['a', 'b']);
    expect(toggleSelected(['a', 'b'], 'a', { mode: 'multiple' })).toEqual(['b']);
  });

  it('zorunlu seçim boş kalmaz', () => {
    const selected = ['a'];
    expect(toggleSelected(selected, 'a', { required: true })).toBe(selected);
    expect(toggleSelected(selected, 'a')).toEqual([]);
  });

  it('tümünü seç, listede olmayan seçimlere dokunmaz', () => {
    expect(selectionExtent(['a', 'b'], [])).toBe('none');
    expect(selectionExtent(['a', 'b'], ['a', 'z'])).toBe('some');
    expect(toggleAll(['a', 'b'], ['a', 'z'])).toEqual(['z', 'a', 'b']);
    expect(toggleAll(['a', 'b'], ['z', 'a', 'b'])).toEqual(['z']);
    expect(selectionExtent([], ['a'])).toBe('none');
  });

  it('listede olmayan seçim yerinde kalır, kalanı listenin sırasıyla gelir', () => {
    const options = [{ value: 'a' }, { value: 'b' }, { value: 'c' }];
    expect(toggleOption(options, ['z', 'c'], 'a')).toEqual(['z', 'a', 'c']);
    expect(toggleOption(options, ['z', 'c'], 'c')).toEqual(['z']);
  });
});
