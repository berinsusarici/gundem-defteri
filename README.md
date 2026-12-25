# Gündem Defteri

Güncel haberleri tek yerde gösteren bir web sitesi. Kullanıcı haberleri kategoriye ve kaynağa göre süzebilir, beğendiğini defterine kaydedip üzerine kendi notunu yazabilir.

![Gündem Defteri ekran görüntüsü](docs/ekran-goruntusu.png)

**Canlı link:** `BURAYA_NETLIFY_LINKINI_YAZ`

## Özellikler

- TRT Haber, NTV, Anadolu Ajansı, Hürriyet, Habertürk ve BBC Türkçe'nin herkese açık akışlarından haber gösterme
- Gündem, Ekonomi, Dünya, Teknoloji ve Spor kategorileri
- Haberlerde arama ve kaynak seçme
- Haberi deftere kaydetme ve not yazma
- Okunan haberleri işaretleme
- Canlı kaynaklara ulaşılamazsa arşivdeki haberleri gösterme
- Görseli olmayan haberler için kategoriye göre çizilen ince çizgili resimler
- Mobil uyumlu, koyu ve sade görünüm

Kaydedilen haberler, notlar, okunanlar ve kaynak seçimi tarayıcının LocalStorage alanında tutulur.

## Kullanılan teknolojiler

- React ve Vite
- Saf CSS ve SVG
- LocalStorage
- Netlify Functions (haber akışlarını okumak için)
- fast-xml-parser (RSS/Atom verisini çözmek için)

## Kurulum

Node.js 22.12 veya üzeri bir sürüm önerilir. API anahtarı gerekmez.

```
npm install
npm run dev
```

Terminalde görünen adresi tarayıcıda aç. Testler için `npm test`, yayın sürümü için `npm run build`, haber kaynaklarının çalışıp çalışmadığını görmek için `npm run kaynaklar` kullanılır.

## Nasıl çalışıyor?

1. Site açılınca `/api/haberler` adresinden haber ister.
2. Netlify fonksiyonu RSS/Atom akışlarını okur, ortak bir biçime çevirir ve JSON olarak gönderir. Tarayıcı bu akışları CORS kuralı yüzünden doğrudan okuyamaz.
3. React gelen haberleri kategori, kaynak ve aramaya göre süzüp gösterir.

| Dosya | Görevi |
| --- | --- |
| `src/App.jsx` | Sayfa, sekmeler, filtreler ve defter |
| `src/components/Story.jsx` | Tek bir haber |
| `src/components/Artwork.jsx` | Görselsiz haberler için SVG çizimi |
| `src/lib/useStoredState.js` | LocalStorage'a kaydeden state |
| `src/lib/news.js` | Haberleri yükleme ve tarih biçimi |
| `server/feeds.js` | Haber kaynaklarının listesi |
| `server/check.js` | Haber kaynaklarını tek tek deneme |
| `server/parse.js` | RSS/Atom verisini çözme |
| `netlify/functions/haberler.mjs` | Haberleri veren fonksiyon |

## Yapay zekanın kullanımı

Geliştirmede Claude kullanıldı.

| Aşama | Nasıl kullanıldı |
| --- | --- |
| Planlama | Sitenin özelliklerini, ekranlarını ve veri modelini planladı |
| Geliştirme | React bileşenlerini, CSS'i ve haber okuyan fonksiyonu yazdı |
| Test ve hata ayıklama | Otomatik testleri yazdı, siteyi tarayıcıda deneyip görünüm hatalarını düzeltti |
| Dokümantasyon | README taslağını hazırladı |

**Benim yaptıklarım:** `BURAYA KENDİ KATKINI YAZ (fikir, denemeler, değişiklikler, yayına alma)`

Haberlerin hakları kaynaklarına aittir; site yalnızca başlık, kısa özet ve kaynağa bağlantı gösterir.
