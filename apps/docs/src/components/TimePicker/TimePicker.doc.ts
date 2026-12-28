import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Günün bir saati: elle yazılır ya da listeden seçilir.',
  when: ['Bir şeyin günün hangi saatinde olacağı sorulur: hatırlatma, rapor saati.', 'Kişi saati yazarak da listeden de seçebilsin istenir.'],
  whenNot: [
    { text: 'Süre sorulacaksa: 20 dakika sonra mola', use: 'NumberInput' },
    { text: 'Gün sorulacaksa', use: 'DatePicker' },
    { text: 'Sabah ve akşam gibi birkaç seçenek yetiyorsa', use: 'RadioGroup' },
  ],
  anatomy: {
    story: 'Open',
    parts: [
      { name: 'Ad', selector: '.ds-field__label', text: 'Saatin neyin saati olduğunu söyler.' },
      { name: 'Alan', selector: '.ds-time-picker__box .ds-field__control', text: 'Saat buraya yazılır.' },
      { name: 'Saat butonu', selector: '.ds-time-picker__box .ds-field-action', text: 'Listeyi açar.' },
      { name: 'Liste', selector: '.ds-time-picker__list', text: 'Seçili saat ortada durur ve onay işareti taşır.' },
      { name: 'Sil', selector: '.ds-time-picker__panel .ds-button', text: 'Yalnızca boş bırakılabilen alanda.' },
    ],
  },
  rules: [
    { id: 'not-duration', do: 'Süre dakika olarak soruluyor.', dont: 'Yirmi dakika "00:20" diye yazılıyor.', why: '"00:20" gece yarısını yirmi geçe demektir. Süre ile saat karışır.' },
    { id: 'say-limit', do: 'Cümle en erken saati yazıyor.', dont: 'Cümle yalnızca bu saatin olmadığını söylüyor.', why: 'Hangi saatin olacağını bilen kişi ikinci denemede bitirir.' },
    { id: 'say-what', do: 'Ad ve açıklama saatte ne olacağını söylüyor.', dont: 'Ad yalnızca "Time".', why: 'Bildirim izni veren veli ne zaman ve kaç kez yazacağımızı baştan görür.' },
  ],
  behavior: [
    { topic: 'Yazınca', text: 'Alandan çıkınca ya da Enter ile okur. "18:30", "18.30", "1830" ve "9" okunur.' },
    { topic: 'Hata hâli', text: 'Okunamayan yazı silinmez, yerinde kalır. Altında örnek bir saat yazar ve uygulamaya `null` gider.' },
    { topic: 'Form', text: 'Okunamayan saatle form gönderilmez. Tarayıcı altta yazan cümleyi söyler ve odağı alana getirir.' },
    { topic: 'Liste', text: 'Seçili saat ortada açılır. Seçim yoksa şu ana en yakın saat ortadadır. Alttaki satır yarım görünür: liste devam ediyor.' },
    { topic: 'Aralık', text: 'Liste yarım saatte birdir, `step` değiştirir. Aradaki saat yine yazılabilir.' },
    { topic: 'Dil', text: 'Her dilde 24 saat biçimindedir.' },
    { topic: 'Genişlik', text: 'Telefonda öbür alanlarla aynı yerde biter. 480 px’ten geniş kapta en çok 240 px olur.' },
    { topic: 'Dar pencere', text: 'Liste alttan gelen panelde açılır.' },
    { topic: 'Uzun metin', text: 'Yazılan saat kısadır, tek satırda kalır. Etiket ve mesaj alt satıra iner.' },
    { topic: 'Boş hâl', text: 'Alanda örnek biçim görünür: HH:MM. Uygulamaya `null` gider.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Liste açılınca', what: 'Panel alandan büyüyerek açılır. Dar pencerede alttan gelir.', tokens: ['motion.open', 'motion.sheet', 'motion.fade'] },
      { when: 'Saat seçilince', what: 'Panel geldiği yere döner.', tokens: ['motion.close'] },
      { when: 'Azaltılmış harekette', what: 'Panel yerinde belirir.', tokens: ['motion.reduced'] },
    ],
  },
  writing: {
    rules: ['Ad, saatte ne olacağını söyler.', 'Cümlede saat 24 saat biçiminde yazılır: 18:30.'],
    examples: [
      { audience: 'adult', good: 'Reminder time', bad: 'Time' },
      { audience: 'adult', good: 'Choose 08:00 or later.', bad: 'Invalid time.' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Önce alana, sonra saat butonuna gelir.' },
      { keys: 'Alt ve aşağı ok', does: 'Alandayken listeyi açar.' },
      { keys: 'Yukarı ve aşağı ok', does: 'Listede saatler arasında gezer.' },
      { keys: 'Home ve End', does: 'İlk ve son saate gider.' },
      { keys: 'Enter ya da Boşluk', does: 'Saati seçer ve listeyi kapatır.' },
      { keys: 'Esc', does: 'Seçmeden kapatır, odak butona döner.' },
    ],
    says: ['Reminder, edit text, 18:30', 'Open the list of times: Reminder, button', '18:30, option, selected'],
    notes: ['Listeye hiç girmeden yalnızca yazarak da doldurulur.'],
  },
  related: ['DatePicker', 'NumberInput', 'Select', 'Switch'],
} satisfies ComponentDoc;
