# Rencana & Struktur Landing Page Pelatihan IT (Corporate Training)

Dokumen ini berisi rancangan struktur, arsitektur, dan alur pengerjaan landing page platform pelatihan IT yang ditargetkan untuk klien korporasi (B2B). landing page dirancang dengan estetika modern, performa tinggi, dan skema warna utama terinspirasi dari **Shopee Orange**.

---

## 🎨 Panduan Desain & Palet Warna (Shopee-Inspired)

Menggunakan warna oranye khas Shopee sebagai warna aksen utama (*primary color*) untuk menarik perhatian, dipadukan dengan warna netral gelap dan putih bersih untuk memberikan kesan profesional korporat (B2B).

*   **Primary (Shopee Orange):** `#EE4D2D` (Untuk Button CTA, highlight text, active state)
*   **Primary Hover:** `#F53D2D` / `#FF5722` (State hover tombol)
*   **Secondary/Accent (Dark Slate):** `#0F172A` (Tailwind `slate-900` - untuk teks utama, hero background gelap jika mode dark)
*   **Background Light:** `#F8FAFC` (Tailwind `slate-50` - untuk background section bersih)
*   **Text Muted:** `#64748B` (Tailwind `slate-500` - untuk sub-deskripsi)
*   **Success Green:** `#2ECC71` / `#00BFA5` (Untuk indikator sukses / checklist fitur)

---

## 🛠️ Stack Teknologi & Library

Proyek ini akan dibangun menggunakan kombinasi library modern berikut untuk menjamin performa, kemudahan maintenance, dan interaktivitas tinggi:

1.  **Framework & Build Tool:**
    *   **ReactJS** (UI library terpopuler)
    *   **Vite** (Build tool super cepat untuk pengembangan instan)
2.  **Styling & Animasi:**
    *   **Tailwind CSS** (Utility-first CSS framework untuk custom UI cepat)
    *   **Framer Motion** (Untuk micro-interactions, smooth scroll, fade-in animations)
    *   **Lucide React** (Set ikon minimalis & modern)
3.  **State Management & Routing:**
    *   **Zustand** (Global state management yang sangat ringan dan mudah digunakan)
    *   **React Router DOM** (Untuk multi-page routing jika dibutuhkan halaman detail/form terpisah)
4.  **Utilities:**
    *   **Day.js** (Library penanggalan ringan untuk menghitung tanggal mulai batch, countdown promo/early bird, scheduling)
    *   **React Hook Form + Zod** (Untuk validasi formulir konsultasi corporate yang andal)
    *   **React Confetti** (Efek selebrasi saat user sukses submit form konsultasi)

---

## 🗂️ Struktur Direktori Proyek (React-Vite)

Struktur folder terorganisir berbasis modular:

```text
src/
├── assets/                  # Gambar, logo perusahaan, ilustrasi
├── components/              # Reusable UI components
│   ├── ui/                  # Atom components (Button, Input, Accordion)
│   ├── Navbar.jsx           # Navigasi utama
│   ├── Footer.jsx           # Kaki halaman
│   └── ProgramCard.jsx      # Kartu program pelatihan
├── context/                 # State management (Zustand stores)
│   └── useConsultationStore.js
├── layouts/                 # Layout wrapper (MainLayout)
├── pages/                   # Halaman-halaman utama
│   ├── Home.jsx             # Halaman utama landing page
│   ├── ProgramDetail.jsx    # Halaman detail silabus per program (routing)
│   └── SuccessPage.jsx      # Halaman konfirmasi setelah submit form
├── routes/                  # Konfigurasi routing
│   └── AppRoutes.jsx
├── styles/                  # Styling global
│   └── index.css            # Tailwind configuration & global styles
├── utils/                   # Helper functions (dayjs formatters)
│   └── dateHelper.js
├── App.jsx
└── main.jsx
```

---

## 🗺️ Struktur Landing Page (Section-by-Section)

Halaman utama (`Home.jsx`) akan dibagi menjadi beberapa bagian strategis untuk mengoptimalkan konversi (B2B Lead Generation):

### 1. Header / Navigation Bar
*   **Elemen:** Logo Perusahaan, Link Navigasi (Program, Benefit, Cara Kerja, Testimoni, FAQ), Tombol CTA Utama ("Hubungi Konsultan Kami" - Shopee Orange).
*   **Icon Lucide:**
    *   Logo: `Terminal` (atau `Briefcase`)
    *   Menu Mobile: `Menu`, `X`
    *   Navigasi Dropdown: `ChevronDown`
    *   CTA Button: `PhoneCall`
