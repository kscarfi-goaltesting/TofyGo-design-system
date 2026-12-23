// Her örnek tek kez yazılır; bileşen kümesi (K) dışarıdan gelir. Radix ve React Aria aynı prop'larla çizilir.
import { useState } from "react";

export const sehirler = ["Ankara", "Çanakkale", "Iğdır", "Işık Köyü", "İstanbul", "İzmir", "Sivas", "Şişli", "Üsküdar"].map((label) => ({
  label, value: label.replace(/[İIı]/g, "i").toLowerCase().normalize("NFD").replace(/[^a-z]/g, ""),
}));
const metin = {
  tr: { ac: "Aç", baslik: "Örnek başlık", aciklama: "Örnek açıklama cümlesi.", sehir: "Şehir", secin: "Seçin", tarih: "Tarih", saat: "Saat", ses: "Ses düzeyi", aralik: "Yaş aralığı", bildirim: "Bildirim gönder", kaydedildi: "Kaydedildi", dugme: "Devam et", kosul: "Hatırla", dersler: "Dersler", etiket: "Etiketler", kod: "Doğrulama kodu", dosya: "Belge ekle", tablo: "Örnek öğrenci tablosu", ad: "Ad", puan: "Puan", hiz: "Hız", arac: "Araçlar", bicim: "Biçim", ipucu: "Örnek ipucu", secenek: "Seçenekler", sil: "Sil", kopyala: "Kopyala", tasi: "Taşı", hafta: "Hafta", ay: "Ay", yil: "Yıl", donem: "Dönem", arka: "Arka plandaki düğme", icerik: "Örnek panel metni." },
  en: { ac: "Open", baslik: "Sample title", aciklama: "Sample description.", sehir: "City", secin: "Choose", tarih: "Date", saat: "Time", ses: "Volume", aralik: "Age range", bildirim: "Send notifications", kaydedildi: "Saved", dugme: "Continue", kosul: "Remember", dersler: "Lessons", etiket: "Tags", kod: "Code", dosya: "Add a document", tablo: "Sample student table", ad: "Name", puan: "Score", hiz: "Speed", arac: "Tools", bicim: "Format", ipucu: "Sample tip", secenek: "Options", sil: "Delete", kopyala: "Copy", tasi: "Move", hafta: "Week", ay: "Month", yil: "Year", donem: "Period", arka: "Background button", icerik: "Sample panel text." },
};
// Basış olaylarının (React olayı ya da PressEvent) target alanı döngüseldir; yalnızca adını yaz.
const olay = (ad) => (deger) => (globalThis.__olaylar ??= []).push({ ad, deger: deger?.target ? (deger.pointerType ?? "olay") : JSON.parse(JSON.stringify(deger ?? null)) });
const paneller = (t) => [1, 2, 3].map((n) => ({ id: `p${n}`, title: `${t.baslik} ${n}`, label: `${t.baslik} ${n}`, content: `${t.icerik} ${n}` }));
const menu = (t) => [{ id: "kopyala", label: t.kopyala }, { id: "tasi", label: t.tasi }, { id: "sil", label: t.sil, disabled: true }];
const dersler = [{ value: "reading", label: "Reading" }, { value: "listening", label: "Listening" }, { value: "speaking", label: "Speaking" }, { value: "writing", label: "Writing" }];
// Örnek veri, gerçek kişi değildir.
const satirlar = [{ id: "1", ad: "Örnek İ", puan: 12 }, { id: "2", ad: "Örnek Ç", puan: 7 }, { id: "3", ad: "Örnek Z", puan: 30 }, { id: "4", ad: "Örnek I", puan: 21 }];

function BildirimDugmesi({ K, t }) {
  const goster = K.useToast();
  return <K.Button onPress={() => goster({ title: t.kaydedildi, description: t.aciklama })}>{t.bildirim}</K.Button>;
}
function KisaBildirim({ K, t }) {
  const goster = K.useToast();
  return <K.Button onPress={() => goster({ title: t.kaydedildi, description: t.aciklama, duration: 1200 })}>{t.bildirim}</K.Button>;
}
function Kontrollu({ K, t }) {
  const [acik, setAcik] = useState(false);
  return <><K.Button onPress={() => setAcik(true)}>{t.ac}</K.Button><K.Dialog title={t.baslik} description={t.aciklama} open={acik} onOpenChange={setAcik}><p>{t.icerik}</p></K.Dialog></>;
}

