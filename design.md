# Design: Migrasi ke Design Token (UI Guideline)

> Status: **Selesai — tahap 1–4 dikerjakan**
> Tanggal: 2026-12-05
> Acuan: bagian "UI Guideline (Design System)" di `AGENTS.md`

## 1. Latar Belakang

`AGENTS.md` sekarang punya UI Guideline (monochrome, pill, flat, grid 8px). Kode saat ini belum mengikutinya:

| Area | Kondisi sekarang | Target |
|------|------------------|--------|
| Warna | Hardcode Tailwind `zinc-*` di semua komponen (±300 pemakaian), ditambah `emerald-*` dan `rose-*` | Token semantik dari `@theme` |
| Dark mode | Ada (toggle + `data-theme`), memakai `dark:zinc-*` | Tetap ada, tapi lewat token yang berganti nilai otomatis |
| Radius | `rounded-full` (24), `rounded-lg/xl/2xl/3xl` (9) | Hanya token radius dari guideline |
| Tipografi | `font-bold`/`font-semibold` di heading, ukuran campur (`text-xs` … `text-8xl`, `text-[11px]`) | Skala `display / h1 / h2 / body`, weight heading 450 |
| Shadow | `shadow-sm` di 1 tempat (Products) | Tidak ada shadow |
| Dekorasi | Glow blur 150px di Hero, `AmbientBackgroundGlow`, dot grid 30px | Lihat Keputusan Terbuka |

Tujuan fitur ini: memasang token di satu tempat (`globals.css`) lalu memindahkan komponen ke token itu, **tanpa mengubah layout, konten, atau perilaku**. Ini migrasi visual, bukan redesign.

## 2. Ruang Lingkup

**Termasuk**
- Token warna, radius, dan tipografi di `src/app/globals.css`.
- Update `src/app/layout.tsx` (class `body`, `themeColor` viewport).
- Migrasi class di `src/components/**` dan `src/app/page.tsx`.

**Tidak termasuk**
- Ganti font (tetap Geist Sans / Geist Mono).
- Mengubah struktur section, copy, i18n, data, atau SEO.
- Membuat library komponen baru. Komponen `Button`/`Card` hanya dibuat kalau polanya berulang ≥3 kali (sesuai `.agent/skills/antislop.md`).

## 3. Rancangan Token

Semua token ditulis di `src/app/globals.css`. Nilai mentah ada di `:root` dan `.dark`, lalu di-expose ke Tailwind lewat `@theme inline` supaya utility seperti `bg-surface` otomatis ikut dark mode tanpa prefix `dark:`.

### 3.1 Palet mentah (tidak dipakai langsung di komponen)

```css
@theme {
  --color-grey-0: #ffffff;
  --color-grey-10: #f8f9fc;
  --color-grey-20: #eff2f7;
  --color-grey-50: #e6eaf0;
  --color-grey-100: #e1e6ec;
  --color-grey-200: #cdd4dc;
  --color-grey-300: #b2bbc5;
  --color-grey-400: #b7bfd9;
  --color-grey-800: #45474d;
  --color-grey-900: #2f3034;
  --color-grey-1000: #212226;
  --color-grey-1100: #18191d;
  --color-grey-1200: #121317;
}
```

### 3.2 Token semantik (yang dipakai komponen)

| Token Tailwind | Light | Dark (usulan) | Pengganti class lama |
|----------------|-------|---------------|----------------------|
| `bg-surface` | `#FFFFFF` | `#121317` | `bg-white`, `dark:bg-zinc-950` |
| `bg-elevated` | `#F8F9FC` | `#18191D` | `bg-zinc-50`, `dark:bg-zinc-900` |
| `bg-subtle` | `#EFF2F7` | `#212226` | `bg-zinc-100`, `dark:bg-zinc-800` |
| `text-fg` | `#202124` | `#F8F9FC` | `text-zinc-900/950`, `dark:text-zinc-50/100` |
| `text-muted` | `#45474D` | `#B2BBC5` | `text-zinc-600/700`, `dark:text-zinc-300/400` |
| `border-line` | `#E1E6EC` | `#2F3034` | `border-zinc-200`, `dark:border-zinc-800` |
| `border-line-strong` | `#767676` | `#767676` | `border-zinc-400/600` |
| `bg-accent` / `text-accent` | `#121317` | `#F8F9FC` | `bg-zinc-950`, `dark:bg-zinc-50` (tombol utama) |
| `text-on-accent` | `#FFFFFF` | `#121317` | `text-white`, `dark:text-zinc-950` |
| `bg-brand` / `text-brand` | emerald-500 | emerald-400 | `bg-emerald-500`, `dark:bg-emerald-400` (kursor ketik, checkmark, selection) |
| `text-brand-fg` | emerald-600 | emerald-400 | `text-emerald-600`, `dark:text-emerald-400` (teks/hover, kontras AA) |

Catatan dark mode: guideline hanya mendefinisikan light theme. Nilai dark di atas diambil dari skala grey yang sama (dibalik), jadi tetap satu palet.

Sketsa implementasi:

```css
:root {
  --surface: var(--color-grey-0);
  --elevated: var(--color-grey-10);
  /* ... */
}
.dark, [data-theme="dark"] {
  --surface: var(--color-grey-1200);
  --elevated: var(--color-grey-1100);
  /* ... */
}
@theme inline {
  --color-surface: var(--surface);
  --color-elevated: var(--elevated);
  /* ... */
}
```

`--background` / `--foreground` yang lama dihapus dan diganti token di atas.

### 3.3 Radius

Default radius Tailwind di-reset supaya nilai di luar guideline tidak bisa dipakai:

```css
@theme {
  --radius-*: initial;
  --radius-xs: 4px;
  --radius-sm: 8px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-xl: 36px;   /* card */
  --radius-2xl: 48px;  /* blok besar */
}
```

`rounded-full` tetap tersedia (bawaan Tailwind) untuk pill.

Pemetaan: `rounded-lg` (lama, 8px) → `rounded-sm`; `rounded-xl/2xl` → `rounded-md` atau `rounded-lg`, tergantung ukuran elemen; `rounded-3xl` (card) → `rounded-xl`.

### 3.4 Tipografi

```css
@theme {
  --font-weight-heading: 450;          /* utility: font-heading */

  --text-display: 6.125rem;            /* 98px */
  --text-display--line-height: 1.04;
  --text-display--letter-spacing: -1.8px;
  --text-display--font-weight: 450;

  --text-h1: 4.5rem;                    /* 72px */
  --text-h1--line-height: 1.1;
  --text-h1--letter-spacing: -1.5px;
  --text-h1--font-weight: 450;

  --text-h2: 2.625rem;                  /* 42px */
  --text-h2--line-height: 1.04;
  --text-h2--letter-spacing: -0.73px;
  --text-h2--font-weight: 450;

  --text-body: 1.09375rem;              /* 17.5px */
  --text-body--line-height: 1.45;
}
```

- Ukuran mobile ditangani di komponen dengan breakpoint, misalnya `text-5xl sm:text-h1`. Skala kecil bawaan (`text-xs` … `text-xl`) tetap boleh untuk label/caption.
- Geist dimuat sebagai variable font, jadi weight 450 tersedia.
- Heading dan tombol memakai `font-heading` (450) sebagai pengganti `font-bold`/`font-semibold`.
- `text-[11px]` → `text-xs`. Hero `text-[13.8vw]` dibiarkan, karena fluid by design.

### 3.5 Spacing

Tetap memakai `--spacing` bawaan Tailwind v4 (0.25rem). Aturannya: pakai kelipatan genap (`2, 4, 6, 8, 12, 18`… = 8, 16, 24, 32, 48, 72px). Ini diaudit saat migrasi, tanpa token baru.

## 4. Rencana Migrasi (bertahap, satu PR per fase)

1. **Fondasi.** Tambah token di `globals.css`; update `body` di `layout.tsx` ke `bg-surface text-fg`; ubah `themeColor` ke `#FFFFFF` / `#121317`; ubah dot grid `30px` → `32px`. Belum ada komponen yang diubah, jadi tampilan hampir sama.
2. **Layout.** `Navbar`, `Footer`, `ThemeToggle`, `LanguageToggle`, `ScrollToTop`.
3. **Sections.** `Hero`, `Statement`, `Features`, `Products`, `Faq`, `CommunityCta`.
4. **UI kecil & cleanup.** `DesktopSpotlightCard`, `CustomCursor`, `AmbientBackgroundGlow`, lalu hapus sisa `shadow-*`.

Resep class per komponen (dipakai saat migrasi):

| Komponen | Class |
|----------|-------|
| Button primary | `rounded-full bg-accent text-on-accent pl-6 pr-4 py-2.5 font-heading hover:opacity-90` |
| Button secondary | `rounded-full border border-line bg-elevated text-fg pl-6 pr-4 py-2.5` |
| Card | `rounded-xl bg-elevated border border-line p-6 sm:p-12` (tanpa shadow) |
| Chip | `rounded-full bg-subtle text-muted px-3 py-1 text-xs` |
| Link | `text-accent hover:underline` |

## 5. Kriteria Selesai

- `grep -rE "zinc-|emerald-|rose-|shadow-" src` tidak menemukan apa pun. Hijau semangka hanya dipakai lewat token `brand` / `brand-fg`.
- `grep -rE "rounded-(3xl|4xl)" src` kosong.
- `bun run build` dan `bun run lint` lolos.
- Light dan dark mode dicek manual di mobile (375px) dan desktop (1440px). Tidak ada teks yang kontrasnya turun di bawah WCAG AA (4.5:1 untuk body).

## 6. Keputusan (2026-12-05)

1. **Aksen hijau semangka: dipertahankan.** Hijau jadi satu-satunya warna brand lewat token `brand` / `brand-fg`, dan tempat pemakaiannya tetap seperti sekarang: kursor ketik, checkmark, hover heading, dan label kecil. Tidak dipakai untuk tombol utama atau background besar. Merah (`rose-*`) tidak dijadikan token. `selection:bg-rose-500` diganti `selection:bg-brand`, dan hover Footer `rose`/`blue` (Instagram, Facebook) dipindah ke `brand-fg` di tahap 2. Ikon matahari `amber` di ThemeToggle diganti warna teks biasa.
2. **Glow/blur dekoratif: dihapus** di tahap 3–4 (glow Hero, `AmbientBackgroundGlow`). `backdrop-blur` di Navbar dan dropdown tetap.
3. **Nilai dark mode: sesuai tabel 3.2.**
4. **Wordmark footer ("Suika Studio" / "Developers") tetap bold.** Dikonfirmasi 2026-12-05: wordmark diperlakukan sebagai logo, bukan heading, jadi dikecualikan dari aturan weight 450.

## 7. Catatan Tahap 3 (2026-12-05)

- **Ukuran heading section dipertahankan** (`text-3xl sm:text-5xl lg:text-6xl`); yang berubah hanya weight (450) dan warna. Hanya hero yang memakai token `md:text-h1 lg:text-display`.
- **Tag Fake Saldo** yang tadinya biru (`sky`) sekarang `text-muted`, karena biru di luar palet. Tag Suika Bot tetap hijau (`brand-fg`).
- **Kartu produk** tidak lagi memakai gradient hijau/biru dan shadow. Sekarang `bg-surface` + `border-line` di atas section `bg-elevated`.
- **Section Products & FAQ**: `backdrop-blur-xs` dihapus dan latarnya diganti `bg-elevated`.
- **Glow Hero** (`blur-[150px]` rose/emerald) dihapus, begitu juga `drop-shadow-xl` pada logo hero.
- **Pengecualian palet mentah:** lightbox gambar, badge zoom mobile, dan pill "Visit Page" sengaja memakai `grey-*` langsung (bukan token semantik), karena selalu tampil di atas gambar dan harus sama di light maupun dark mode.
- **Ditunda ke tahap 4:** prop `glowColor` (hijau dan biru) di `DesktopSpotlightCard`.

## 8. Catatan Tahap 4 (2026-12-05)

- **`AmbientBackgroundGlow` dihapus** (file dan pemakaiannya di `page.tsx`).
- **`DesktopSpotlightCard`**: prop `glowColor` dihapus. Sorotan sekarang netral dan ikut tema: `color-mix(in oklab, var(--fg) 6%, transparent)`. Efek miring 3D tetap.
- **`CustomCursor`**: titik pakai `bg-fg`, lingkaran diam `border-fg/35`, saat hover `border-brand bg-brand/15`. `backdrop-blur-2xs` dihapus.
- **Kriteria grep (bagian 5) lolos**: tidak ada `zinc-`, `emerald-`, `rose-`, `shadow-`, atau `rounded-3xl/4xl` di `src`, dan tidak ada hex/rgba di komponen.
- **Blur yang tetap ada** karena berfungsi: `backdrop-blur-md` di navbar, dropdown, lightbox, dan ScrollToTop, serta `blur-[3px]` untuk animasi muncul teks di `FlowingText`.
- **Bug lama ditemukan (sudah diperbaiki):** grid proyek di `Products.tsx` (`grid-cols-12` + `xl:gap-28`) punya total gap 1232px, lebih lebar dari container ±1041px di layar 1280px. Semua kolom jadi 0px dan kartu gambar meluber ke kanan layar. **Perbaikan:** grid diganti `lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]` dengan satu gap, dan `lg:col-span-5/7` dihapus. Proporsi 5:7 tetap. Sudah dicek di lebar 375, 1024, 1280, 1440, dan 1920px; tidak ada lagi overflow horizontal.

