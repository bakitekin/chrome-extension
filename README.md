# X Tweet Filtre Paneli - Chrome Uzantısı

<p align="center">
  <strong>X/Twitter sayfasındaki tweetleri anahtar kelimelere göre filtreleyen ve siber suç tespiti yapan Chrome yan panel uzantısı.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Manifest-V3-blue" alt="Manifest V3" />
  <img src="https://img.shields.io/badge/Version-2.0.0-green" alt="Version" />
  <img src="https://img.shields.io/badge/Chrome-Extension-yellow" alt="Chrome Extension" />
  <img src="https://img.shields.io/badge/License-MIT-purple" alt="License" />
</p>

---

## Hakkında

**X Tweet Filtre Paneli**, X (eski adıyla Twitter) platformundaki tweetleri anahtar kelimeler ve konum bazlı filtreleyen bir Chrome uzantısıdır. Özellikle **siber suç tespiti**, **OSINT** ve **dijital delil toplama** amaçlı kullanılmak üzere tasarlanmıştır. 81 il bazında coğrafi filtreleme, 80+ hazır şablon ve gelişmiş tweet analiz özellikleri sunar.

## Özellikler

### Temel Özellikler
- **Anahtar Kelime Filtreleme** — Virgül veya yeni satır ile ayrılmış kelimelerle tweet filtreleme
- **Gerçek Zamanlı DOM Tarama** — Sayfadaki tweetleri otomatik algılama (MutationObserver)
- **Chrome Side Panel** — X/Twitter sayfasında yan panel olarak çalışır
- **Kelime Vurgulama** — Eşleşen kelimeler hem sayfada hem panelde renkli vurgulanır
- **Tweet'e Kaydırma** — Paneldeki tweet'e tıklayarak sayfada ilgili tweet'e otomatik kaydırma

### Konum Filtreleme
- **81 İl Desteği** — Türkiye'nin tüm illeri merkez koordinatları ve referans yarıçaplarıyla birlikte
- **Yarıçap Ayarı** — 25km, 50km, 100km, 200km, 500km, 800km seçenekleri
- **İl Arama** — Hızlı il arama kutusu
- **İl odaklı X araması** — X web aramasında sonuç kaybını azaltmak için il adı, Türkçe karakter varyasyonu ve hashtag birlikte aranır

> Not: X web aramasında `geocode` sorgusu birleşik kelime aramalarında sonuç vermeyebildiği için aktif arama il adı ve hashtag varyasyonlarıyla yapılır. Yarıçap alanı referans bilgisi olarak korunur. Profil konumu X gönderi kartında paylaşılmadığı için “il yerel akışı”, metninde il adı/hashtag geçen gönderileri ayrı gösterir.

### Siber Suç Tespit Şablonları (80+ Şablon)

| Kategori | Şablon Sayısı | Açıklama |
|----------|:---:|-----------|
| **Dolandırıcılık & Sahtecilik** | 8 | Oltalama, kripto tuzağı, hesap satışı, kolay para, sahte satış, telefon tuzağı, sahte yatırım, aşk tuzağı |
| **Siber Saldırılar** | 6 | Fidye yazılım, DDoS, veri sızıntısı, hack övünmesi, crack/malware, exploit/zafiyet |
| **Kimlik & Veri Hırsızlığı** | 5 | Veri sorgu hizmeti, toplu veri satışı, deepfake, kimlik/CC satışı, SIM swap |
| **Sosyal Medya Suçları** | 7 | Ölüm tehdidi, tehdit/zorbalık, hakaret, şantaj, sahte profil, dezenformasyon, organize troll |
| **Finansal Siber Suçlar** | 5 | Yasadışı bahis, para aklama, kripto aklama, sahte dekont, CC/kart hırsızlığı |
| **Uyuşturucu & Kaçak** | 8 | Kullanıcı ifadeleri, esrar/sentetik argo, kokain/eroin, hap/met, satış/dağıtım, madde tavsiye, sahte belge, kaçak ürün |
| **Silah Kaçakçılığı** | 8 | Tabanca, tüfek, mermi/mühimmat, kesici alet, patlayıcı, kaçakçılık organizasyonu, ev yapımı silah, silah gösteriş |
| **Müstehcenlik** | 10 | Cinsel küfür, teşhircilik, ifşa, cinsel içerik satışı, gizli çekim, fuhuş ilanı, cinsel şiddet tehdidi, deepfake pornografi, sextortion, cinsel taciz |
| **Terör & Propaganda** | 14 | PKK/KCK, YPG/PYD, DEAŞ/IŞİD, El Kaide, FETÖ, DHKP-C, genel propaganda, eylem çağrısı, terör finansmanı, eleman devşirme, saldırı hazırlığı, şiddete teşvik, şifreli iletişim, sembol/işaret |
| **Çocuk Güvenliği** | 4 | Grooming kalıpları, istismar içerik tespiti, kayıp çocuk, çocuk istismarı/ihmal |
| **Dijital Delil & OSINT** | 5 | Konum/check-in, IMEI/cihaz tespiti, plaka/araç tespiti, mağdur ihbarları, dijital delil/SS |

