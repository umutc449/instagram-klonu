# Instagram Klonu

React ile yazılmış, tek sayfalık bir Instagram arayüzü klonu. Hikayeler, akış (feed), gönderi paylaşma modalı, keşfet ızgarası ve mesajlar (DM) ekranını simüle eder. Tüm veriler sahte (mock) veridir, gerçek bir backend'e bağlı değildir.

## Kullanılan Teknolojiler

- **React 18** — arayüz
- **Vite** — geliştirme sunucusu ve build aracı
- **Tailwind CSS** — stillendirme
- **lucide-react** — ikonlar

## Ön Gereksinimler

Bu bilgisayarda Node.js kurulu değilse önce onu kurman gerekiyor:

1. https://nodejs.org adresinden **LTS** sürümünü indir ve kur (Node 18 veya üzeri yeterli).
2. Kurulumdan sonra yeni bir terminal aç ve doğrula:

```bash
node -v
npm -v
```

İkisi de bir sürüm numarası yazdırmalı (örn. `v20.x.x`, `10.x.x`).

## Kurulum

Proje klasöründe bir terminal aç ve bağımlılıkları kur:

```bash
npm install
```

## Projeyi Çalıştırma (geliştirme modu)

```bash
npm run dev
```

Terminalde çıkan `http://localhost:5173` adresini tarayıcıda aç. Kod dosyalarında yaptığın değişiklikler tarayıcıya anında yansır (hot reload).

## Prodüksiyon için Derleme

```bash
npm run build
```

Optimize edilmiş çıktı `dist/` klasörüne yazılır. Derlenen sonucu yerelde önizlemek için:

```bash
npm run preview
```

## Dosya Yapısı

```
src/
├── main.jsx                    # Giriş noktası, TemaSaglayici burada sarmalıyor
├── App.jsx                     # Uygulama kabuğu: sayfa state'i, gönderi verisi, modallar
├── index.css                   # Tailwind + keyframe animasyonları
├── constants.js                # GRADIENTS, MENU, MOBIL_MENU, BILDIRIMLER
├── context/TemaContext.jsx     # Tema state'i + T sınıf sözlüğü, useTema() hook'u
├── hooks/useKalici.js          # localStorage destekli useState
├── utils/helpers.js            # hash, initials, sayi, gradyan, saatSimdi
├── data/mock.js                # HIKAYELER, ILK_GONDERILER, ONERILER, KESFET, SOHBETLER
├── components/
│   ├── Avatar.jsx              # İsimden deterministik gradyan avatar
│   ├── HikayeHalkasi.jsx       # Gradyan çerçeveli hikaye halkası
│   ├── Poster.jsx              # Gönderi görseli: gerçek foto ya da emoji yer tutucu
│   ├── Gonderi.jsx             # Tek gönderi kartı
│   ├── HikayeIzleyici.jsx      # Tam ekran hikaye görüntüleyici
│   ├── OlusturModal.jsx        # Yeni gönderi + dosya yükleme
│   ├── SolMenu.jsx             # Masaüstü sol menü
│   ├── KayanPanel.jsx          # Ara / Bildirimler paneli
│   ├── MobilUstBar.jsx
│   ├── MobilAltMenu.jsx
│   └── mesajlar/
│       ├── Mesajlar.jsx        # Sohbet listesi + sohbet penceresi
│       └── Balon.jsx           # Tek mesaj balonu
└── pages/
    ├── AnaSayfa.jsx
    ├── Kesfet.jsx
    ├── Reels.jsx
    └── Profil.jsx
```

## İncelemedeki Maddeler ve Karşılıkları

| Geri bildirim | Ne yapıldı |
| --- | --- |
| Tek dosya, sürdürülemez | Bileşenler kendi dosyalarına bölündü |
| Veri / yardımcı / sabit ayrımı | `data/mock.js`, `utils/helpers.js`, `constants.js` |
| Prop drilling (tema) | `TemaContext` + `useTema()`; `T` artık hiçbir yerde prop olarak taşınmıyor |
| Statik veri bileşen içinde | `MENU`, `MOBIL_MENU`, `BILDIRIMLER` modül seviyesinde tanımlı |
| `useCallback` | `App.jsx` içindeki `begen`, `kaydet`, `yorumEkle`, `yeniGonderi`, `menuSec`, `mobilSec`; `Mesajlar.jsx` içindeki `ac`, `ekle` |
| Keyframes JSX içinde | Tamamı `index.css` içine taşındı, `<style>` etiketi kaldırıldı |
| Gerçek fotoğraf yükleme | `OlusturModal` içinde `<input type="file">` + `URL.createObjectURL`; `Poster` foto varsa `<img>` basıyor. Bileşen kapanırken `URL.revokeObjectURL` ile bellek serbest bırakılıyor |
| `Upload` ikonu | `PlusSquare` yerine `Upload` (menü ve mobil bar) |
| Kalıcılık | `useKalici` hook'u: gönderiler, sohbetler, takip durumu ve tema `localStorage`'da |
| Erişilebilirlik | Gönderi görseli tıklanabilir `div` yerine `<button>`; Enter/Space tuşuyla da beğeni |

## Bilinen Sınırlar

- Veri sahte; `data/mock.js` gerçek bir API ile değiştirilebilir.
- Yüklenen fotoğraflar `blob:` URL'i olduğu için sayfa yenilenince kaybolur. Kalıcı olması için base64'e çevirmek (küçük dosyalarda) ya da bir depolama servisi gerekir.
- Sohbet yanıtları sabit bir havuzdan rastgele seçiliyor.

## Sık Karşılaşılan Sorunlar

- **`npm : komut tanınmıyor` hatası** → Node.js kurulu değil ya da terminal yeniden açılmadı. Node.js'i kurduktan sonra terminali kapatıp yeniden aç.
- **Boş / stilsiz sayfa** → `npm install` çalıştırılmadan `npm run dev` çalıştırılmış olabilir. Önce `npm install` yap.
- **Port 5173 kullanımda hatası** → Başka bir Vite projesi çalışıyor olabilir; Vite otomatik olarak başka bir boş portu (5174 vb.) seçer, terminaldeki adresi kullan.
