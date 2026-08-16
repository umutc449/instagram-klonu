# Instagram Klonu

React ile yazılmış, tek sayfalık bir Instagram arayüzü klonu. Hikayeler, akış (feed), gönderi paylaşma modalı, keşfet ızgarası ve mesajlar (DM) ekranını simüle eder. Tüm veriler sahte (mock) veridir, gerçek bir backend'e bağlı değildir.

## Kullanılan Teknolojiler

- **React 18** — arayüz
- **Vite** — geliştirme sunucusu ve build aracı
- **Tailwind CSS** — stillendirme
- **lucide-react** — ikonlar

## Ön Gereksinimler

Bu bilgisayarda **Node.js kurulu değil**, önce onu kurman gerekiyor:

1. https://nodejs.org adresinden **LTS** sürümünü indir ve kur (Node 18 veya üzeri yeterli).
2. Kurulumdan sonra yeni bir terminal aç ve doğrula:

```bash
node -v
npm -v
```

İkisi de bir sürüm numarası yazdırmalı (örn. `v20.x.x`, `10.x.x`).

## Kurulum

Proje klasöründe (`C:\Users\umutc\Desktop\staj`) bir terminal aç ve bağımlılıkları kur:

```bash
npm install
```

Bu komut `package.json` içindeki React, Vite, Tailwind ve lucide-react paketlerini `node_modules` klasörüne indirir.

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

## Proje Yapısı

```
staj/
├── index.html          # Uygulamanın giriş HTML dosyası
├── package.json         # Bağımlılıklar ve komutlar (dev/build/preview)
├── vite.config.js        # Vite yapılandırması
├── tailwind.config.js    # Tailwind yapılandırması
├── postcss.config.js     # PostCSS yapılandırması (Tailwind + autoprefixer)
└── src/
    ├── main.jsx          # React'i sayfaya bağlayan giriş noktası
    ├── index.css          # Tailwind direktifleri
    └── Instagram.jsx      # Uygulamanın tamamı (tek bileşen dosyası)
```

Uygulamanın tüm mantığı `src/Instagram.jsx` içinde: hikayeler, gönderi kartları, beğeni/kaydetme, gönderi oluşturma modalı, keşfet ızgarası ve mesajlar ekranı hep bu dosyada tanımlı alt bileşenler olarak yer alıyor.

## Sık Karşılaşılan Sorunlar

- **`npm : komut tanınmıyor` hatası** → Node.js kurulu değil ya da terminal yeniden açılmadı. Node.js'i kurduktan sonra terminali kapatıp yeniden aç.
- **Boş / stilsiz sayfa** → `npm install` çalıştırılmadan `npm run dev` çalıştırılmış olabilir. Önce `npm install` yap.
- **Port 5173 kullanımda hatası** → Başka bir Vite projesi çalışıyor olabilir; Vite otomatik olarak başka bir boş portu (5174 vb.) seçer, terminaldeki adresi kullan.