### Sıralama & Filtreleme
- **Sıralama** — Alaka düzeni, en yeni, en beğenilen, en çok RT
- **Arama Tipi** — En son, popüler, resimler, videolar
- **Haber Grid'i** — Sonuçlar medya-öncelikli, responsive kart/grid düzeninde gösterilir

### Dışa Aktarma & Diğer
- **JSON Dışa Aktarma** — Eşleşen tweetleri JSON dosyası olarak indirme
- **Çok Kaynaklı Yerel Akış** — X sonuçları, Google News RSS yerel haberleri ve yetkili Facebook kaynak bağlantıları aynı panelde tutulur
- **Facebook Güvenli Kaynak Açma** — Yetkili Facebook sayfa/grup bağlantısını yeni sekmede açar; Meta API yetkisi olmadan otomatik profil/grup taraması yapmaz
- **Karanlık/Açık Tema** — Tema değiştirme desteği
- **İstatistik Paneli** — Toplam tweet, eşleşen sayısı, eşleşme oranı
- **Ekran Görüntüsü** — html2canvas ile tweet ekran görüntüsü alma

---

## Kurulum

1. Bu repoyu klonlayın:
   ```bash
   git clone https://github.com/bakitekin/chrome-extension.git
   ```
2. Chrome'da `chrome://extensions` adresine gidin
3. Sağ üstten **"Geliştirici modu"**nu açın
4. **"Paketlenmemiş öğe yükle"** butonuna tıklayın
5. Klonlanan `chrome-extension` klasörünü seçin
6. Uzantı yüklenecektir

## Kullanım

1. [x.com](https://x.com) veya [twitter.com](https://twitter.com) adresine gidin
2. Uzantı ikonuna tıklayarak yan paneli açın
3. Anahtar kelimeleri virgül veya yeni satır ile ayırarak girin — veya hazır şablonlardan birini seçin
4. İsteğe bağlı olarak konum (il) ve yarıçap seçin
5. **"X'te Ara ve Tweetleri Getir"** butonuna basın
6. Eşleşen tweetler panelde listelenecektir
7. Bir tweet'e tıklayarak sayfada o tweet'e kaydırın
8. **"Tweetleri JSON Olarak İndir"** ile sonuçları dışa aktarın

---

## Proje Yapısı

```
chrome-extension/
├── manifest.json        # Chrome Extension Manifest V3 yapılandırması
├── background.js        # Service Worker — mesaj yönlendirme, sekme yönetimi
├── content.js           # Content Script — DOM'dan tweet okuma, vurgulama
├── content.css          # Content Script stilleri (sayfa içi vurgulama)
├── sidepanel.html       # Yan panel arayüzü (ana UI)
├── sidepanel.js         # Yan panel mantığı — arama, filtreleme, şablonlar
├── sidepanel.css        # Yan panel stilleri (açık/koyu tema)
├── html2canvas.min.js   # Ekran görüntüsü kütüphanesi
├── icons/               # Uzantı ikonları (16x16, 48x48, 128x128)
└── README.md            # Proje dokümantasyonu
```

## Teknik Detaylar

| Teknoloji | Kullanım |
|-----------|----------|
| **Manifest V3** | Chrome Extension yapılandırması |
| **Side Panel API** | Yan panel arayüzü |
| **Content Script** | DOM'dan tweet okuma ve vurgulama |
| **Service Worker** | Arka plan mesaj yönlendirme |
| **MutationObserver** | Yeni tweet algılama |
| **Chrome Storage API** | Ayar ve tercih saklama |
| **html2canvas** | Tweet ekran görüntüsü alma |
| **X Search API (URL)** | Geocode tabanlı arama navigasyonu |

### Mimari

```
[Side Panel] ←→ [Service Worker (background.js)] ←→ [Content Script]
     │                      │                              │
     │  Arama isteği        │  Mesaj yönlendirme           │  DOM tarama
     │  Şablon seçimi       │  Sekme yönetimi              │  Tweet çıkarma
     │  Filtreleme          │  Side Panel açma              │  Kelime vurgulama
     │  JSON export         │                              │  Scroll to tweet
```

- **API kullanmaz** — Sadece görünen sayfa içeriğini (DOM) okur
- **Gizlilik odaklı** — Hiçbir veri dışarı gönderilmez, tüm işlem tarayıcıda yapılır

## Geliştirici

**Abdulbaki Tekin**

## Lisans

Bu proje [MIT Lisansı](LICENSE) ile lisanslanmıştır.