## 9. Perbaikan Hero di Layar Pendek (2026-12-05)

- **Masalah:** di laptop 1366×768 (area halaman ±646px) dan 1280×720, tombol CTA hero terdorong di bawah layar. Isi hero (logo 128px + judul 98px dua baris + subtitle + tombol + padding) lebih tinggi dari area yang tersedia.
- **Solusi:** variant baru `short` di `globals.css`: `@custom-variant short (@media (min-width: 64rem) and (max-height: 50rem))`, yaitu desktop dengan tinggi viewport ≤ 800px. Di kondisi itu hero memakai logo `h-20`, judul `text-h1` (72px), subtitle `text-xl`, jarak lebih rapat (`mb-6`, `mt-6`, `mt-8`), dan padding section `py-8`. Layar yang lebih tinggi dan mobile tidak berubah.
- **Dicek:** tombol terlihat di 1366×646, 1280×600, 1366×768, 1440×900, 1920×950, dan 390×700.

---

# Design: Halaman Brand Guidelines (`/brand-guidelines`)

> Status: **Selesai — keputusan di 10.10, diimplementasi 2026-12-05**
> Tanggal: 2026-12-05
> Mengikuti token & aturan di "UI Guideline (Design System)" `AGENTS.md`

## 10.1 Tujuan

Satu halaman publik yang menjelaskan cara memakai identitas Suika Studio dengan benar: logo, warna, tipografi, penulisan nama, dan unduhan aset. Pembacanya kolaborator, partner, media, atau anggota komunitas yang butuh logo dan aturannya.

Akses halaman ini lewat link di footer. Halaman ini tidak masuk navbar utama.

## 10.2 Referensi (struktur saja, bukan konten)

