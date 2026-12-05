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
   - Benar: `Suika Studio`, `Suika Bot`, `Fake Saldo`, `suikastd.dev` (domain selalu huruf kecil).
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
4. **Fake Saldo:** backend tidak memanggil layanan pihak ketiga dan tidak mencatat isi request.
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