*   **Efek:** Glassmorphism (`backdrop-blur-md bg-white/80` sticky top).

### 2. Hero Section (First Impression)
*   **Headline:** "Tingkatkan Keterampilan IT Tim Anda ke Tingkat Global"
*   **Sub-headline:** "Program pelatihan IT terstruktur & kurikulum kustom untuk kebutuhan korporasi Anda. Dipandu oleh praktisi industri berpengalaman."
*   **CTA Button:** 
    *   Primary: "Jadwalkan Konsultasi Gratis" (Shopee Orange, pulse effect) dengan Icon `ArrowRight`
    *   Secondary: "Lihat Silabus Program" dengan Icon `BookOpen`
*   **Icon Lucide:** `Sparkles` (efek highlight pada teks), `ArrowRight`, `BookOpen`.
*   **Visual (Unsplash):** Gambar tim developer/IT sedang berdiskusi secara profesional di kantor modern.
    *   URL Gambar: [Corporate Developer Collaboration](https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80)
*   **Social Proof:** Logoticker klien-klien ternama.

### 3. Stat & Trust Metrics Section
*   Menampilkan angka pencapaian untuk meyakinkan HRD/Management.
*   **Statistik & Icon Lucide:**
    *   "10,000+ Alumni" ➔ Icon: `GraduationCap`
    *   "98% Tingkat Kelulusan" ➔ Icon: `Award`
    *   "50+ Perusahaan Mitra" ➔ Icon: `Building2`
    *   "4.9/5 Rating Kepuasan" ➔ Icon: `Star` (warna oranye/kuning)
*   **Animasi:** Angka menghitung naik (*number counter animation*) saat scroll.

### 4. Catalog Program Pelatihan (The Core)
*   Filter kategori interaktif (Zustand: active category).
*   **Kategori Utama & Visual (Unsplash) & Icon Lucide:**
    *   💻 **Software Engineering** (Icon: `Code`)
        *   Program: Frontend (React/NextJS), Backend (Golang/NodeJS), Mobile.
        *   URL Gambar: [Coding on Laptop](https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=400&q=80)
    *   ☁️ **DevOps & Cloud Infrastructure** (Icon: `Cloud`)
        *   Program: AWS/GCP, Docker & Kubernetes, CI/CD.
        *   URL Gambar: [Server/Network Cables](https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=400&q=80)
    *   📊 **Data Science & AI** (Icon: `BrainCircuit`)
        *   Program: Python for Data Analytics, Machine Learning, Business Intelligence.
        *   URL Gambar: [Data Analytics Charts](https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80)
    *   🛡️ **Cyber Security** (Icon: `ShieldAlert`)
        *   Program: Certified Ethical Hacker prep, Network Security.
        *   URL Gambar: [Cyber Security Lock Display](https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=400&q=80)
*   **Detail per Card:** 
    *   Badge level (Beginner/Intermediate/Advanced) ➔ Icon: `Layers`
    *   Durasi ➔ Icon: `Clock`
    *   Rating ➔ Icon: `Star`
    *   Tombol "Detail Silabus" ➔ Icon: `ArrowUpRight`

### 5. Corporate Solutions & Benefits (Mengapa Kami?)
Desain grid dengan visual menarik mengenai kelebihan program B2B:
*   🎯 **Custom Curriculum** (Icon: `Settings` / `Sliders`): Kurikulum disesuaikan dengan tech stack perusahaan Anda.
*   🕒 **Flexible Schedule** (Icon: `Calendar` / `Clock`): Pilihan kelas On-site (di kantor Anda), Hybrid, maupun Online Interactive.
*   📊 **HR Tracking Dashboard** (Icon: `LineChart` / `Activity`): Kemudahan memantau progres belajar karyawan secara real-time.
*   💼 **Post-Training Assessment** (Icon: `ClipboardCheck` / `FileSpreadsheet`): Laporan komprehensif kemampuan masing-masing karyawan pasca-pelatihan.
*   **Visual Pendukung (Unsplash):** Suasana presentasi/pelatihan korporat yang elegan.
    *   URL Gambar: [Corporate Training Session](https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80)

