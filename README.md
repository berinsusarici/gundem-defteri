# Gündem Defteri

Güncel haberleri tek yerde gösteren bir web sitesi. Kullanıcı haberleri kategoriye ve kaynağa göre süzebilir, beğendiğini defterine kaydedip üzerine kendi notunu yazabilir.

![Gündem Defteri ekran görüntüsü](docs/ekran-goruntusu.png)

**Canlı link:** https://gundem-defteri.netlify.app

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

## Projeyi nasıl geliştirdim?

Gündem Defteri'ni Web Geliştirme ve Yapay Zeka eğitiminin bitirme projesi olarak hazırladım. Amacım, güvendiğim haber kaynaklarını tek bir web sitesinde toplamaktı. Gündemi takip etmek isteyen biri normalde birçok haber sitesine ayrı ayrı girip vakit kaybediyor. Bu sitede farklı kaynakların haberleri aynı sayfada görülebiliyor, istenen haber deftere kaydedilip üzerine not yazılabiliyor.

Tasarımda koyu renkli ve sade bir görünüm tercih ettim.

Geliştirme boyunca yapay zeka asistanı olarak Claude'u kullandım.

### Benim yaptıklarım

- Projenin fikrini ve amacını belirledim: farklı haber kaynaklarını tek sitede toplamak.
- Koyu renkli ve sade tasarımı seçtim.
- Projeyi eğitim yönergesindeki maddelerle karşılaştırdım ve eksikleri adım adım tamamladım.
- Haber kaynaklarını yeterli bulmadım ve artırılmasını istedim. Böylece Hürriyet, Habertürk ve BBC Türkçe siteye eklendi.
- GitHub'da herkese açık bir depo oluşturup projeyi yükledim ve Netlify'da yayına aldım.

### Yapay zekayı nasıl kullandım?

| Aşama | Claude'dan nasıl yararlandım |
| --- | --- |
| Planlama | Sitenin özelliklerini, ekranlarını ve veri modelini Claude ile planladım |
| Geliştirme | React bileşenlerini, CSS'i ve haber okuyan fonksiyonu Claude'a yazdırdım |
| Kaynak ekleme | Yeni haber akışlarını Claude'a denettim; çalışanlar eklendi, aylardır güncellenmeyen Hürriyet Ekonomi akışı elendi |
| Test ve hata ayıklama | Otomatik testleri Claude'a yazdırdım; site tarayıcıda denendi ve BBC haberlerinin görsellerinin bulunamaması gibi hatalar düzeltildi |
| Dokümantasyon | README'yi Claude ile birlikte hazırladım |

Haberlerin hakları kaynaklarına aittir; site yalnızca başlık, kısa özet ve kaynağa bağlantı gösterir.