| Sumber | Yang diambil polanya |
|--------|----------------------|
| Netflix Brand Site (`brand.netflix.com/en/assets/logos`) | Satu halaman bersection: simbol vs wordmark, swatch warna lengkap (RGB/HEX), clearspace berbasis bagian logo, uji keterbacaan logo di skala 0–100% hitam dengan rasio kontras, tombol unduh di atas |
| GoPay Logo Guidelines V1 (PDF) | Daftar isi bernomor (01, 02, 03), anatomi logo (logogram + wordmark), 3 lockup (horizontal, vertikal, logogram) beserta kapan dipakai, clear space 50% dengan arsiran, ukuran minimum digital, grid "misuse" 3×3, aturan penulisan nama (Do/Don't) |
| Starbucks "We Proudly Serve" Logo Guidelines (PDF) | Clear space dalam persen ukuran logo, ukuran minimum web dalam px, aturan penulisan nama perusahaan, kontrol latar (rentang abu-abu yang boleh/tidak) |

Tidak ada teks, gambar, atau aset dari ketiga referensi yang disalin ke halaman.

## 10.3 Aset yang tersedia (`public/brand/`)

| File | Ukuran | Isi | Dipakai sebagai |
|------|--------|-----|-----------------|
| `logo-light.png` | 512×197 | Logogram + wordmark horizontal, teks gelap | Lockup horizontal untuk latar terang |
| `logo-dark.png` | 512×199 | Logogram + wordmark horizontal, teks putih | Lockup horizontal untuk latar gelap |
| `logo-title-down.png` | 1024×1024 | Logogram di atas, wordmark di bawah, teks gelap | Lockup vertikal untuk latar terang |
| `logo-title-down-dark.png` | 1024×1024 | Sama, teks putih (dibuat dari `logo-title-down.png`: piksel teks di baris ≥812px diganti putih, alpha/tekstur crayon dipertahankan, outline semangka tetap hitam seperti `logo-dark.png`) | Lockup vertikal untuk latar gelap |
| `logo-icon.png` | 512×512 | Semangka saja | Logogram (avatar, favicon, ruang sempit) |
| `og-image.png` | 1200×630 | Gambar share sosial | Tidak masuk daftar unduhan |

Semua aset berformat PNG transparan; belum ada SVG.

## 10.4 Warna logo (diambil dari piksel `logo-icon.png`)

| Nama usulan | HEX | RGB | Bagian logo |
|-------------|-----|-----|-------------|
| Merah Semangka | `#EE1A22` | 238 26 34 | Daging buah |
| Hijau Suika | `#B4E41C` | 180 228 28 | Kulit |
| Krem Biji | `#F4ECC4` | 244 236 196 | Mata / biji terang |
| Garis Arang | `#121317` | 18 19 23 | Outline crayon (disamakan dengan `grey-1200`) |

Warna-warna ini **khusus untuk logo dan ilustrasi**. UI website tetap memakai palet monokrom dan aksen `brand` (emerald) dari `AGENTS.md`. Di halaman ini warna logo hanya muncul sebagai isi swatch, tidak sebagai warna komponen.

## 10.5 Struktur halaman

Urutan section, dengan nomor ala daftar isi:

0. **Header halaman.** Label mono `BRAND GUIDELINES`, judul H1 "Suika Studio Brand", satu paragraf pengantar, keterangan versi (`v1 · Desember 2026`), dan tombol primary "Unduh aset" yang loncat ke section 05.
1. **01 Logo**
   - *Anatomi.* `logo-light.png` besar dengan dua label garis bawah: "Logogram" dan "Wordmark".
   - *Lockup.* Tiga kartu: Horizontal (utama, dipakai hampir di semua tempat), Vertikal (ruang tinggi/sempit), Logogram (avatar, favicon, ruang sangat kecil). Setiap kartu memuat pratinjau dan satu kalimat kapan dipakai.
   - *Clear space.* Diagram logo dengan area arsiran di sekelilingnya (CSS `repeating-linear-gradient`, tanpa gambar tambahan). Nilai di 10.9.
   - *Ukuran minimum.* Logo dirender pada ukuran minimum aslinya, dengan label px.
   - *Latar & kontras.* Strip 7 kotak latar dari `grey-0` sampai `grey-1200`. Di tiap kotak ditampilkan versi logo yang benar (`logo-light` di latar terang, `logo-dark` di latar gelap) plus rasio kontras teks wordmark vs latar, dihitung di build time dari hex token.
   - *Jangan.* Grid 3×2 dari logo asli yang dimanipulasi CSS: diputar, ditarik/penyok, warnanya diubah (`hue-rotate`), diberi bayangan, dimasukkan ke bentuk, di latar dengan kontras rendah. Tiap kartu diberi ikon ✕ dan caption.
2. **02 Warna**
   - *Warna logo.* 4 swatch dari 10.4.
   - *Warna UI.* Swatch token semantik dari `AGENTS.md`: Surface, Elevated, Text, Muted, Border, Accent, Brand.
   - Tiap swatch: blok warna, nama, HEX, RGB, dan tombol salin HEX (ikon Copy → Check selama 1,5 detik, teks status lewat `aria-live`).
3. **03 Tipografi**
   - *Lettering logo.* Nama font DK Cool Crayon dan tempat pemakaiannya. Bentuk tampilannya tergantung keputusan lisensi (10.9 poin 1).
   - *Font UI.* Specimen Geist Sans: Display 98px, H1 72px, H2 42px, Body 17,5px, masing-masing dengan label ukuran/line-height/weight dari token. Geist Mono untuk label dan kode.
4. **04 Penulisan Nama**
   - Benar: `Suika Studio`, `Suika Bot`, `Fekk Saldo` (diganti dari `Fake Saldo`, lihat 13.2), `suikastd.dev` (domain selalu huruf kecil).
   - Salah: `SuikaStudio`, `suika studio`, `SUIKA STUDIO` di kalimat biasa (huruf kapital semua hanya boleh di label mono).
   - Format sama dengan grid Do/Don't di section 01.
5. **05 Unduh Aset**
   - Kartu per file (5 file dari 10.3, tanpa `og-image.png`): pratinjau di atas latar yang sesuai, nama varian, format, dimensi, ukuran file, dan tombol `<a href download>`.
   - Catatan kecil: "Butuh format lain (SVG/PDF)? Hubungi kami lewat GitHub/Instagram".

## 10.6 Layout & interaksi

- **Desktop (≥1024px):** dua kolom. Kiri, daftar isi sticky (`top-24`) berisi 5 nomor section dengan scroll-spy (item aktif `bg-subtle text-fg`, seperti navbar). Kanan, konten dengan `max-w-5xl`.
- **Mobile:** daftar isi berubah jadi baris chip horizontal yang bisa di-scroll di bawah header halaman.
- **Kartu:** `rounded-xl bg-elevated border border-line`, tanpa shadow. Pratinjau logo memakai latar tetap (`grey-0` / `grey-1200`) supaya tidak ikut berubah dengan tema.
- **Jarak antar-section:** `py-18` (72px), sesuai guideline.
- **Tanpa animasi baru.** `FlowingText` dan typewriter tidak dipakai di sini supaya konten referensi cepat terbaca.
- Light/dark mode dan ID/EN mengikuti toggle yang sudah ada.

## 10.7 File yang akan dibuat/diubah

| File | Perubahan |
|------|-----------|
| `src/app/brand-guidelines/page.tsx` | Baru. Server component: `metadata` (title "Brand Guidelines", canonical `/brand-guidelines`), merender `Navbar`, isi halaman, dan `Footer` |
| `src/components/brand/*.tsx` | Baru. Satu file per section (`BrandHeader`, `LogoSection`, `ColorSection`, `TypographySection`, `NamingSection`, `DownloadSection`), plus `BrandToc`, `ColorSwatch`, `UsageCard` |
| `src/data/brand.ts` | Baru. Data warna, varian logo, daftar unduhan |
| `src/i18n/dictionaries.ts` | Tambah key `brand` (id & en) dan label link footer |
| `src/components/layout/Footer.tsx` | Tambah link "Brand Guidelines" di baris link bawah |
| `src/components/layout/Navbar.tsx` | Link `#showcase`/`#about`/`#faq` diubah jadi `/#showcase` dst., supaya tetap jalan dari `/brand-guidelines`. Scroll-spy hanya aktif di halaman utama |
| `src/app/sitemap.ts` | Tambah entri `/brand-guidelines` |
| `src/app/globals.css` | Token `brand` / `brand-fg` diganti ke hijau logo (lihat 10.10 poin 3) |
| `src/app/page.tsx` | `selection:text-white` → `selection:text-grey-1200` (teks gelap di atas lime) |

Tidak ada dependency baru. Salin HEX memakai `navigator.clipboard`; kontras dihitung dengan fungsi kecil di `src/data/brand.ts`.

## 10.8 Kriteria selesai

- `/brand-guidelines` ter-generate sebagai `out/brand-guidelines.html`. Cloudflare Pages menyajikannya di `/brand-guidelines` tanpa konfigurasi tambahan.
- Link footer menuju `/brand-guidelines`, dan link navbar dari `/brand-guidelines` kembali ke section di halaman utama.
- Kelima file logo di 10.3 (tanpa `og-image.png`) bisa diunduh dengan nama file yang benar.
- Lolos aturan `AGENTS.md`: hanya token, tanpa shadow, radius dari skala, weight heading 450.
- `bun run lint` dan `bun run build` lolos. Dicek di 375px dan 1440px, light dan dark, ID dan EN.
- File font tidak ada di `public/` atau di bundle, kecuali opsi lisensi 10.9 poin 1A dipilih.

## 10.9 Keputusan yang dibutuhkan (terjawab di 10.10)

1. **Lisensi font DK Cool Crayon (penting).** File di `Downloads/dk_cool_crayon/` adalah **versi demo**. Lisensinya (Hanoded Fonts) hanya mengizinkan pemakaian pribadi non-komersial, dan secara eksplisit melarang:
   - pemakaian sebagai webfont (poin 4.viii);
   - menaruh font di website untuk diunduh orang (poin 3).

   Pilihan:
   - **A. Beli lisensi webfont** dari hanodedfonts.com / MyFonts / Fontspring, lalu pasang lewat `next/font/local`. Specimen bisa tampil hidup (alfabet A–Z, angka).
   - **B. (Rekomendasi untuk sekarang) Jangan embed fontnya.** Section tipografi cukup menyebut nama font dan pembuatnya dengan link, lalu memakai potongan wordmark dari logo yang sudah ada sebagai contoh visual. Kalau nanti lisensi dibeli, tinggal upgrade ke A.

   Terpisah dari halaman ini: kalau wordmark di logo dibuat dengan font demo ini, pemakaian logonya di situs komersial juga sebaiknya dicek ulang dengan lisensinya.
2. **Angka clear space & ukuran minimum** (usulan, karena belum ada aturan resmi):
   - Clear space = 25% tinggi logogram di semua sisi.
   - Lockup horizontal minimal 120px lebar (digital).
   - Logogram minimal 24px. Di bawah itu, tekstur crayon dan mata semangka tidak terbaca.
3. **Dua warna hijau.** Hijau di logo adalah lime `#B4E41C`, sedangkan aksen UI website adalah emerald `#10B981`. Pilihannya: biarkan berbeda (logo vs UI) dan dicatat sebagai dua peran berbeda, atau samakan aksen UI dengan hijau logo (perlu cek kontras, karena lime di atas putih kontrasnya rendah).
4. **Nama warna logo:** "Merah Semangka", "Hijau Kulit", "Krem Biji", "Garis Arang". Setuju, atau ada nama lain?
5. **Route:** `/brand` (rekomendasi, pendek) atau `/brand-guidelines`?
6. **Lockup vertikal versi teks putih** belum ada. Untuk sementara lockup vertikal hanya ditampilkan di latar terang. Mau dibuatkan versi gelapnya nanti?

## 10.10 Keputusan (2026-12-05)

1. **Font: opsi B.** DK Cool Crayon tidak di-embed dan tidak ditaruh di `public/`. Section tipografi menyebut nama font + pembuatnya (Hanoded Fonts / David Kerkhoff) dengan link, dan memakai potongan wordmark dari `logo-light.png` / `logo-dark.png` sebagai contoh visual.
2. **Clear space & ukuran minimum: dicoba dulu** dengan nilai usulan (25% tinggi logogram; horizontal ≥120px; logogram ≥24px). Bisa disesuaikan setelah dilihat di halaman.
3. **Hijau UI disamakan dengan hijau logo `#B4E41C`.** Karena kontras lime di atas putih hanya 1.49:1, token dibagi dua:

   | Token | Light | Dark | Dipakai untuk |
   |-------|-------|------|---------------|
   | `brand` | `#B4E41C` | `#B4E41C` | Isian/dekorasi: kursor ketik, centang, selection, ring kursor |
   | `brand-fg` | `#617B0F` | `#B4E41C` | Teks: tag Suika Bot, hover heading, hover link footer |

   - `#617B0F` adalah hue lime yang sama (74°) dengan lightness diturunkan. Kontrasnya 4.83:1 di putih dan 4.59:1 di `elevated`, jadi lolos AA.
   - `#B4E41C` di latar gelap: 12.42:1.
   - Selection teks memakai teks gelap (`grey-1200`), bukan putih.
   - Kursor ketik dan ring kursor lime di latar putih kontrasnya rendah (1.49:1); ini dekoratif, jadi diterima, tapi perlu dicek secara visual.
4. **Nama warna:** "Merah Semangka", "Hijau Suika", "Krem Biji", "Garis Arang".
5. **Route: `/brand-guidelines`.**
6. **Lockup vertikal versi gelap dibuat:** `public/brand/logo-title-down-dark.png` (lihat tabel 10.3).

## 10.11 Revisi 1 (2026-12-05)

Permintaan setelah melihat versi pertama:

1. **Penulisan Nama.**
   - Contoh "Suika Bot" dihapus dari daftar benar.
   - Diganti contoh kolaborasi: `Suika Studio × Nama Partner`, pakai tanda kali (×) dengan spasi di kedua sisi.
   - Hasilnya 3 benar (Suika Studio, Suika Studio × Partner, suikastd.dev) dan 3 salah, jadi grid 3 kolom terisi penuh.
2. **Tanda silang "Jangan" jadi merah.**
   - Token baru `danger` = `#EE1A22` (Merah Semangka dari logo), sama di light dan dark.
   - Hanya dipakai untuk penanda "jangan" atau salah, bukan tombol atau latar besar.
   - Ikon ✕ putih di atas merah: 4.0:1, cukup untuk elemen grafis (minimal 3:1).
   - `AGENTS.md` bagian Pengecualian ikut diperbarui.
3. **"Jangan" untuk logo ditambah jadi 12** (grid 3×4). Enam yang baru:
   - Menukar posisi logogram dan wordmark.
   - Mengetik ulang wordmark dengan font lain.
   - Mengubah proporsi logogram dan wordmark.
   - Memotong logo.
   - Latar yang terlalu ramai.
   - Mengurangi opacity.
   - Semua dibuat dari file logo asli dengan CSS: crop pakai `object-position`, pola latar pakai `repeating-conic-gradient` dari token grey.
4. **Baru: "Jangan" khusus logogram (semangka)**, setara "things to avoid" untuk simbol di brand site Netflix. Grid 2 kolom, jadi 4 kolom di layar ≥1536px:
   - Diputar.
   - Dicerminkan.
   - Ditarik.
   - Warna diganti.
   - Diberi efek.
   - Dipotong.
   - Dijadikan siluet satu warna.
   - Dipakai sebagai pengganti huruf dalam kata.
5. **Warna antarmuka: HEX dan RGB tidak boleh turun baris.**
   - Teks HEX/RGB `whitespace-nowrap`.
   - Tombol salin pindah ke baris nama.
   - Grid 1 kolom → 2 kolom (sm) → 4 kolom (xl, ≥1280px). Di 4 kolom setiap kartu masih cukup lebar untuk `RGB 255 255 255` satu baris.
6. **Tipografi ditambah:**
   - *Karakter.* Specimen "Aa" besar dan set karakter Geist Sans dan Geist Mono.
   - *Weight.* 400 (body) dan 450 (heading); tidak memakai bold.
   - *Hierarki.* Contoh komposisi: label mono, heading, body, dan tombol.
   - *Jangan.* 6 contoh: heading bold, mencampur banyak font, huruf kapital semua untuk paragraf, teks berkontras rendah, teks ditarik, dan paragraf panjang berwarna hijau.
7. **Section baru "Contoh Penerapan"** (sebelum Unduh Aset, jadi section 05; Unduh Aset jadi 06).
   - Enam mockup: kaos, website, video, papan iklan, profil media sosial, dan kartu nama.
   - Semua digambar dengan SVG/CSS dari token grey plus file logo asli. Tanpa foto dan tanpa aset pihak lain.
   - Latar mockup tetap, tidak ikut tema.

## 10.12 Revisi 2 (2026-12-05)

1. **Contoh partner di Penulisan Nama dihapus.**
   - Catatan soal tanda × di Penulisan Nama juga dihapus.
   - Layout jadi dua baris terpisah: baris "Benar" (Suika Studio, suikastd.dev) dan baris "Jangan" (3 contoh).
2. **Blok baru di 01 Logo: "Logo bersama partner" (co-branding).**
   - Contoh logo partner memakai logo fiktif generik (lingkaran + teks "Logo Partner"), dibuat dengan HTML/CSS. Bukan merek sungguhan.
   - Aturannya:
     - Tinggi visual kedua logo disamakan.
     - Dipisah garis tipis atau tanda ×.
     - Jarak minimal x (ruang kosong logo) di kedua sisi pemisah.
     - Logo partner tidak diubah warnanya.
   - Isinya 2 contoh benar (garis pemisah di latar terang, tanda × di latar gelap) dan 4 contoh salah, semuanya di grid 2 kolom:
     - Ukuran tidak seimbang.
     - Terlalu rapat tanpa pemisah.
     - Logo partner diwarnai ulang agar "serasi".
     - Pemisah tebal atau berwarna.
3. **Contoh Penerapan memakai foto asli bila tersedia.**
   - Foto ditaruh di `public/brand/applications/<id>.jpg` (`shirt`, `web`, `video`, `billboard`, `social`, `card`).
   - Path didaftarkan di `applicationPhotos` (`src/data/brand.ts`).
   - Selama foto belum ada, mockup ilustrasi tetap dipakai.
   - Foto harus dibuat sendiri, atau berlisensi komersial dengan logo Suika Studio asli. Jangan memakai foto yang memuat merek lain.

## 10.13 Revisi 3 (2026-12-05)

1. **Bug: diagram ruang kosong gepeng di mobile.**
   - Penyebab: logo diberi tinggi tetap 96px. Di layar sempit (±300px) lebarnya dipaksa menyusut.
   - Perbaikan: diagram memakai container query. Logo mengikuti lebar (maks. 288px), dan ruang kosong `x` dihitung dari lebar container: `x = 0.25 × tinggi logo = 0.25 × (197/512) × lebar logo`, jadi padding ≈ 8cqw. Rasionya tetap benar di semua ukuran.
2. **Mode mobile (<640px) dibuat lebih ringkas:**
   - *Swatch warna:* jadi baris horizontal. Kotak warna 64px di kiri, nama/HEX/RGB di kanan, tombol salin di ujung. Mulai `sm` kembali jadi kartu.
   - *Kartu do/don't:* tinggi pratinjau 176px → 128px, padding lebih kecil.
   - *Pratinjau lain* (anatomi, lockup, ruang kosong, ukuran minimum, latar & kontras, lettering, contoh penerapan, unduhan) dikecilkan dengan rasio yang sama.
   - *Jarak antar-section:* 72px → 48px di mobile.
   - *Specimen huruf:* "Aa" dan contoh teks diturunkan satu tingkat.
3. **Latar gradasi yang berubah per section saat scroll** (terinspirasi brand site Netflix; implementasinya milik sendiri).
   - Lapisan `fixed` di belakang konten berisi dua radial gradient lembut (kanan atas dan kiri bawah) dari warna logo.
   - Warnanya berganti sesuai section aktif:

     | Section | Warna 1 | Warna 2 |
     |---|---|---|
     | Logo | Merah Semangka | Hijau Suika |
     | Warna | Hijau Suika | Krem Biji |
     | Tipografi | Krem Biji | Merah Semangka |
     | Penulisan Nama | Hijau Suika | Merah Semangka |
     | Contoh Penerapan | Krem Biji | Hijau Suika |
     | Unduh Aset | Merah Semangka | Krem Biji |

   - Opacity 24% / 18% lewat `color-mix`, supaya kartu dan teks tetap terbaca.
   - Transisinya crossfade opacity 1 detik antar-lapisan, karena gradient tidak bisa dianimasikan langsung. Tanpa animasi bila `prefers-reduced-motion`.
   - Section aktif memakai scroll-spy yang sama dengan daftar isi (hook `useActiveBrandSection`).
   - **Pengecualian aturan AGENTS.md** ("warna brand bukan untuk background besar"): hanya berlaku di halaman `/brand-guidelines`, atas permintaan pemilik. AGENTS.md ikut diperbarui.

## 10.14 Revisi 4 (2026-12-05): progress bar per section di mobile

- Di bawah baris chip daftar isi (hanya <1024px) ada bar setinggi 2px, dibagi 6 segmen, satu per section, dengan jarak 4px.
- Isi tiap segmen = seberapa jauh section itu sudah dibaca, diukur dari garis 35% tinggi layar:
  - Section yang sudah lewat: penuh.
  - Section yang sedang dibaca: sebagian.
  - Section berikutnya: kosong.
- Warna: track `line`, isi `brand` (Hijau Suika). Ini termasuk "detail kecil" yang diizinkan AGENTS.md.
- Diperbarui saat scroll lewat `requestAnimationFrame`, dan langsung menulis `transform: scaleX()` ke elemen supaya tidak me-render ulang React.
- `aria-hidden`, karena chip aktif sudah memberi tahu posisi.

## 10.15 Revisi 5 (2026-12-05)

1. **Grid lebih padat (3–4 kolom) supaya tidak makan tempat.**
   - "Jangan" logo (12): 2 → 3 (lg) → 4 kolom (xl).
   - "Jangan" logogram (8): 2 → 4 kolom (xl).
   - Co-branding: 6 kartu dalam satu grid 2 → 3 kolom (xl).
   - Tinggi pratinjau kartu do/don't jadi 144px di desktop, dan isi pratinjau dikecilkan agar muat di kartu ±200px: logo maks. 144px, logogram 80px, teks contoh 1–2 tingkat lebih kecil.
2. **Co-branding memakai patokan jarak, bukan pemisah.** Garis | dan tanda × dihapus.
   - *Satuan jarak = 1 logogram* (dilonggarkan jadi ½ logogram di 10.19). Jarak antara logo Suika Studio dan logo partner minimal selebar logogram semangka pada ukuran yang sedang dipakai. Perannya sama seperti huruf "T" di panduan Netflix, tapi memakai bentuk milik kita sendiri.
   - *Tinggi sama.* Logo partner setinggi lockup Suika Studio.
   - *Diagram utama:* logo Suika Studio, logogram samar (grayscale, opacity rendah, kotak putus-putus) di celah sebagai alat ukur, lalu logo partner fiktif. Garis bantu putus-putus atas-bawah menunjukkan tinggi yang sama, dengan label "1 logogram" dan "tinggi sama".
   - *Contoh benar (2):* latar terang dan latar gelap.
   - *Contoh salah (4):*
     - Ukuran tidak seimbang.
     - Lebih rapat dari satu logogram.
     - Logo partner diwarnai ulang.
     - Menambahkan garis, ×, atau elemen lain di antara logo.
3. **Unduh Aset lebih ringkas.** Grid 2 → 3 (lg) → 5 kolom (xl), pratinjau 96px, padding 16px, metadata dua baris (format dan dimensi, lalu ukuran file), tombol lebih kecil.

## 10.16 Revisi 6 (2026-12-05): foto asli di Contoh Penerapan

- Mockup ilustrasi diganti 6 foto dari pemilik: papan iklan, poster, stiker laptop, tas kanvas, kaos, dan gantungan kunci.
- Disimpan di `public/brand/applications/<id>.jpg`, dikecilkan ke 1920×1072 (JPEG q80, progressive, ±200–330 KB), karena `images.unoptimized` membuat file disajikan apa adanya.
- **Tanpa keterangan per foto** (seperti galeri di brand site Netflix). Hanya judul section dan satu kalimat pengantar. Teks alt per foto tetap ada untuk aksesibilitas (`applications.photos` di dictionary).
- Layout: foto pertama (papan iklan) dan terakhir (gantungan kunci) selebar penuh, empat lainnya grid 2×2. Di mobile, satu kolom.
- `ApplicationMockups.tsx` dan `applicationPhotos` dihapus karena tidak dipakai lagi.

## 10.17 Perbaikan kecil (2026-12-05)

- Di akhir halaman, daftar isi sticky menempel ke garis footer karena area konten langsung bersambung ke footer. `main` diberi `pb-12 sm:pb-24` (48px / 96px), jadi ada jarak antara akhir konten dan daftar isi dengan footer.

## 10.18 Foto co-branding di Contoh Penerapan (2026-12-05)

- Foto ketujuh `cobrand.jpg`: logo Suika Studio bersama logo HUT ke-80 RI di atas foto keyboard. Di-crop tengah ke rasio galeri (1920×1072).
- Urutan galeri: papan iklan (lebar), poster + stiker, co-branding (lebar), tas + kaos, gantungan kunci (lebar). Foto lebar ditentukan per id, bukan per posisi.

## 10.19 Revisi 7 (2026-12-05)

1. **Jarak co-branding dilonggarkan: minimal ½ logogram** (sebelumnya 1 logogram).
   - Alasan: komposisi nyata (foto HUT ke-80) memakai celah ±½ logogram dan sudah terasa cukup lega.
   - Diagram menampilkan setengah logogram samar di celah, dengan label "½ logogram".
   - Contoh benar memakai celah 16px untuk logo setinggi 32px. Contoh salah "terlalu rapat" tetap 4px.
   - Teks pengantar, caption benar #1, dan caption salah #2 diperbarui (ID/EN).
2. **Latar gradasi saat scroll juga dipakai di landing page (`/`).**
   - Komponen dipisah jadi reusable: `src/components/ui/ScrollBackdrop.tsx` (lapisan crossfade) dan `src/components/ui/useActiveSection.ts` (scroll-spy generik). `BrandBackdrop` dan `useActiveBrandSection` memakai keduanya.
   - Warna per section beranda:

     | Section | Warna 1 | Warna 2 |
     |---|---|---|
     | Hero (`#hero`, id baru) | Merah Semangka | Hijau Suika |
     | Manifesto | Hijau Suika | Krem Biji |
     | Showcase | Krem Biji | Merah Semangka |
     | About | Hijau Suika | Merah Semangka |
     | FAQ | Merah Semangka | Krem Biji |
     | Community | Hijau Suika | Krem Biji |

   - Opacity sama dengan halaman brand (24% / 18%).
   - Showcase dan FAQ memakai `bg-elevated` solid yang menutup gradasi. Latarnya diubah ke `bg-elevated/60`, jadi tetap terasa "naik" tapi warna gradasi tembus tipis. Kartu di dalamnya tetap solid.
   - Lapisan dot grid beranda tetap di atas gradasi.
   - **AGENTS.md:** pengecualian latar berwarna diperluas ke `/` dan `/brand-guidelines`.

## 10.20 Animasi "DEVELOPERS" di footer (2026-12-05)
- Tujuan: baris "DEVELOPERS" di bawah wordmark footer terasa "developer", terinspirasi rasa melayang antigravity.google (bukan salinan).
- **Melayang:** tiap huruf naik-turun pelan (`letter-float`, 5s, ease-in-out, ±0.15em) dengan delay bertahap per huruf sehingga membentuk gelombang. Token `--animate-letter-float` di `@theme`.
- **Glitch kode:** tiap ±1s, 1–3 huruf acak sekaligus berganti cepat ke 5 glyph kode (`01<>/{}[]#$%&*+=_`, 45ms per glyph; revisi dari 1.6s/1 huruf/70ms atas permintaan user) berwarna `brand-fg`, lalu kembali. Huruf asli tetap memegang lebarnya (invisible) agar justify tidak bergeser.
- Komponen baru `src/components/ui/GlitchLetters.tsx` (client). Interval hanya berjalan saat baris terlihat (IntersectionObserver); semua timer dibersihkan saat unmount.
- Aksesibilitas: teks asli di `sr-only`, huruf animasi `aria-hidden`. `prefers-reduced-motion`: tanpa float dan tanpa glitch.

# Design: Halaman Kebijakan Privasi (`/privacy-policy`)

> Status: **Diimplementasi 2026-12-05** (lihat 11.12)
> Mengikuti token & aturan di "UI Guideline (Design System)" `AGENTS.md`

## 11.1 Tujuan
- Satu kebijakan privasi pusat di `suikastd.dev/privacy-policy` untuk seluruh ekosistem: website ini, Fake Saldo, dan Suika Bot.
- Bagian umum (pengelola, hak pengguna, kontak) ditulis sekali; tiap layanan punya bagian sendiri dengan anchor tetap yang ditautkan dari subdomainnya.
- Dwibahasa ID/EN lewat `dictionaries.ts`, sama seperti halaman lain.
- Jujur dan spesifik: hanya menyebut pemrosesan yang benar-benar terjadi. Hal yang baru rencana (iklan, analytics) tidak ditulis sebagai fakta.

## 11.2 Fakta pemrosesan data (dari pemilik proyek, 2026-12-05)

| Layanan | Data | Untuk apa | Disimpan? |
|---|---|---|---|
| **suikastd.dev** | Pilihan tema (`suika_theme`) dan bahasa di `localStorage` perangkat | Mengingat preferensi tampilan | Hanya di perangkat pengguna, tidak dikirim ke server |
| | Log akses standar dari penyedia hosting (IP, user agent, waktu) | Operasional & keamanan hosting | Dikelola penyedia hosting |
| | Tidak ada form, akun, cookie, atau analytics | | |
| **Fake Saldo** | Data yang diketik di form (mis. rekening, nominal) | Dikirim ke backend untuk divalidasi dan diproses, lalu hasilnya dikembalikan | **Tidak disimpan**: tidak ada database atau penyimpanan lain, data hanya lewat |
| | Iklan: **rencana, belum ada** | | |
| **Suika Bot (website)** | Tidak ada form. Menampilkan info proyek, nomor bot, dan leaderboard 10 donatur teratas | Info & apresiasi donatur | Leaderboard menampilkan data donasi (lihat di bawah) |
| **Suika Bot (WhatsApp)** | Feedback: nama, nomor, pesan | Dibaca developer untuk perbaikan | Ya |
| | Donasi: nama (boleh anonim), nomor HP, nominal, pesan | Leaderboard & pencatatan donasi | Ya |
| | Percakapan AI | Riwayat percakapan agar AI punya konteks | Ya |
| | Perintah/pesan yang dikirim ke bot | Agar bot bisa merespons | Lihat 11.8 |

## 11.3 Temuan: copy situs yang bertentangan dengan fakta di atas
Copy berikut menyebut Fake Saldo "100% client-side / berjalan di browser", padahal data form dikirim ke backend (meski tidak disimpan). Harus diganti bersamaan dengan rilis kebijakan privasi agar tidak kontradiktif:
- `src/i18n/dictionaries.ts` deskripsi produk Fake Saldo (ID ±baris 187, EN ±baris 454).
- `src/i18n/dictionaries.ts` jawaban FAQ keamanan (±baris 220).
- `src/app/layout.tsx` deskripsi JSON-LD `WebApplication` Fake Saldo (±baris 182).
- `README.md` bagian Fake Saldo.
- Usulan pengganti: "Data yang kamu isi hanya diproses sesaat di server untuk membuat tampilan, lalu dibuang. Tidak ada yang disimpan atau dilacak."

## 11.4 Struktur halaman
Anchor memakai id bahasa-netral agar link dari subdomain tidak putus saat bahasa diganti.

1. **Header:** judul, "Berlaku sejak <tanggal>", "Terakhir diperbarui <tanggal>".
2. **Ringkasan** (`#summary`): 3 card per layanan, masing-masing 2–3 poin singkat ("Tidak menyimpan data", "Menyimpan feedback, donasi, riwayat AI") + link ke bagian lengkapnya.
3. **Tentang kebijakan ini & pengelola** (`#about`): siapa Suika Studio, layanan yang dicakup, kontak.
4. **Website suikastd.dev** (`#website`): localStorage, log hosting, tautan ke situs luar.
5. **Fake Saldo** (`#fekk-saldo`): data diproses di server tanpa disimpan; tanpa akun.
6. **Suika Bot** (`#suika-bot`): website (leaderboard publik) + bot WhatsApp (feedback, donasi, percakapan AI, pesan perintah). Tabel data → tujuan → masa simpan.
7. **Pihak ketiga** (`#third-parties`): hosting, WhatsApp/Meta, penyedia AI, pembayaran donasi (sesuai jawaban 11.8).
8. **Masa penyimpanan** (`#retention`).
9. **Hak kamu** (`#your-rights`): akses, koreksi, hapus, tarik persetujuan (merujuk UU PDP No. 27/2022) dan cara mengajukannya.
10. **Keamanan** (`#security`).
11. **Anak-anak** (`#children`).
12. **Perubahan kebijakan** (`#changes`).
13. **Kontak** (`#contact`).

## 11.5 Kalau nanti ada analytics, form, atau iklan
Bagian yang ditambahkan saat fiturnya benar-benar hidup (bukan sebelumnya):
- **Analytics:** nama layanan, data yang dikumpulkan, cookie atau tidak, cara menolak. Rekomendasi: analytics tanpa cookie (mis. Cloudflare Web Analytics, Plausible, Umami) agar tidak perlu banner persetujuan.
- **Form kontak/newsletter:** field yang diminta, tujuan, masa simpan, layanan email yang dipakai, cara berhenti berlangganan.
- **Iklan (mis. Google AdSense di Fake Saldo):** pengungkapan cookie pihak ketiga Google & partner, link ke kebijakan Google dan pengaturan iklan, cara opt-out. Untuk pengunjung EEA/UK/Swiss, Google mewajibkan banner persetujuan (CMP bersertifikasi). Ini menjadi satu-satunya alasan menambah banner cookie.
- **Halaman `/cookies`** terpisah hanya jika jumlah cookie sudah banyak.

## 11.6 Layout & interaksi
- Dokumen panjang yang enak dibaca: kolom teks `max-w-[72ch]`, body 17px, H2 per bagian, banyak ruang kosong.
- Desktop: daftar isi sticky di kiri, memakai pola `BrandToc` (scroll spy via `useActiveSection`). Mobile: daftar isi bisa dilipat di atas.
- Card ringkasan: `bg-elevated`, `rounded-xl` (36px), tanpa shadow, grid 3 kolom di desktop, 1 kolom di mobile.
- Tabel data: `rounded-lg` border `grey-100/200`; di mobile berubah jadi daftar bertumpuk agar tidak scroll horizontal.
- **Tanpa `ScrollBackdrop`**: AGENTS.md membatasi latar berwarna hanya di `/` dan `/brand-guidelines`. Halaman legal tetap polos.
- Footer: tautan "Kebijakan Privasi / Privacy Policy" di bottom bar.
- Subdomain: footer Fake Saldo → `suikastd.dev/privacy-policy#fekk-saldo`, Suika Bot → `#suika-bot` (dikerjakan di repo masing-masing).

## 11.7 File yang akan dibuat/diubah
- `src/app/privacy-policy/page.tsx` (+ `metadata`: title, description, canonical).
- `src/components/legal/` (`LegalToc`, `SummaryCards`, `DataTable`, `LegalSection`).
- `src/data/privacy.ts`: tanggal berlaku, id section, kontak.
- `src/i18n/dictionaries.ts`: `privacyPage` ID/EN.
- `src/components/layout/Footer.tsx`: link baru.
- `src/app/sitemap.ts`: entri `/privacy-policy`.
- Copy yang bertentangan (11.3).

## 11.8 Pertanyaan terbuka (perlu dijawab sebelum menulis isi)
1. **Pengelola:** ditulis "Suika Studio" saja, atau perlu nama penanggung jawab/badan usaha?
2. **Kontak privasi:** alamat email yang dipakai (mis. `privacy@suikastd.dev`)?
3. **Hosting:** penyedia untuk website ini, backend Fake Saldo, dan server Suika Bot (dan negara servernya, jika tahu)?
4. **Fake Saldo:** apakah backend memanggil layanan pihak ketiga saat validasi (mis. API cek nama rekening)? Apakah log server mencatat isi request?
5. **Suika Bot, AI:** penyedia model AI yang dipakai? Berapa lama riwayat disimpan? Bisakah pengguna menghapusnya sendiri (mis. perintah reset)?
6. **Suika Bot, donasi:** lewat layanan apa (QRIS/payment gateway/Saweria/dll.)? Leaderboard menampilkan apa saja (nama, nominal, pesan)? Nomor HP tidak pernah ditampilkan, benar?
7. **Suika Bot, pesan biasa:** apakah pesan perintah atau chat grup yang tidak terkait AI/feedback/donasi ikut disimpan atau dicatat di log?
8. **Masa simpan** feedback dan data donasi: selamanya, atau ada batas?
9. **Penghapusan data:** cara pengguna meminta hapus (perintah di bot, email, atau keduanya)?
10. **Usia minimum** pengguna bot?
11. **Tanggal berlaku** kebijakan.

## 11.9 Kriteria selesai
- Semua isi sesuai jawaban 11.8; tidak ada klaim yang tidak didukung fakta.
- Copy yang bertentangan (11.3) sudah diganti.
- Anchor `#website`, `#fekk-saldo`, `#suika-bot` stabil di kedua bahasa.
- Lolos lint, typecheck, build; layout dicek di 375px dan 1280px, light & dark.

## 11.10 Jawaban pemilik proyek (2026-12-05)
1. **Pengelola:** "Suika Studio".
2. **Kontak privasi:** `support@suikastd.dev`.
3. **Hosting:** semua frontend (suikastd.dev, Fake Saldo, situs Suika Bot) di **Cloudflare Pages**. Backend Fake Saldo dan Suika Bot **self-hosted** di server milik Suika Studio.
4. **Fake Saldo:** backend tidak memanggil layanan pihak ketiga dan tidak mencatat isi request. *(Sudah tidak berlaku sebagian, lihat 13.3.)*
5. **Riwayat AI:** disimpan sampai pengguna menghapusnya; tidak terhapus otomatis. Jika kapasitas penuh, riwayat lama tertimpa yang baru. Tiap pengguna bisa menghapus riwayatnya sendiri lewat perintah di bot. *Penyedia model AI belum dijawab.*
6. **Donasi:** lewat **Midtrans** (QRIS, GoPay, DANA, transfer bank, dll.). Leaderboard publik hanya menampilkan nama (atau "Anonim") dan nominal. Nomor HP hanya untuk mencocokkan donatur dengan nama yang sama, tidak pernah ditampilkan.
7. **Pesan biasa:** tidak disimpan atau dicatat. Hanya saat log development diaktifkan, pesan bisa muncul sementara di log.
8. **Masa simpan feedback & donasi:** tanpa batas waktu, dan tidak dipakai di luar tujuannya.
9. **Penghapusan data:** lewat email ke `support@suikastd.dev`; riwayat AI juga lewat perintah di bot.
10. **Usia:** pemilik tanya rekomendasi; lihat 11.11.
11. **Berlaku sejak:** 1 Januari 2027.

## 11.11 Catatan penulisan dari jawaban di atas
- **Usia (usulan):** website dan Fake Saldo terbuka untuk semua umur. Suika Bot mengikuti batas usia WhatsApp (minimal 13 tahun; di beberapa negara lebih tinggi). Pengguna di bawah 18 tahun (batas anak menurut hukum Indonesia, UU PDP mensyaratkan persetujuan orang tua untuk data anak) perlu izin orang tua/wali, terutama untuk donasi.
- **Masa simpan "selamanya"** ditulis sebagai "selama layanan masih berjalan, atau sampai kamu meminta penghapusan". Praktiknya sama, tapi sesuai prinsip UU PDP bahwa data disimpan selama masih dibutuhkan untuk tujuannya.
- **Log development** diungkapkan jujur: saat debugging, pesan bisa tercatat sementara di log server, hanya bisa diakses developer, dan dihapus setelah selesai. Log semacam ini sebaiknya tidak aktif di produksi.
- **Midtrans** dicantumkan sebagai pihak ketiga: data pembayaran (nomor kartu, akun e-wallet/bank) diproses Midtrans, bukan disimpan Suika Studio. Link ke kebijakan privasi Midtrans.
- **Cloudflare** dicantumkan sebagai pihak ketiga: memproses IP dan data teknis untuk mengirim halaman dan keamanan.
- **WhatsApp (Meta)** dicantumkan: pesan ke bot melewati WhatsApp dan tunduk pada kebijakan WhatsApp.
- **Penyedia AI:** menunggu jawaban; isi percakapan AI dikirim ke penyedia model untuk menghasilkan jawaban.

## 11.12 Implementasi (2026-12-05)
- Penyedia AI ditulis umum: "penyedia seperti OpenAI (ChatGPT), Google (Gemini), dan penyedia lain yang sejenis; penyedia bisa berganti". Muse belum disebut karena perusahaannya belum dipastikan.
- Usia mengikuti usulan 11.11 (bot ≥13 tahun mengikuti WhatsApp, <18 perlu izin orang tua/wali).
- Isi kebijakan disimpan di `src/i18n/privacy.ts` (bukan `dictionaries.ts`) karena panjang; konten berupa blok (`p`, `h3`, `list`, `table`, `parties`, `contact`); `{email}` dirender sebagai link mailto.
- `src/data/privacy.ts`: id section, tanggal berlaku/diperbarui, email.
- `BrandToc` dipecah: daftar isi generik dipindah ke `src/components/ui/SectionToc.tsx` dan dipakai kedua halaman; `useActiveBrandSection.ts` dihapus.
- Ringkasan berupa 3 card di atas daftar isi (`#summary`, tidak masuk daftar isi).
- Link kebijakan pihak ketiga diverifikasi 2026-12-05; Midtrans memakai `/id/privacy-notice` (ID) dan `/privacy-notice` (EN).
- Copy "100% client-side" diganti di deskripsi produk (ID/EN), JSON-LD Fake Saldo dan FAQ di `layout.tsx`, dan README.
- Waktu tanggapan permintaan data (keputusan pemilik, 2026-12-05): secepat mungkin, paling lambat 3×24 jam sejak permintaan diterima (diganti dari 2/7 hari kerja agar aman terhadap batas 3×24 jam di UU PDP).

# Design: Halaman Ketentuan Layanan (`/terms-of-service`)

> Status: **Diimplementasi 2026-12-05; default 12.4 dikonfirmasi (lihat 12.5)**
> Mengikuti token & aturan di "UI Guideline (Design System)" `AGENTS.md`

## 12.1 Tujuan
- Satu Ketentuan Layanan pusat untuk suikastd.dev, Fake Saldo, dan Suika Bot, dengan pola yang sama seperti `/privacy-policy` (bagian umum sekali + bagian per layanan dengan anchor tetap).
- Route `/terms-of-service`; `/tos` dan `/privacy` dialihkan (301) lewat `public/_redirects` Cloudflare Pages.
- Fokus terpenting: larangan penyalahgunaan Fake Saldo (penipuan), aturan pemakaian Suika Bot, batasan jawaban AI, dan sifat donasi.

## 12.2 Struktur
Ringkasan 3 card, lalu bagian:
1. `about` Tentang ketentuan ini (penerimaan, kaitan dengan Kebijakan Privasi, usia)
2. `general` Aturan umum (pemakaian yang sah, larangan merusak/membebani layanan)
3. `website` Website suikastd.dev
4. `fekk-saldo` Fake Saldo (hanya hiburan; hasil bukan bukti transaksi; larangan menipu; tidak berafiliasi dengan bank/e-wallet)
5. `suika-bot` Suika Bot (patuh ketentuan WhatsApp; larangan spam/abuse; hak membatasi/memblokir; tanggung jawab admin grup)
6. `ai` Fitur AI (jawaban bisa salah; bukan nasihat profesional)
7. `donations` Donasi (sukarela, tanpa imbalan, lewat Midtrans, tidak dapat dikembalikan kecuali kesalahan transaksi, moderasi nama/pesan di leaderboard)
8. `intellectual-property` Hak kekayaan intelektual (nama/logo milik Suika Studio, merujuk Brand Guidelines; kode open-source mengikuti lisensinya; feedback boleh dipakai untuk perbaikan)
9. `disclaimer` Penafian ("sebagaimana adanya", tanpa jaminan ketersediaan)
10. `liability` Batasan tanggung jawab
11. `termination` Penghentian akses
12. `governing-law` Hukum yang berlaku (hukum Republik Indonesia; musyawarah dulu)
13. `changes` Perubahan ketentuan
14. `contact` Kontak (`support@suikastd.dev`)

## 12.3 Implementasi
- Komponen dokumen legal digeneralisasi: `src/components/legal/LegalDocument.tsx` dipakai `/privacy-policy` dan `/terms-of-service`; `PrivacyPolicy.tsx` dihapus.
- Tipe blok bersama di `src/i18n/legal.ts`; teks mendukung `{email}` dan link `[label](/path)`.
- Isi ToS di `src/i18n/terms.ts`, meta & id section di `src/data/terms.ts`.
- Footer: link "Ketentuan Layanan"; sitemap: entri baru.
- Berlaku 1 Januari 2027, sama dengan Kebijakan Privasi.

## 12.4 Default yang dipilih (perlu dikonfirmasi pemilik)
1. Donasi tidak dapat dikembalikan, kecuali kesalahan transaksi (mis. tertagih ganda); hubungi email.
2. Suika Studio berhak menyembunyikan nama/pesan donasi yang tidak pantas dari leaderboard.
3. Suika Studio berhak membatasi atau memblokir nomor/grup yang melanggar, tanpa pemberitahuan sebelumnya.
4. Semua layanan gratis; fitur bisa berubah atau dihentikan kapan saja.
5. Sengketa: musyawarah dulu, lalu hukum Republik Indonesia (tanpa menyebut pengadilan tertentu).

## 12.5 Konfirmasi pemilik (2026-12-05)
1. Donasi tidak dapat dikembalikan, kecuali transaksi ganda (tertagih atau terkirim dua kali) yang tercatat di sistem Midtrans; pengguna menghubungi email dengan bukti transaksi.
2. Moderasi nama/pesan leaderboard: ya.
3. Pembatasan/pemblokiran tanpa pemberitahuan: ya.
4. Saat ini gratis; fitur eksklusif direncanakan. Ketentuan menyebut "saat ini gratis" dan bahwa ketentuan fitur eksklusif diumumkan sebelum fiturnya tersedia. Saat fitur itu hadir, ToS dan Kebijakan Privasi perlu diperbarui (pembayaran, langganan, pengembalian dana).
5. Sengketa: musyawarah, lalu hukum Republik Indonesia: ya.

## 12.6 Proyek eksperimental & HKI (2026-12-05)
- Penafian: layanan disebut proyek eksperimental; tanpa jaminan uptime 100%; bisa dihentikan sementara/permanen dengan atau tanpa pemberitahuan; tanpa ganti rugi atau kompensasi, termasuk kepada donatur.
- Ringkasan "Semua layanan": "Proyek eksperimental, saat ini gratis, tanpa jaminan uptime."
- Hak kekayaan intelektual diperluas: cakupan aset (nama, logo, maskot, desain, kode, template Fake Saldo), yang boleh, yang tidak boleh tanpa izin tertulis, open source & merek pihak lain, konten pengguna & jawaban AI, laporan pelanggaran HKI lewat email.

# Design: Footer dirapikan (2026-12-05)
- Masalah: bottom bar berisi 7 link (Karya, Tentang, FAQ, Panduan Brand, Kebijakan Privasi, Ketentuan Layanan, GitHub) sehingga terlalu panjang dan GitHub turun ke baris kedua.
- Karya/Tentang/FAQ dihapus dari footer (sudah ada di navbar). GitHub dihapus dari bottom bar (sudah ada di kolom Sosial).
- Area kolom di atas wordmark dimanfaatkan: kolom ketiga **"Studio"** berisi Panduan Brand, Kebijakan Privasi, dan Ketentuan Layanan (email tidak ditampilkan di footer atas permintaan pemilik; tetap ada di halaman legal).
- Layout kolom: tagline kiri (xl 5 kolom), tiga kolom navigasi kanan (xl mulai kolom 7); di bawah 1280px kolom navigasi turun ke bawah tagline karena di 1024px email terpotong. Mobile: navigasi 2 kolom, tablet ke atas 3 kolom, agar tidak memanjang ke bawah.
- Bottom bar: hanya logo + copyright.

# Catatan: daftar isi bisa di-scroll (2026-12-05)
- `SectionToc` desktop: judul "Daftar isi" tetap, hanya daftar yang di-scroll jika lebih tinggi dari layar (`max-h: 100dvh - 11rem`, scrollbar tipis, `overscroll-contain`). Item aktif otomatis digulir agar tetap terlihat. Berlaku di halaman brand dan halaman legal.

# Perbaikan: force dark browser & pembaruan kebijakan Fekk Saldo (2026-12-09)

## 13.1 Force dark
- Masalah: browser dengan force dark (Android WebView seperti 1DM+/Hola, Chrome Android "Darken websites") menggelapkan tema terang karena `:root` hanya menyatakan `color-scheme: light`.
- Perbaikan: `:root` memakai `color-scheme: only light` (`only` melarang browser mengubah warna); tema gelap tetap `color-scheme: dark`. `viewport.colorScheme: 'light dark'` di `layout.tsx` menghasilkan `<meta name="color-scheme" content="light dark">`.
- Batasan: browser yang menyuntikkan filter invert sendiri tidak bisa dicegah dari sisi situs.

## 13.2 Nama produk
- Keputusan pemilik (2026-12-09): nama produk ditulis **Fekk Saldo** (bukan lagi "Fake Saldo") di semua teks yang terlihat pengguna, ID dan EN. Ini menggantikan aturan penulisan nama di 10.5 poin 4. Identifier kode (`fakeSaldo`, `fake-saldo`) tidak diubah. Keyword SEO tetap memuat "Fake Saldo" di samping "Fekk Saldo" karena orang masih mencarinya dengan ejaan itu.

## 13.3 Fakta pemrosesan data Fekk Saldo yang baru (dari kode Fekk Saldo, dicek sesi Fekk Saldo 2026-12-09)
Menggantikan 11.10 poin 4 ("backend tidak memanggil layanan pihak ketiga").
- **Form:** nama, rekening, nominal, foto profil diproses lalu dibuang; tidak disimpan atau dicatat. Gambar hasil hilang dari layar setelah 20 detik.
- **Alamat IP:** dipakai untuk membatasi jumlah permintaan (disimpan di memori, jendela 60 detik, lalu dihapus) dan diteruskan ke **Cloudflare Turnstile** (siteverify) untuk verifikasi bot. Tidak disimpan permanen.
- **Donasi:** lewat Midtrans Snap; skripnya baru dimuat saat jendela donasi dibuka. Selama pembayaran Midtrans dapat memproses data perangkat dan memasang cookie sendiri. Server hanya mencatat ID pesanan + status pembayaran dari notifikasi Midtrans, tanpa data pribadi donatur.
- **Banner promosi:** hanya produk Suika Studio sendiri (SuikaBot); tautannya memuat parameter UTM. Tidak ada analytics, cookie pelacak, atau iklan pihak ketiga.
- **localStorage:** tema + status transaksi donasi.
- **Hosting:** frontend tetap di Cloudflare Pages.
- **Log proxy (belum diketahui):** apakah reverse proxy di depan backend (Traefik/Dokploy) atau Cloudflare menyimpan log akses belum dipastikan. Kebijakan menulis "tidak dicatat di log aplikasi" dan menyebut bahwa infrastruktur jaringan bisa mencatat data teknis seperti IP dan waktu akses. Perbarui jika sudah dipastikan.

## 13.4 Perubahan teks
- Privasi `#fekk-saldo`: judul jadi Fekk Saldo; tambah subbagian foto profil & gambar hasil, alamat IP, donasi, banner promosi, penyimpanan di perangkat. Ringkasan "Tidak ada yang disimpan atau dilacak" diganti karena tidak lagi tepat.
- Privasi pihak ketiga: Cloudflare juga untuk Turnstile; Midtrans juga untuk donasi Fekk Saldo. Tabel masa simpan: tambah baris alamat IP Fekk Saldo.
- Ketentuan `#fekk-saldo`: kalimat bahwa nama & logo di daftar pilihan aplikasi adalah plesetan untuk hiburan. Bagian Donasi umum juga mencakup Fekk Saldo.
- Tanggal "Terakhir diperbarui" kedua halaman: 2026-12-09; "Berlaku sejak" tetap 2027-01-01.
- Setelah final, teks dikirim ke sesi Fekk Saldo agar halaman versinya disamakan (sudah disamakan di FakeSaldo-FE, 2026-12-09).
- Donasi Fekk Saldo: data di jendela donasi (nama/"Anonim", email, nomor HP, nominal, pesan) dikirim ke Midtrans. Keputusan pemilik (2026-12-09): papan peringkat Suika Bot hanya berisi donasi yang diterima lewat bot WhatsApp; donasi Fekk Saldo (order ID berawalan `SST-01-`) tidak digabung untuk saat ini. Ketentuan menyebut ini secara tegas; perbarui jika nanti digabung.

## 13.5 Fekk Saldo memakai Cloudflare Web Analytics (2026-12-09, dari sesi Fekk Saldo)
- Pemilik menyalakan Cloudflare Web Analytics untuk fekk-saldo.suikastd.dev: beacon disisipkan Cloudflare Pages (`static.cloudflareinsights.com/beacon.min.js` → `cloudflareinsights.com/cdn-cgi/rum`). Tanpa cookie dan tanpa penyimpanan di perangkat; hanya statistik agregat (halaman, referrer, negara, perangkat/browser, kecepatan). Isi form dan gambar hasil tidak ikut dikirim.
- Kebijakan Privasi (ID & EN) diselaraskan dengan teks yang dipakai di Fekk Saldo: kartu ringkasan Fekk Saldo, subjudul "Statistik kunjungan & banner promosi", deskripsi Cloudflare di daftar pihak ketiga.
- suikastd.dev sendiri tetap tanpa analytics (dicek: tidak ada beacon di halaman live), jadi kalimat "tidak memiliki ... layanan analytics" untuk website ini tidak diubah. Kalau suatu saat dinyalakan juga di suikastd.dev, samakan teksnya.

## 13.6 Cookie bahasa & Cloudflare Web Analytics di suikastd.dev (2026-12-09)
- **Koreksi:** sejak i18n tahap 1 (14.5), pilihan bahasa disimpan di cookie fungsional `suika_locale` (1 tahun, `SameSite=Lax`), dibaca worker Cloudflare untuk membuka bahasa yang dipilih. Kebijakan Privasi sebelumnya masih menulis "tanpa cookie" dan "bahasa di localStorage" — diperbaiki. Tema tetap di localStorage. Header bahasa browser (`Accept-Language`) dipakai worker untuk memilih bahasa pada kunjungan pertama dan tidak disimpan.
- **Web Analytics sudah aktif** (ditemukan sesi Fekk Saldo, diverifikasi 2026-12-09): Web Analytics terdaftar di tingkat zona `suikastd.dev` dengan "Automatic setup" (RUM: "Enable, excluding visitor data in the EU"). Beacon `static.cloudflareinsights.com/beacon.min.js` disisipkan di edge untuk request browser ke semua host yang di-proxy: `suikastd.dev`, `www.`, `bot.`, `fekk-saldo.` (curl tanpa header browser tidak mendapat beacon — sebab pengecekan pertama keliru). Karena disisipkan setelah respons keluar dari `_worker.js`, semua URL ikut terukur; `*.pages.dev` (preview) tidak.
  - **Jangan** menyalakan lagi Web Analytics di pengaturan project Pages: bisa menyisipkan beacon kedua dan menghitung ganda.
  - Situs tidak memasang CSP, jadi beacon berjalan. Teks "tanpa analytics" di production sudah tidak akurat sejak setelan zona ini aktif; perbaikan teks perlu segera naik.
  - Kebijakan Privasi (ID & EN): ringkasan website, paragraf pembuka, subjudul baru "Statistik kunjungan" (termasuk "kunjungan dari Uni Eropa tidak dihitung"), kalimat di bagian Suika Bot, entri Cloudflare di pihak ketiga (suikastd.dev, situs Suika Bot, Fekk Saldo), tabel masa simpan (data mentah ±7 hari lalu diringkas; dasbor 6 bulan — menurut dokumentasi Cloudflare), contoh di "Perubahan kebijakan".
  - Kalau setelan EU atau cakupan host di dashboard diubah, teks ini ikut disesuaikan.

# Performa & Lighthouse (2026-12-09)
- **Aset tampilan terpisah dari aset unduhan.** `public/web/` berisi salinan ringan untuk ditampilkan: `logo-icon-96.webp` (navbar), `logo-light/dark.webp` (hero, footer, halaman brand), `logo-title-down(-dark)-256.webp` dan `logo-icon-256.webp` (halaman brand), `*-preview-960.webp` (card proyek), `icon-192/512.png` (manifest, PNG terkuantisasi). File asli di `public/brand/` dan `public/projects/` tetap dipakai untuk unduhan, lightbox zoom, JSON-LD, dan OG. Kalau logo diganti, buat ulang salinan di `public/web/`.
- `siteConfig.projectThumbs` dipakai card; `projectImages` (ukuran penuh) tetap untuk lightbox & JSON-LD. Preview Suika Bot tidak lagi `priority` (letaknya di bawah layar pertama).
- Logo hero tidak `priority`: tersembunyi sampai typewriter selesai, jadi preload hanya berebut bandwidth dengan font & CSS.
- **Typewriter hero tanpa layout shift:** sisa judul yang belum diketik dirender `invisible`, kursor ditempel pada span inline nol-lebar dan berkedip dengan CSS (`animate-cursor-blink`, 1 detik), bukan `setInterval`. CLS desktop 0,11 → 0.
- **`FlowingText`:** blur saat muncul hanya di `md` ke atas; di HP cukup fade + geser. `will-change` permanen dihapus, `transition-all` dipersempit, hormati `prefers-reduced-motion`. Ini mengubah catatan bagian 8 bahwa `blur-[3px]` tetap ada: sekarang hanya di layar `md`+. Alasan: animasi filter pada puluhan kata sekaligus membuat section manifesto patah-patah di HP.
- Aksesibilitas: judul kolom footer `h4` → `h3` (urutan heading), badge "Perbesar" di card proyek `aria-hidden`.
- Temuan kontras di halaman brand sengaja dibiarkan: itu contoh warna dan contoh "jangan".

# 14. Design: URL per bahasa + server component + deteksi bahasa di Cloudflare (2026-12-09)

## 14.1 Tujuan
1. **SEO bahasa Indonesia:** saat ini HTML hasil build selalu bahasa Inggris (`lang="en"`), bahasa Indonesia baru muncul setelah JS membaca `localStorage`. Google tidak pernah melihat versi Indonesia, dan `hreflang` menyatakan `en-US` dan `id-ID` di URL yang sama. JSON-LD FAQ juga berbahasa Indonesia di halaman yang `lang="en"`.
2. **Performa HP:** semua section adalah client component karena bergantung pada `useLanguage()`, sehingga seluruh halaman di-hydrate. Dengan bahasa ditentukan oleh URL, teks bisa dirender saat build sebagai server component, dan JS hanya untuk bagian interaktif.
3. **Bahasa otomatis tanpa kedipan:** pengunjung yang browsernya berbahasa Indonesia langsung mendapat versi Indonesia sebelum halaman dikirim.

## 14.2 Struktur URL
- **Inggris tetap di URL sekarang** (tanpa prefix): `/`, `/privacy-policy`, `/terms-of-service`, `/brand-guidelines`. Alasan: URL yang sudah terindeks, link dari subdomain (`suikastd.dev/privacy-policy#fekk-saldo`), dan `_redirects` yang ada tidak berubah.
- **Indonesia di bawah `/id`**: `/id`, `/id/privacy-policy`, `/id/terms-of-service`, `/id/brand-guidelines`.
- Anchor section (`#fekk-saldo`, `#manifesto`, dll.) sama di kedua bahasa (sudah netral bahasa).
- `_redirects` tambahan: `/id/tos`, `/id/terms` → `/id/terms-of-service`; `/id/privacy` → `/id/privacy-policy` (301).

## 14.3 Struktur `src/app` (dua root layout lewat route group)
```
src/app/
  (en)/layout.tsx          <html lang="en">, metadata & JSON-LD bahasa Inggris
  (en)/page.tsx            -> <HomePage locale="en" />
  (en)/privacy-policy/page.tsx, terms-of-service/page.tsx, brand-guidelines/page.tsx
  (id)/layout.tsx          <html lang="id">, metadata & JSON-LD bahasa Indonesia
  (id)/id/page.tsx         -> <HomePage locale="id" />
  (id)/id/privacy-policy/page.tsx, ...
  global-not-found.tsx     404 bersama (experimental.globalNotFound), dwibahasa singkat
  sitemap.ts, robots.ts, manifest.ts, icon.png, apple-icon.png (tetap di root app)
```
- Isi halaman dipindah ke komponen bersama (mis. `src/components/pages/HomePage.tsx`) yang menerima `locale`; file `page.tsx` per bahasa hanya pembungkus tipis. Tidak ada teks yang diduplikasi.
- Kedua root layout memakai satu komponen bersama (`RootShell`) untuk font, skrip tema, `<body>`, dsb., supaya tidak ada dua salinan.
- Konsekuensi (dari dokumentasi Next.js): pindah antar root layout = full page load. Dipakai hanya saat ganti bahasa, jadi wajar.
- Tetap `output: "export"`; tidak ada yang membutuhkan server runtime.

## 14.4 Server vs client component
- **Server (dirender saat build, tanpa JS):** kerangka halaman, judul/teks section (Statement, Products, Features, FAQ, CommunityCta, Footer), isi halaman legal (`LegalDocument`), isi halaman brand. Kamus diambil di server lewat `getDictionary(locale)` (`server-only`), jadi kamus dua bahasa tidak lagi ikut dikirim ke browser.
- **Client (island kecil, menerima string lewat props):** typewriter Hero, `FlowingText`, `ScrollBackdrop`, `CustomCursor`, `ScrollToTop`, `ThemeToggle`, `LanguageToggle`, menu mobile + scroll spy Navbar, accordion FAQ (jika butuh state), gambar proyek + lightbox, `DesktopSpotlightCard`, `GlitchLetters`, daftar isi (`SectionToc`), tombol salin warna, dsb.
- Aturan: island hanya menerima string yang dibutuhkannya, bukan seluruh objek kamus (agar payload RSC tetap kecil).
- `LanguageProvider` + `localStorage` untuk konten dihapus. Locale berasal dari URL.

## 14.5 Tombol ganti bahasa
- Jadi link ke halaman yang sama dalam bahasa lain (`/privacy-policy#x` ↔ `/id/privacy-policy#x`, hash ikut).
- Saat diklik, set cookie `suika_locale=en|id` (1 tahun, `SameSite=Lax`, sudah dipakai kode sekarang). Cookie ini dibaca fungsi Cloudflare (14.6) sebagai pilihan eksplisit pengguna.
- `localStorage['suika_locale']` lama: dipindah satu kali ke cookie oleh skrip kecil di `<head>` (agar pengguna lama yang pernah memilih tetap konsisten), lalu dihapus.

## 14.6 Deteksi bahasa di Cloudflare (`public/_worker.js` + `public/_routes.json`)
**Kenapa `_worker.js`, bukan folder `functions/`:** workflow deploy (`deploy-prod.yml`) hanya mengunduh artefak `out/` lalu menjalankan `wrangler pages deploy out` tanpa checkout repo, jadi `functions/` di root repo tidak ikut. File di `public/` otomatis tersalin ke `out/`, sehingga `_worker.js` (Pages "advanced mode") ikut ter-deploy tanpa mengubah workflow.

**`_routes.json`** membatasi worker hanya ke URL halaman, sehingga aset (`/_next/*`, gambar, font) dan path `_redirects` tidak memanggil worker:
`include: ["/", "/privacy-policy", "/terms-of-service", "/brand-guidelines"]`. Path `/id/*` tidak di-include, karena worker tidak pernah mengubah URL bahasa Indonesia.

**Aturan worker** (hanya untuk path Inggris di atas):
1. Bot/crawler, request bukan `GET`/`HEAD`, atau ada query `?lang=en` → layani apa adanya.
2. Cookie `suika_locale=en` → layani versi Inggris.
3. Cookie `suika_locale=id` → `302` ke `/id` + path (query dipertahankan; hash dipertahankan browser).
4. Tanpa cookie: bahasa utama di `Accept-Language` (kualitas tertinggi) adalah `id` (atau kode lama `in`) → `302` ke `/id` + path. Selain itu → versi Inggris.
5. Respons redirect: `Cache-Control: private, no-store` dan `Vary: Accept-Language, Cookie`, agar redirect tidak ter-cache untuk pengunjung lain.
6. Selain redirect, worker meneruskan ke `env.ASSETS.fetch(request)` (file statis biasa).
7. Respons halaman Inggris yang dilayani worker juga diberi `Vary: Accept-Language, Cookie`, agar cache perantara tidak menyimpan versi Inggris untuk pengunjung yang seharusnya diarahkan ke `/id` (HTML Pages sudah `max-age=0, must-revalidate`, jadi tidak mengurangi cache browser).
8. Deteksi bot memakai pola User-Agent sederhana (`bot`, `crawl`, `spider`, `slurp`, pratinjau link seperti `facebookexternalhit`, `WhatsApp`, `TelegramBot`, `Discordbot`, `Slackbot`). Bot selalu mendapat versi Inggris di URL Inggris.

**`_redirects` + worker:** Cloudflare tidak menerapkan `_redirects` pada path yang ditangani worker. Karena `_routes.json` hanya meng-include 4 URL halaman, path di `_redirects` (`/tos`, `/privacy`, `/id/*`, dst.) tidak lewat worker dan tetap berjalan.

**SEO:** Googlebot biasanya merayap tanpa `Accept-Language` bahasa Indonesia, jadi selalu mendapat versi Inggris di `/` dan menemukan `/id` lewat `hreflang` + sitemap. Redirect hanya `302` dan hanya dari URL Inggris ke `/id`, tidak pernah sebaliknya (sesuai anjuran Google: jangan paksa redirect bolak-balik berdasarkan bahasa).

**Biaya:** request ke worker dihitung dalam kuota Workers (paket gratis 100.000 request/hari). Karena hanya 4 URL halaman yang memanggil worker, aset tidak dihitung.

**Pengujian:** `wrangler pages dev out` secara lokal, lalu deploy preview sebelum production. Perlu dipastikan di preview bahwa `_redirects` yang ada tetap berjalan bersama `_worker.js`.

**Tanpa worker (mis. `bun run dev`):** semua tetap berfungsi, hanya tidak ada redirect otomatis.

## 14.7 SEO per bahasa
- `metadata` per halaman per bahasa: `title`, `description`, `openGraph.locale` (`en_US` / `id_ID`), `alternates.canonical` ke URL bahasanya sendiri, `alternates.languages`: `en` → URL Inggris, `id` → URL `/id`, `x-default` → URL Inggris.
- JSON-LD (Organization, WebSite, WebApplication, FAQPage) dibuat dari kamus sesuai bahasa halaman; FAQPage harus sama dengan FAQ yang tampil.
- `sitemap.ts`: kedua versi tiap halaman, dengan `alternates.languages`.
- `manifest.ts` tetap satu (Inggris).

## 14.8 Tahapan (masing-masing lint + build + diukur sebelum lanjut)
1. **Routing & SEO:** struktur 14.3, metadata/JSON-LD/sitemap/hreflang 14.7, tombol bahasa 14.5. Komponen masih boleh client, tapi locale dari URL (props/context yang diisi layout), bukan `localStorage`.
2. **Beranda ke server component** (14.4), ukur Lighthouse vs sebelum.
3. **Halaman legal & brand ke server component.**
4. **Worker Cloudflare** (14.6) + `_redirects` `/id/*`, uji dengan `wrangler pages dev` dan deploy preview.
5. Kabari sesi Fekk Saldo/Suika Bot: link kebijakan versi Indonesia tersedia di `/id/privacy-policy#...` (opsional untuk dipakai).

## 14.9 Risiko & catatan
- `global-not-found` masih berlabel experimental di Next.js 16.4. Kalau bermasalah dengan static export, alternatif: satu `404.html` statis di `public/`.
- Link lama ke `/` dari pengguna berbahasa Indonesia akan di-redirect ke `/id` (dengan worker) — perilaku yang diinginkan.
- Pengguna yang memakai browser Inggris tapi ingin bahasa Indonesia cukup memilih sekali lewat tombol (cookie).

## 14.10 Implementasi tahap 1 (2026-12-09)
- `src/i18n/locale.ts`: `localePath`, `stripLocale`, `alternatesFor`, nama cookie. `src/i18n/seo.ts`: `rootMetadata`, `pageMetadata`, `siteJsonLd` (Organization + WebSite, semua halaman), `homeJsonLd` (produk + FAQPage, beranda saja; FAQ diambil dari kamus FAQ yang tampil, jadi dua pertanyaan JSON-LD lama yang tidak tampil di halaman dihapus).
- `src/components/layout/RootShell.tsx`: `<html lang>`, font, skrip tema + migrasi `localStorage` → cookie, JSON-LD situs, `LanguageProvider locale`. Dipakai `src/app/(en)/layout.tsx`, `src/app/(id)/layout.tsx`, dan `src/app/global-not-found.tsx`.
- Isi halaman dipindah ke `src/components/pages/*Page.tsx`; file `page.tsx` per bahasa hanya pembungkus + `metadata`.
- `LanguageProvider` menerima `locale` dari layout; `setLocale` = set cookie + `location.assign` ke URL bahasa lain (hash & query ikut). Komponen masih client (tahap 2–3 yang memindahkan ke server).
- Link internal (Navbar, Footer, link `[label](/path)` di dokumen legal) memakai `localePath`.
- `public/_redirects`: `/id/tos`, `/id/terms`, `/id/privacy`.
- **Catatan build di Windows:** Next.js 16.4 menulis file prefetch segmen (`__next.<segmen>.__PAGE__.txt`) memakai pemisah path OS; di Windows jadi folder bertingkat sehingga prefetch 404 dan navigasi jatuh ke full page load. Ini sudah terjadi sebelum tahap 1 (halaman selain beranda), dan route group membuatnya ikut terjadi di beranda. Build production (GitHub Actions, Linux) tidak terkena. Untuk uji lokal di Windows, ratakan dulu folder `__next.*` hasil build.

## 14.11 Implementasi tahap 2 (2026-12-09)
- Section beranda jadi server component yang menerima `locale` dan memanggil `getDictionary`: `Hero`, `Statement`, `Features`, `Products`, `Faq`, `CommunityCta`, `Footer`. Teks dirender langsung di HTML; kamus tidak lagi ikut di JS beranda/legal (masih ada di JS halaman brand sampai tahap 3).
- Island client (menerima string lewat props): `HeroReveal` (efek mengetik judul), `CommunityReveal`, `ShowcaseTitle`, `ProjectPreview` (lightbox + kursor), `Pillars`, `FaqAccordion`, `FooterWordmark`, `Navbar`.
- Pola reveal: island memasang `data-typed` di pembungkus `group/hero` / `group/cta`; elemen yang dirender server (subjudul, CTA, tombol sosial) muncul lewat varian `group-data-[typed=true]/…:` + delay CSS. Tidak ada state yang perlu di-hydrate untuk elemen-elemen itu.
- `src/components/ui/Typewriter.tsx`: `useTypewriter`, `TypingCaret`, `TypedText` dipakai bersama. Sisa teks yang belum terketik dirender `invisible` (tinggi tetap, CLS 0); teks lengkap ada di `sr-only` untuk pembaca layar dan crawler. `useInView.ts` untuk memicu animasi saat terlihat.
- Hasil ukur (build lokal, diratakan, 3× bergantian): JS beranda gzip 209 → 195 KB; HTML gzip ±15 → 20 KB (payload RSC). Skor Lighthouse praktis sama dengan tahap 1 (mobile 62–79, desktop 76–99, sangat berisik). Long task terbesar berasal dari chunk framework React/Next yang sama di kedua build, bukan dari komponen situs. Accessibility, Best Practices, SEO tetap 100; CLS 0.
- Dicek di browser (EN & `/id`): reveal hero & CTA, judul showcase terketik penuh, akordeon FAQ, pilar, wordmark footer, lightbox di viewport mobile (buka, Esc menutup); tanpa error console/hydration.

## 14.12 Implementasi tahap 3 (2026-12-09)
- Komponen halaman brand jadi server component yang menerima `locale` dan memanggil `getDictionary`: `BrandHeader`, `BrandToc`, `LogoSection`, `CobrandBlock`, `ColorSection`, `TypographySection`, `TypographyExtras`, `NamingSection`, `ApplicationsSection`, `DownloadSection`. `Pair` di `CobrandBlock` menerima label partner lewat props.
- `LegalDocument` jadi server component dengan prop `locale`; hanya isi bahasa yang aktif yang dirender (dulu isi dua bahasa ikut dikirim sebagai props client).
- Yang tetap client: `SectionToc`, `ColorSwatch` (salin hex), `ScrollBackdrop`/`BrandBackdrop`, `ScrollToTop`, `Navbar`, `LanguageToggle`. Tidak ada yang mengimpor data kamus.
- `src/i18n/useDictionary.ts` dihapus; `LanguageContext` hanya membawa `locale` + `setLocale`.
- Hasil ukur (build lokal, diratakan, mobile, 3× bergantian, `/id/brand-guidelines` dan `/id/privacy-policy`):
  - Brand: JS gzip 204 → 185 KB, HTML gzip 17 → 27 KB (payload RSC berisi konten). TBT 2,5–7,2 s → 0,7–2,7 s; Performance 52–61 → 59–72.
  - Privacy: JS gzip 187 → 183 KB, HTML 21,9 → 20,5 KB; skor praktis sama (64–77).
  - Accessibility tetap 100 (brand 96 karena contoh kontras "jangan" yang disengaja), Best Practices & SEO 100, CLS 0.
- Dicek di browser: judul & `lang` per bahasa, daftar isi (klik → scroll ke section), tombol salin warna (live region "Tersalin"), ganti bahasa di halaman brand (hash ikut), link internal dokumen legal sesuai bahasa (`/id/terms-of-service`, `/privacy-policy`); tanpa error console.

## 14.13 Implementasi tahap 4 (2026-12-09)
- `public/_worker.js` (Pages advanced mode) dan `public/_routes.json` (include hanya `/`, `/privacy-policy`, `/terms-of-service`, `/brand-guidelines`). Keduanya ikut tersalin ke `out/`, jadi workflow deploy tidak perlu diubah.
- Aturan sesuai 14.6. Tambahan: path dengan garis miring di akhir (`/privacy-policy/`) juga diteruskan Pages ke worker; target redirect dibuang garis miringnya supaya cukup satu redirect (`/id/privacy-policy`).
- Uji logika (Node, `env.ASSETS` tiruan): 16 skenario — Accept-Language `id`/`in`/`en`, urutan & bobot `q`, `q=0`, `*`, tanpa header, cookie `en`/`id` mengalahkan header, `?lang=en`, Googlebot, pratinjau WhatsApp, `HEAD`, `POST`, query dipertahankan, header `Vary` & `Cache-Control`.
- Uji end-to-end dengan `wrangler pages dev` (build lokal):
  - Redirect 302 dari 4 URL Inggris ke `/id/...` untuk browser Indonesia; versi Inggris untuk browser Inggris, cookie `en`, `?lang=en`, dan bot.
  - Tidak lewat worker: `/id/*`, aset, `sitemap.xml`, 404 (`global-not-found`).
  - `_redirects` tetap jalan: `/tos`, `/privacy`, `/id/tos`, `/id/terms`, `/id/privacy` (301). `/privacy-policy.html` → 308 bawaan Pages.
  - Chrome dengan bahasa Indonesia: `/` → `/id`; `/privacy-policy#fekk-saldo` → `/id/privacy-policy#fekk-saldo`; ganti ke EN tetap di Inggris (cookie `en`), kunjungan ulang `/` tetap Inggris; ganti ke ID lalu buka `/brand-guidelines` → `/id/brand-guidelines`. Tanpa error console.
- Deploy preview (2026-12-09, disetujui pemilik): `wrangler pages deploy` ke project `suikastudio-landingpage`, branch `preview-i18n` (production = `main`, tidak berubah), dari build lokal yang folder `__next.*`-nya sudah diratakan. URL: `https://preview-i18n.suikastudio-landingpage.pages.dev`. 21 skenario redirect (worker, `_redirects`, aset, 404) dan alur bahasa di Chrome sama persis dengan uji lokal.
- Setelah production, kabari sesi Fekk Saldo/Suika Bot soal link `/id/privacy-policy#...` (14.8 langkah 5).

# 15. Audit mobile lanjutan (2026-12-09)

## 15.1 Temuan
- LCP mobile 3,5–5 s (lab Lighthouse) dan 6,2 s (Chrome dengan CPU 4× + Slow 4G). Hampir semuanya **render delay**: TTFB & unduh cepat, tapi elemen terbesar baru tampil terlambat.
- Penyebab: di hero, sisa judul yang belum terketik dirender `invisible`, logo/subjudul/CTA `opacity-0`. Pengetikan baru mulai setelah hydration (di HP ±1,5–4 s), lalu ±2 s mengetik. Elemen terbesar di layar (judul) bertambah per huruf, jadi LCP baru final saat pengetikan selesai.
- Uji dengan CSS disuntikkan (median 3×, CPU 4×, Slow 4G, `/id`): judul utuh sejak awal → LCP 6,2 s → 2,1 s (= FCP). Logo langsung tampil saja → 3,4 s.
- Sisa TBT terutama dari chunk framework React/Next dan raster GPU saat load (tidak bisa dihapus dari sisi situs).

## 15.2 Keputusan
- **Teks "ghost" (hanya judul hero):** sisa teks yang belum terketik ditampilkan samar (warna teks yang sama, `opacity-50`), bukan disembunyikan. Ketikan mengisi teks samar itu dari kiri ke kanan; kursor tetap.
  - Dua lapisan di satu sel grid (`TypedText ghost`): lapisan samar tidak pernah berubah, lapisan atas = bagian terketik + sisa `invisible`. Huruf yang terlihat tidak pernah bergeser, jadi CLS tetap 0 (versi pertama dengan satu lapisan memberi CLS 0,15 karena posisi awal teks samar bergeser per huruf).
  - `opacity-50` agar kontras teks besar ≥ 3:1 di kedua tema (20% gagal audit kontras: 1,8:1).
  - Judul showcase dan community (di bawah lipatan) tetap tanpa ghost: tidak memengaruhi LCP, dan lapisan kedua hanya menambah layout + paint per huruf saat pengguna sedang scroll.
  - Judul sudah terbaca sejak paint pertama, meski JavaScript belum jalan; efek ketik tetap ada.
  - LCP jatuh di paint pertama judul, tidak menunggu hydration + pengetikan.
- Urutan muncul logo → subjudul → CTA setelah pengetikan selesai tidak diubah.

## 15.3 Lag saat scroll di HP
- Scroll-spy `Navbar` dulu membaca `getBoundingClientRect()` 3 section di setiap event scroll; bila ada style yang baru berubah (animasi reveal), itu memaksa hitung ulang style/layout di tengah scroll. Diganti `IntersectionObserver` dengan pita 15–45% layar (perilaku sama: section terbawah yang melintas aktif, kosong saat di hero).
- Tailwind v4: `translate-y-*` memakai properti CSS `translate`, `scale-*` memakai `scale` (bukan `transform`). Transisi `[opacity,transform]` sebelumnya membuat geseran melompat; reveal sekarang `transition-[opacity,translate(,scale)]` (Hero, CommunityCta, Pillars, ScrollToTop), bukan `transition-all`.
- `FlowingText` di HP hanya memudar (tanpa geser/blur); geser + blur mulai `md`. Menggeser puluhan kata sekaligus membuat banyak layer bergerak dan menurunkan fps di HP.

## 15.4 Hasil ukur (build lokal, Chrome dengan emulasi HP)
- LCP `/id` (CPU 4×, Slow 4G, median 3×): 6,2 s → 2,0 s; LCP = FCP (judul hero). `/`: 6,2 s → 1,9 s. CLS 0. Accessibility 100.
- Scroll seluruh beranda (CPU 4×): rata-rata fps setara dengan sebelumnya (±40 fps scroll pertama, ±50 fps scroll kedua); jeda terpanjang terjadi saat gambar showcase pertama kali di-raster (GPU), bukan di main thread.
- Lighthouse lokal: observed LCP turun ke ≈ FCP, tetapi LCP simulasi (Lantern) tetap ±3,4–4,2 s karena menghitung semua JS yang mulai diunduh sebelum paint pertama; TBT sangat berisik di mesin Windows ini (0,6–11 s di build yang sama) karena main thread menunggu GPU software headless. Ukur ulang dengan PageSpeed Insights setelah deploy (preview/production).

## 15.5 Preview vs production (Lighthouse mobile lokal, jaringan sungguhan, 3× bergantian)
| | Production (sebelum sesi ini) | Preview |
|---|---|---|
| LCP beranda / privacy | 3,9–5,1 s / 5,4–5,5 s | 2,6–2,7 s / 2,5–2,7 s |
| FCP (simulasi) | 2,6–2,8 s | 1,0–1,35 s |
| TTI privacy | 5,4–5,5 s | 2,6–2,9 s |
| CLS beranda | 0,007–0,024 | 0 |
| Accessibility | 98 | 100 |
| JS gzip beranda / privacy | 207 / 200 KB | 194 / 187 KB |
- TBT preview terlihat lebih tinggi (beranda 1,4–4,8 s vs 0,6–0,9 s) karena FCP jauh lebih awal: TBT hanya menghitung long task setelah FCP, dan di production JS yang sama sebagian besar berjalan sebelum FCP. Total JS dan kerja main thread preview lebih kecil.
- SEO preview 69 hanya karena `x-robots-tag: noindex` yang dipasang Cloudflare di URL preview. SEO production 92 karena `robots.txt` dari fitur Cloudflare "Managed robots.txt" (direktif `Content-Signal` belum dikenali Lighthouse) — pengaturan zona di dashboard, bukan kode.
- PageSpeed Insights API tanpa key ditolak (429); ukur ulang lewat pagespeed.web.dev setelah production.

# 16. Halaman 404: reload berulang di dev + Navbar & Footer (2026-12-09)

## 16.1 Reload berulang di `next dev`
- Gejala: membuka URL yang tidak ada di `next dev` (port 3000) membuat halaman reload terus ("Compiled in 1ms" berulang di terminal).
- Diuji ulang di server dev yang baru dijalankan: 404 sebagai halaman pertama (server dingin), 404 setelah membuka halaman lain, 404 di bawah `/id`, dan dengan cookie `suika_locale` + tema tersimpan. Semuanya hanya 1 kali muat dokumen, tidak ada loop. Build statis dan preview Cloudflare juga tidak pernah loop.
- Kesimpulan: loop berasal dari server dev lama yang sudah berjalan sejak sebelum restrukturisasi (hapus `app/layout.tsx`, tambah route group `(en)`/`(id)`, `global-not-found.tsx`, dan `experimental.globalNotFound` di `next.config.ts`). Turbopack dev tidak memuat ulang struktur root layout itu dengan bersih tanpa restart.
- Tindakan: hentikan lalu jalankan ulang `bun run dev` setelah menarik perubahan ini. Kode tidak diubah untuk ini. Kalau loop muncul lagi di server yang baru dijalankan, alternatifnya adalah mengaktifkan `globalNotFound` hanya saat build (bukan dev).

## 16.2 Navbar & Footer di halaman 404
- Isi 404 dipindah ke komponen bersama `src/components/pages/NotFoundPage.tsx` ({ locale }): Navbar + konten + Footer, sama seperti halaman lain.
- `global-not-found.tsx` (404 untuk semua URL) memakai `locale="en"`.
- Versi Indonesia: halaman `src/app/(id)/id/404/page.tsx` menghasilkan `out/id/404.html`. Cloudflare Pages memakai `404.html` terdekat di folder induk, jadi URL yang tidak ada di bawah `/id/...` mendapat 404 berbahasa Indonesia (status tetap 404). Halaman ini `noindex` dan tidak masuk sitemap.
- Konten: label kecil "404" (mono, muted), heading H2 weight 450, satu kalimat muted, tombol primer pill (kembali ke beranda bahasa yang sama) dan tombol sekunder pill (beranda bahasa lain, ditandai `lang`). Tanpa shadow, spacing kelipatan 8, tanpa warna baru.
- Teks diambil dari `dictionaries.ts` (`notFound`), bukan di-hardcode.

## 16.3 Audit Lighthouse staging (2026-12-10)
- Ukur ulang (mobile, 3× masing-masing): staging 77–83, production 79–93. Angka naik-turun antar run; DevTools di browser sehari-hari (ekstensi, tab lain) biasanya lebih rendah lagi. FCP/LCP staging ~1,1 s vs production ~2,0–2,8 s; CLS 0.
- SEO 69 di staging = header `X-Robots-Tag: noindex` otomatis dari Cloudflare untuk URL preview (`*.pages.dev`). Disengaja, tidak diubah. Production 100.
- TBT (0,7–1,1 s) dari chunk framework React/Next (~230 KB) yang dieksekusi setelah FCP di CPU yang di-throttle 4×; lihat 15.5. Tidak diubah di sini.
- Diperbaiki:
  1. Ikon SVG (`Icons.tsx`) memakai `role="img"` tanpa label → ikon dekoratif (tautannya sudah punya teks/aria-label): `aria-hidden="true"`, tanpa `role`. Ini juga yang membuat "Agentic browsing: accessibility tree" gagal.
  2. Kartu gambar proyek: `aria-label` "Visit Page: Suika Bot" tidak memuat teks yang terlihat di HP ("Zoom"). Label jadi "Visit Page / Zoom: Suika Bot" sesuai dua perilakunya (desktop membuka situs, layar sentuh memperbesar gambar).
  3. Thumbnail proyek 960px ditampilkan ~600px di HP. Tambah varian `-720.webp` dan `srcset` (720w/960w) dengan `sizes` yang sama: HP DPR 1,75–2 (lebar tampil ~660–720 px perangkat) mengunduh yang 720, layar DPR 3 dan desktop tetap 960. Varian 640 terlalu kecil sehingga browser tetap memilih 960.
