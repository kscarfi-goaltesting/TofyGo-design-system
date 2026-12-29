---
description: "Kod yazan araçların sistemi doğru kullanması için hazırlanan dosyalar."
icon: robot
tone: calm
keywords:
  - "mcp"
  - "ai"
  - "llms.txt"
  - "agents.md"
---

# Yapay zekâ ile çalışmak

Bir araca “TofyGo gibi bir ekran yaz” demek yetmez. Kuralları ve gerçek prop’ları okuması gerekir. Bu dosyalar onun içindir.

<figure><img src=".gitbook/assets/sema/yapay-zeka/akis.svg" alt="Aynı kaynaktan kitap, AGENTS.md, DESIGN.md, llms.txt ve MCP sunucusu beslenir"></figure>

## Hangi dosya ne işe yarar

| Dosya | Yeri | Ne zaman |
| --- | --- | --- |
| `AGENTS.md` | Deponun kökü | Araç bu depoda ya da uygulamanızda kod yazarken |
| `DESIGN.md` | Deponun kökü | Ekran tasarlatırken: marka, renk ve metin kuralları |
| `llms.txt` | Kitap sitesinin kökü | Araç web’den okuyabiliyorsa: bütün sayfaların kısa listesi |
| `llms-full.txt` | Kitap sitesinin kökü | Tek dosyada bütün belge gerektiğinde |
| MCP sunucusu | `packages/mcp-server` | Araç soru sorabiliyorsa: bileşen, token ve ikon arar |

Bu sayfaların her biri düz Markdown olarak da yayınlanır. Adresin sonuna `.md` yazın.

{% code title="Aynı sayfa, iki biçim" %}
```text
https://kscarfi-goaltesting.github.io/TofyGo-design-system/bilesenler/button/
https://kscarfi-goaltesting.github.io/TofyGo-design-system/bilesenler/button.md
```
{% endcode %}

## İyi bir istek

{% columns %}
{% column width="50%" %}

{% hint style="success" %}
**Doğru.** Bileşenin adını, kitleyi ve kuralı söyleyin. “`AGENTS.md` dosyasını oku. Çocuk için bir dinleme sorusu yaz; `AnswerGroup` ve `FeedbackBar` kullan.”
{% endhint %}

{% endcolumn %}

{% column width="50%" %}

{% hint style="danger" %}
**Yanlış.** Yalnızca görünüşü tarif etmek. “Mor, tatlı bir quiz ekranı yap.”
{% endhint %}

{% endcolumn %}
{% endcolumns %}

**Neden?** Araç adını bilmediği bileşeni kendisi uydurur. Uydurduğu ekran ilk bakışta benzer, sonra dağılır.

## Çıkan kodu denetleyin

- Kodda ham renk, ölçü ya da süre var mı? Olmamalı.
- Ekranda tek ana buton var mı?
- Çocuğa yazılan cümle sekiz kelimeyi geçiyor mu?
- Klavyeyle ve %200 yazıyla denediniz mi?
