# 🎬 Video Compression Analyzer

<div align="center">

![Video Compression Analyzer](docs/screenshot.png)

**A powerful, browser-based video compression analysis tool that helps you find optimal compression settings for your videos without uploading them anywhere.**

[![Next.js](https://img.shields.io/badge/Next.js-16.5-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![FFmpeg.wasm](https://img.shields.io/badge/FFmpeg.wasm-0.13-green?style=flat-square)](https://ffmpegwasm.netlify.app/)
[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.3-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)

[English](#english) | [Türkçe](#türkçe)

</div>

---

## English

### 📖 About

**Video Compression Analyzer** is a fully client-side web application that analyzes your video files and provides optimal compression settings. All processing happens entirely in your browser using FFmpeg.wasm - your videos never leave your device, ensuring complete privacy and security.

### ✨ Features

- 🎥 **Advanced Video Analysis**: Extract comprehensive metadata using FFmpeg.wasm or HTML5 Video API fallback
- 📊 **Smart Compression Recommendations**: Get optimal codec, bitrate, CRF, and preset suggestions for each video
- 🔄 **Multi-Codec Support**: Analyze H.264, H.265 (HEVC), VP9, and AV1 codecs
- 🎨 **Preset System**: Choose from pre-configured presets for different video types (movies, anime, tutorials, gaming, etc.)
- 📈 **Parameter Impact Analysis**: Visualize how compression settings affect file size, quality, and encoding time
- 🎬 **Side-by-Side Video Comparison**: Compare two videos simultaneously with synchronized playback
- 💾 **100% Client-Side**: No server uploads, complete privacy
- 🌍 **Bilingual Support**: Full Turkish and English interface
- 🌙 **Dark Mode**: Automatic dark/light mode based on system preference
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- 🎯 **Batch Processing**: Generate batch scripts for multiple videos
- 📋 **FFmpeg Command Export**: Copy ready-to-use FFmpeg commands with syntax highlighting
- ⚡ **Real conversion in the browser**: WebCodecs (GPU) via [Mediabunny](https://mediabunny.dev) writes proper MP4/WebM/MKV/MOV files with audio; FFmpeg.wasm fallback for AVI/FLV/WMV. No more 50 MB limit (files are read in chunks)
- 🔍 **Accurate analysis**: real codec, frame rate (VFR detection), per-stream bitrate, HDR, rotation and audio details
- 🎯 **Target-size mode**: fit a video into 10 MB (Discord), 16 MB (WhatsApp), 25 MB (e-mail)…
- ✂️ **Trim, rotate, crop, audio extraction** (M4A / Opus / MP3 / WAV), metadata stripping
- 📏 **Quality score**: PSNR / SSIM between the original and the output
- 📦 **Batch conversion queue** with overall progress, cancel and "download all"
- 🖥️ **Desktop app (Electron)**: native FFmpeg, NVENC / Quick Sync / AMF / VideoToolbox, two-pass encoding, files saved straight to disk — see [docs/DESKTOP.md](docs/DESKTOP.md)

### 🛠️ Technologies

- **Next.js 16** (App Router, Static Export)
- **TypeScript** - Type-safe development
- **React 19** - Modern UI framework
- **Tailwind CSS 4** - Utility-first styling
- **Shadcn UI** - Beautiful component library
- **FFmpeg.wasm** - Browser-based video processing
- **Mediabunny** - WebCodecs-based demuxing, transcoding and muxing
- **Electron** + **ffmpeg-static** - Desktop app with native FFmpeg
- **Zustand** - Lightweight state management
- **Framer Motion** - Smooth animations
- **React Dropzone** - Drag & drop file uploads

### 🚀 Quick Start

```bash
# Install dependencies (Node.js 22.13+ or 24+)
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The application will be available at `http://localhost:3000`

#### 🖥️ Desktop app

```bash
npm run desktop:dev          # Next dev server + Electron window
npm run desktop:start        # production build in Electron
npm run desktop:dist:win     # Windows installer (.exe) — also :mac (.dmg) and :linux (AppImage/.deb)
```

Architecture, security model and packaging: [docs/DESKTOP.md](docs/DESKTOP.md) · Ideas & roadmap: [docs/ROADMAP.md](docs/ROADMAP.md)

### 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/MihrimatriX/video-compression-analyzer.git
cd video-compression-analyzer
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

### 🎯 Usage

1. **Upload Videos**: Drag and drop video files or select a folder containing videos
2. **Select Preset** (Optional): Choose a compression preset based on your video type
3. **View Analysis**: Each video is automatically analyzed with recommendations for multiple codecs
4. **Compare Videos**: Select two videos and click "Compare" to view them side-by-side
5. **Copy Commands**: Use the generated FFmpeg commands to compress your videos
6. **Export Batch Scripts**: Generate Windows (.bat) or Linux/Mac (.sh) scripts for batch processing

### 📋 Supported Formats

- **Common**: MP4, AVI, MOV, MKV, WebM
- **Legacy**: FLV, WMV, M4V, 3GP
- **Broadcast**: TS, MTS, M2TS, VOB
- **Other**: OGV, ASF, RM, RMVB, DIVX, XVID

### 🎬 Codec Analysis

The tool analyzes and recommends four modern codecs:

- **H.264 (AVC)**: Widest compatibility, best for general use
- **H.265 (HEVC)**: Better compression, modern devices
- **VP9**: Open-source, web-optimized
- **AV1**: Latest standard, most efficient (future-proof)

### 📄 Project Structure

```
video-compression-analyzer/
├── src/
│   ├── app/              # Next.js pages
│   ├── components/       # React components
│   ├── hooks/            # useEncode, useDesktop, useObjectUrl
│   └── lib/
│       ├── engine/       # Conversion engines (WebCodecs, FFmpeg.wasm, native)
│       ├── ffmpeg/       # FFmpeg.wasm loading and analysis
│       ├── i18n/         # Translations (TR/EN)
│       ├── presets/      # Compression presets
│       ├── store/        # State management (Zustand)
│       └── utils/        # Helper functions
├── electron/             # Desktop app (main process, preload, native FFmpeg)
├── scripts/              # Copies the FFmpeg.wasm core into public/
├── docs/                 # Desktop docs, roadmap, screenshot
└── public/               # Static assets
```

### 🐳 Docker Deployment

### Using Docker Compose (Recommended)

```bash
# docker-compose.yml joins an external network: create it once
docker network create proxy-network

# Build and start the container
docker compose up -d

# View logs
docker compose logs -f

# Stop the container
docker compose down
```

The application will be available at `http://localhost:7653`

### Using Docker directly

```bash
# Build the image
docker build -t video-compression-analyzer .

# Run the container
docker run -p 3000:3000 video-compression-analyzer
```

### Docker Compose Features

- Automatic restart on failure
- Joins the external `proxy-network` for use behind a reverse proxy
- Production-ready configuration

## 🌐 Static Deployment

The application is fully static and can be deployed to any static hosting service:

- **Vercel** (Recommended)
- **Netlify**
- **GitHub Pages**
- **Any CDN**

```bash
npm run build
# Static files are generated in the 'out' directory
```

> *"Building browser-based video tools that respect your privacy - because your videos should never leave your device."*

---

## Türkçe

### 📖 Hakkında

**Video Sıkıştırma Analiz Aracı**, video dosyalarınızı analiz eden ve optimal sıkıştırma ayarları sunan tamamen tarayıcı tabanlı bir web uygulamasıdır. Tüm işlemler FFmpeg.wasm kullanılarak tarayıcınızda gerçekleşir - videolarınız cihazınızdan hiç çıkmaz, tam gizlilik ve güvenlik sağlanır.

### ✨ Özellikler

- 🎥 **Gelişmiş Video Analizi**: FFmpeg.wasm veya HTML5 Video API fallback kullanarak kapsamlı metadata çıkarma
- 📊 **Akıllı Sıkıştırma Önerileri**: Her video için optimal codec, bitrate, CRF ve preset önerileri
- 🔄 **Çoklu Codec Desteği**: H.264, H.265 (HEVC), VP9 ve AV1 codec'lerini analiz etme
- 🎨 **Preset Sistemi**: Farklı video türleri için önceden yapılandırılmış preset'ler (film, anime, eğitim, oyun vb.)
- 📈 **Parametre Etki Analizi**: Sıkıştırma ayarlarının dosya boyutu, kalite ve kodlama süresi üzerindeki etkisini görselleştirme
- 🎬 **Yan Yana Video Karşılaştırma**: İki videoyu senkronize oynatma ile birlikte karşılaştırma
- 💾 **%100 Client-Side**: Sunucuya yükleme yok, tam gizlilik
- 🌍 **İki Dilli Destek**: Tam Türkçe ve İngilizce arayüz
- 🌙 **Karanlık Mod**: Sistem tercihine göre otomatik karanlık/aydınlık mod
- 📱 **Responsive Tasarım**: Masaüstü, tablet ve mobil cihazlarda sorunsuz çalışır
- 🎯 **Toplu İşleme**: Birden fazla video için batch script'leri oluşturma
- 📋 **FFmpeg Komut Dışa Aktarma**: Syntax highlighting ile hazır FFmpeg komutlarını kopyalama
- ⚡ **Tarayıcıda gerçek dönüştürme**: [Mediabunny](https://mediabunny.dev) ile WebCodecs (GPU) üzerinden sesli, gerçek MP4/WebM/MKV/MOV çıktısı; AVI/FLV/WMV için FFmpeg.wasm yedeği. 50 MB sınırı kalktı (dosyalar parça parça okunur)
- 🔍 **Doğru analiz**: gerçek codec, kare hızı (VFR tespiti), akış bazında bitrate, HDR, döndürme ve ses bilgisi
- 🎯 **Hedef boyut modu**: videoyu 10 MB (Discord), 16 MB (WhatsApp), 25 MB (e-posta)… boyutuna sığdırma
- ✂️ **Kırpma, döndürme, crop, sesi ayırma** (M4A / Opus / MP3 / WAV), metadata temizleme
- 📏 **Kalite skoru**: orijinal ile çıktı arasında PSNR / SSIM
- 📦 **Toplu dönüştürme kuyruğu**: genel ilerleme, iptal ve "tümünü indir"
- 🖥️ **Masaüstü uygulaması (Electron)**: yerel FFmpeg, NVENC / Quick Sync / AMF / VideoToolbox, iki geçişli kodlama, dosyalar doğrudan diske — bkz. [docs/DESKTOP.md](docs/DESKTOP.md)

### 🛠️ Teknolojiler

- **Next.js 16** (App Router, Static Export)
- **TypeScript** - Tip güvenli geliştirme
- **React 19** - Modern UI framework
- **Tailwind CSS 4** - Utility-first stil sistemi
- **Shadcn UI** - Güzel component kütüphanesi
- **FFmpeg.wasm** - Tarayıcı tabanlı video işleme
- **Mediabunny** - WebCodecs tabanlı okuma, dönüştürme ve kapsayıcı yazma
- **Electron** + **ffmpeg-static** - Yerel FFmpeg ile masaüstü uygulaması
- **Zustand** - Hafif state yönetimi
- **Framer Motion** - Akıcı animasyonlar
- **React Dropzone** - Sürükle-bırak dosya yükleme

### 🚀 Hızlı Başlangıç

```bash
# Bağımlılıkları yükle (Node.js 22.13+ veya 24+)
npm install

# Geliştirme sunucusunu başlat
npm run dev

# Production build
npm run build
```

Uygulama `http://localhost:3000` adresinde kullanılabilir olacaktır.

#### 🖥️ Masaüstü uygulaması

```bash
npm run desktop:dev          # Next geliştirme sunucusu + Electron penceresi
npm run desktop:start        # Üretim derlemesini Electron'da çalıştır
npm run desktop:dist:win     # Windows kurulumu (.exe) — ayrıca :mac (.dmg) ve :linux (AppImage/.deb)
```

Mimari, güvenlik ve paketleme: [docs/DESKTOP.md](docs/DESKTOP.md) · Fikirler ve yol haritası: [docs/ROADMAP.md](docs/ROADMAP.md)

### 📦 Kurulum

1. Repository'yi klonlayın:
```bash
git clone https://github.com/MihrimatriX/video-compression-analyzer.git
cd video-compression-analyzer
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. Geliştirme sunucusunu çalıştırın:
```bash
npm run dev
```

### 🎯 Kullanım

1. **Video Yükleme**: Video dosyalarını sürükleyip bırakın veya video içeren bir klasör seçin
2. **Preset Seçme** (İsteğe Bağlı): Video türünüze göre bir sıkıştırma preset'i seçin
3. **Analiz Görüntüleme**: Her video otomatik olarak analiz edilir ve birden fazla codec için öneriler sunulur
4. **Video Karşılaştırma**: İki video seçin ve "Karşılaştır" butonuna tıklayarak yan yana görüntüleyin
5. **Komutları Kopyalama**: Oluşturulan FFmpeg komutlarını kullanarak videolarınızı sıkıştırın
6. **Batch Script Dışa Aktarma**: Toplu işleme için Windows (.bat) veya Linux/Mac (.sh) script'leri oluşturun

### 📋 Desteklenen Formatlar

- **Yaygın**: MP4, AVI, MOV, MKV, WebM
- **Eski**: FLV, WMV, M4V, 3GP
- **Yayın**: TS, MTS, M2TS, VOB
- **Diğer**: OGV, ASF, RM, RMVB, DIVX, XVID

### 🎬 Codec Analizi

Araç dört modern codec'i analiz eder ve önerir:

- **H.264 (AVC)**: En geniş uyumluluk, genel kullanım için en iyi
- **H.265 (HEVC)**: Daha iyi sıkıştırma, modern cihazlar
- **VP9**: Açık kaynak, web için optimize
- **AV1**: En yeni standart, en verimli (gelecek odaklı)

### 📄 Proje Yapısı

```
video-compression-analyzer/
├── src/
│   ├── app/              # Next.js sayfaları
│   ├── components/       # React component'leri
│   ├── hooks/            # useEncode, useDesktop, useObjectUrl
│   └── lib/
│       ├── engine/       # Dönüştürme motorları (WebCodecs, FFmpeg.wasm, yerel)
│       ├── ffmpeg/       # FFmpeg.wasm yükleme ve analiz
│       ├── i18n/         # Çeviriler (TR/EN)
│       ├── presets/      # Sıkıştırma preset'leri
│       ├── store/        # State yönetimi (Zustand)
│       └── utils/        # Yardımcı fonksiyonlar
├── electron/             # Masaüstü uygulaması (ana süreç, preload, yerel FFmpeg)
├── scripts/              # FFmpeg.wasm çekirdeğini public/ altına kopyalar
├── docs/                 # Masaüstü belgesi, yol haritası, ekran görüntüsü
└── public/               # Statik dosyalar
```

### 🐳 Docker Deployment

### Docker Compose Kullanarak (Önerilen)

```bash
# docker-compose.yml harici bir ağa bağlanır: bir kez oluşturun
docker network create proxy-network

# Container'ı build et ve başlat
docker compose up -d

# Logları görüntüle
docker compose logs -f

# Container'ı durdur
docker compose down
```

Uygulama `http://localhost:7653` adresinde kullanılabilir olacaktır.

### Docker ile Doğrudan

```bash
# Image'ı build et
docker build -t video-compression-analyzer .

# Container'ı çalıştır
docker run -p 3000:3000 video-compression-analyzer
```

### Docker Compose Özellikleri

- Hata durumunda otomatik yeniden başlatma
- Ters vekil (reverse proxy) arkasında kullanım için harici `proxy-network` ağına bağlanır
- Production-ready yapılandırma

## 🌐 Statik Deployment

Uygulama tamamen statiktir ve herhangi bir statik hosting servisine deploy edilebilir:

- **Vercel** (Önerilen)
- **Netlify**
- **GitHub Pages**
- **Herhangi bir CDN**

```bash
npm run build
# Statik dosyalar 'out' dizininde oluşturulur
```

> *"Gizliliğinize saygı duyan tarayıcı tabanlı video araçları geliştiriyorum - çünkü videolarınız cihazınızdan hiç çıkmamalı."*

---