const ornekler = {
  Accordion: ({ K, t }) => <K.Accordion items={paneller(t)} onValueChange={olay("deger")} />,
  Button: ({ K, t }) => <K.Button onPress={olay("basis")}>{t.dugme}</K.Button>,
  Calendar: ({ K, t }) => <K.Calendar label={t.tarih} defaultValue="2026-12-15" min="2026-11-10" max="2027-02-20" onValueChange={olay("deger")} />,
  Checkbox: ({ K, t }) => <K.Checkbox label={t.kosul} onCheckedChange={olay("deger")} />,
  CheckboxGroup: ({ K, t }) => <K.CheckboxGroup label={t.dersler} options={dersler} defaultValue={["reading"]} onValueChange={olay("deger")} />,
  Combobox: ({ K, t }) => <K.Combobox label={t.sehir} options={sehirler} onValueChange={olay("deger")} />,
  ContextMenu: ({ K, t }) => <K.ContextMenu items={menu(t)} onAction={olay("eylem")}><button type="button" className="hedef">{t.icerik}</button></K.ContextMenu>,
  DatePicker: ({ K, t }) => <K.DatePicker label={t.tarih} defaultValue="2026-12-15" min="2026-11-10" max="2027-02-20" onValueChange={olay("deger")} />,
  Dialog: ({ K, t }) => <K.Dialog title={t.baslik} description={t.aciklama} trigger={<K.Button>{t.ac}</K.Button>} onOpenChange={olay("acik")}><K.TextField label={t.ad} /></K.Dialog>,
  DialogKontrollu: Kontrollu,
  DialogIcinde: ({ K, t }) => (
    <K.Dialog title={t.baslik} trigger={<K.Button>{t.ac}</K.Button>} onOpenChange={olay("dialog")}>
      <K.Select label={t.sehir} options={sehirler} placeholder={t.secin} onValueChange={olay("deger")} />
      <K.Popover label={t.secenek} trigger={<K.Button>{t.secenek}</K.Button>} onOpenChange={olay("popover")}><p>{t.icerik}</p><K.Button onPress={olay("ic")}>{t.dugme}</K.Button></K.Popover>
    </K.Dialog>
  ),
  DropdownMenu: ({ K, t }) => <K.DropdownMenu trigger={<K.Button>{t.secenek}</K.Button>} items={menu(t)} onAction={olay("eylem")} />,
  FileUpload: ({ K, t }) => <K.FileUpload label={t.dosya} accept="image/png,application/pdf" multiple onFilesChange={(l) => olay("dosya")(l.map((d) => d.name))} />,
  IconButton: ({ K, t }) => <K.IconButton label={t.dugme} icon="▶" onPress={olay("basis")} />,
  NumberInput: ({ K, t }) => <K.NumberInput label={t.hiz} defaultValue={3} min={0} max={10} step={0.5} onValueChange={olay("deger")} />,
  PinInput: ({ K, t }) => <K.PinInput label={t.kod} length={6} onValueChange={olay("deger")} onComplete={olay("tamam")} />,
  Popover: ({ K, t }) => <K.Popover label={t.secenek} trigger={<K.Button>{t.secenek}</K.Button>} onOpenChange={olay("acik")}><p>{t.icerik}</p><K.Button onPress={olay("ic")}>{t.dugme}</K.Button></K.Popover>,
  PopoverUzun: ({ K, t }) => (
    <K.Popover label={t.secenek} trigger={<K.Button>{t.secenek}</K.Button>}>
      <h2>{t.baslik}</h2>
      {Array.from({ length: 6 }, (_, i) => <p key={i}>{t.aciklama} {t.icerik} {t.aciklama}</p>)}
      <K.Button onPress={olay("ic")}>{t.dugme}</K.Button>
    </K.Popover>
  ),
  RadioGroup: ({ K, t }) => <K.RadioGroup label={t.dersler} options={dersler} defaultValue="listening" onValueChange={olay("deger")} />,
  RangeSlider: ({ K, t }) => <K.RangeSlider label={t.aralik} defaultValue={[20, 60]} onValueChange={olay("deger")} />,
  SegmentedControl: ({ K, t }) => <K.SegmentedControl label={t.donem} options={[{ value: "h", label: t.hafta }, { value: "a", label: t.ay }, { value: "y", label: t.yil }]} onValueChange={olay("deger")} />,
  Select: ({ K, t }) => <K.Select label={t.sehir} options={sehirler} placeholder={t.secin} onValueChange={olay("deger")} />,
  Sheet: ({ K, t }) => <K.Sheet title={t.baslik} trigger={<K.Button>{t.ac}</K.Button>} onOpenChange={olay("acik")}><p>{t.icerik}</p></K.Sheet>,
  // Yalnızca React Aria: parmakla sürüklenerek kapanan hazır tabaka. Radix'te karşılığı yoktur.
  SheetKaydirmali: ({ K, t }) => <K.SheetKaydirmali title={t.baslik} trigger={<K.Button>{t.ac}</K.Button>} onOpenChange={olay("acik")}><p>{t.icerik}</p></K.SheetKaydirmali>,
  Slider: ({ K, t }) => <K.Slider label={t.ses} defaultValue={50} onValueChange={olay("deger")} />,
  Switch: ({ K, t }) => <K.Switch label={t.ses} onCheckedChange={olay("deger")} />,
  Table: ({ K, t }) => <K.Table label={t.tablo} columns={[{ id: "ad", label: t.ad, sortable: true }, { id: "puan", label: t.puan, sortable: true }]} rows={satirlar} onSortChange={olay("sira")} onSelectedChange={olay("secim")} />,
  Tabs: ({ K, t }) => <K.Tabs label={t.dersler} items={paneller(t)} onValueChange={olay("deger")} />,
  TagInputToken: ({ K, t }) => <K.TagInputToken label={t.etiket} defaultValue={["Örnek 1", "Örnek 2"]} onValueChange={olay("deger")} />,
  TagInput: ({ K, t }) => <K.TagInput label={t.etiket} defaultValue={["Örnek 1", "Örnek 2"]} onValueChange={olay("deger")} />,
  TextField: ({ K, t }) => <K.TextField label={t.ad} hint={t.aciklama} onValueChange={olay("deger")} />,
  TimePicker: ({ K, t }) => <K.TimePicker label={t.saat} defaultValue="09:30" onValueChange={olay("deger")} />,
  Toast: ({ K, t }) => <K.ToastProvider><BildirimDugmesi K={K} t={t} /></K.ToastProvider>,
  ToastKisa: ({ K, t }) => <K.ToastProvider><KisaBildirim K={K} t={t} /></K.ToastProvider>,
  // Radix'in yazarak seçmesi için tek satırlık düzeltme: maddenin metni Türkçe küçük harfle verilir.
  SelectHarf: ({ K, t }) => <K.Select label={t.sehir} options={sehirler} placeholder={t.secin} onValueChange={olay("deger")} harfDili="tr" />,
  // React Aria'nın kendi süzgeci; Radix tarafında böyle bir süzgeç yoktur, bizimki kalır.
  ComboboxHazirSuzgec: ({ K, t }) => <K.Combobox label={t.sehir} options={sehirler} onValueChange={olay("deger")} filter={null} />,
  Toolbar: ({ K, t }) => <K.Toolbar label={t.arac} actions={menu(t).slice(0, 2)} toggles={{ label: t.bicim, items: [{ id: "k", label: "K" }, { id: "i", label: "I" }] }} onAction={olay("eylem")} onTogglesChange={olay("bicim")} />,
  Tooltip: ({ K, t }) => <K.Tooltip label={t.ipucu}><K.Button onPress={olay("basis")}>{t.dugme}</K.Button></K.Tooltip>,
};
export const adlar = Object.keys(ornekler);
export function Ornek({ ad, K, dil }) {
  const O = ornekler[ad];
  return <O K={K} t={metin[dil]} />;
}