### 6. Learning Flow (Alur Pelatihan)
Langkah-langkah terstruktur dari awal pendaftaran hingga sertifikasi menggunakan timeline/step generator:
1.  **Assesment & Konsultasi** ➔ Icon: `ClipboardList` (Mengukur baseline skill tim Anda).
2.  **Kustomisasi Silabus** ➔ Icon: `FileEdit` (Penyusunan materi sesuai studi kasus industri perusahaan).
3.  **Intensive Training** ➔ Icon: `MonitorPlay` / `Tv` (Sesi praktis, live-coding, dan bedah studi kasus).
4.  **Capstone Project** ➔ Icon: `Laptop` (Pembuatan proyek nyata untuk kebutuhan perusahaan).
5.  **Graduation & Certification** ➔ Icon: `Trophy` (Ujian kelulusan dan penyerahan sertifikat kompetensi resmi).

### 7. Client Testimonials & Case Studies
*   Ulasan dari HR Manager / Direktur IT dari perusahaan mitra.
*   **Icon Lucide:** `Quote` (untuk tanda kutip besar oranye), `Star` (rating bintang 5).
*   **Visual Pendukung (Unsplash - Avatar Klien B2B):**
    *   HR Manager (Female Avatar): [HR Manager Professional](https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80)
    *   IT Director (Male Avatar): [IT Director Professional](https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80)

### 8. Formulir Konsultasi B2B (Lead Capture - Paling Penting)
*   **Form Field & Icon Inputs:**
    *   Nama Lengkap ➔ Icon: `User`
    *   Email Korporat ➔ Icon: `Mail`
    *   Nomor WhatsApp ➔ Icon: `Phone`
    *   Nama Perusahaan ➔ Icon: `Building`
    *   Jumlah Tim ➔ Icon: `Users`
    *   Kebutuhan Pelatihan ➔ Icon: `MessageSquare`
    *   Pilih Tanggal Konsultasi ➔ Icon: `CalendarDays`
*   **Fitur Interaktif:** Kalender pemilihan tanggal konsultasi (menggunakan Day.js untuk menampilkan ketersediaan slot terdekat).
*   **Visual Pendukung / Background (Unsplash):** Gedung perkantoran pencakar langit yang merepresentasikan dunia corporate modern.
    *   URL Gambar: [Modern Corporate Skyscraper](https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80)
*   **Zustand Sync:** Menyimpan state form secara lokal jika halaman ter-refresh tidak sengaja.

### 9. FAQ (Frequently Asked Questions)
*   Sistem accordion interaktif.
*   **Icon Lucide:** `HelpCircle` (pada pertanyaan), `ChevronDown` / `ChevronUp` (indikator buka/tutup accordion).
*   Pertanyaan umum: "Berapa minimal jumlah peserta?", "Apakah bisa melatih dengan tech stack khusus?", "Bagaimana sistem pembayarannya?", "Apakah ada jaminan pendampingan pasca kelas?".

### 10. Footer
*   Informasi alamat kantor, kontak support, link sosial media, dan hak cipta.
*   **Icon Lucide:** 
    *   Kontak & Info: `MapPin`, `Mail`, `Phone`
    *   Sosial Media: `Facebook`, `Linkedin`, `Twitter`, `Instagram` (atau icon brand sejenis)
    *   Copyright: `Copyright`

---

## 📅 Rencana Implementasi Bertahap

```mermaid
gantt
    title Tahapan Pengembangan Landing Page
    dateFormat  YYYY-MM-DD
    section Desain & Setup
    Inisiasi Proyek & Setup Vite/Tailwind  :done, 2026-06-28, 1d
    Konfigurasi Tema Warna & Zustand       :active, 2026-06-29, 1d
    section Pengembangan UI
    Pembuatan Komponen Global & Layout     : 2026-06-30, 2d
    Pengembangan Halaman Utama & Section   : 2026-07-02, 3d
    section Fungsionalitas & Form
    Implementasi State & Form Integrasi    : 2026-07-05, 2d
    Validasi Form & Integrasi Day.js       : 2026-07-07, 1d
    section Review & Deploy
    Testing Responsivitas & Animasi        : 2026-07-08, 1d
    Final Polish & Handover                : 2026-07-09, 1d
```

---

## 📈 Key Performance Indicators (KPI) untuk Landing Page
*   **Responsivitas Maksimal:** Sempurna diakses dari perangkat mobile maupun desktop widescreen.
*   **Kecepatan Muat:** Skor Lighthouse minimal 90+ melalui optimalisasi asset gambar.
*   **Interaktivitas Mulus:** Animasi Framer Motion tidak berat dan berjalan di 60fps.
*   **Konversi Tinggi:** Alur pengisian form mudah dipahami dengan pesan validasi yang jelas.
