<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# Global Project Rules

## Project Stack
- Next.js (App Router), Tailwind CSS v4, TypeScript, Bun.

## Active Skills
- Anti-slop: Refer to `.agent/skills/antislop.md`

## Workflow
- Fitur baru wajib dirancang di `design.md` terlebih dahulu sebelum mengedit kode di `src/`.

---

# UI Guideline (Design System)

Patokan visual untuk semua UI di `src/`. Referensi rasa: antigravity.google — **pakai token & ritmenya, jangan menyalin layout, copy, ilustrasi, atau komponennya**. Hasil akhir harus tetap identitas SuikaStudio.

## Karakter
- Monochrome, light theme, bersih dan lapang.
- Sangat rounded: tombol, input, dan chip berbentuk pill; card bersudut besar.
- Flat: **tanpa shadow**. Elevasi dibedakan lewat warna surface (`#FFFFFF` → `#F8F9FC`) dan border tipis, bukan bayangan.
- Ritme spacing berbasis grid 8px.

## Warna
Hanya gunakan palet di bawah. Jangan tambahkan warna primer lain (biru, hijau, dsb.) kecuali sudah diputuskan di `design.md`.

**Pengecualian (sudah diputuskan):** hijau semangka adalah satu-satunya aksen brand, dipakai lewat token `brand` / `brand-fg` hanya untuk detail kecil: kursor ketik, checkmark, selection teks, hover heading, dan label kecil. Bukan untuk tombol utama atau background besar. Merah semangka (`#EE1A22`, token `danger`) hanya untuk penanda "jangan"/salah, misalnya ikon ✕ di halaman brand guidelines. Satu-satunya latar besar berwarna adalah gradasi lembut warna logo yang berganti per section saat scroll, lewat komponen `ScrollBackdrop`, di `/` dan `/brand-guidelines` (design.md 10.13, 10.19); jangan buat variasi latar berwarna lain.

| Peran            | Hex       | Pemakaian |
|------------------|-----------|-----------|
| Accent / Primary | `#121317` | Tombol utama, link, momen penting — jangan dipakai berlebihan |
| Surface          | `#FFFFFF` | Background halaman |
| Elevated         | `#F8F9FC` | Card, container yang "naik" |
| Text             | `#202124` | Heading dan body |
| Muted            | `#45474D` | Teks sekunder, caption |
| Border           | `#767676` | Divider/border tegas (untuk border halus pakai grey-100/200) |

Skala abu-abu (definisikan sebagai CSS variable / token Tailwind v4 di `@theme`, jangan hardcode hex di komponen):

| Token        | Hex       | Token         | Hex       |
|--------------|-----------|---------------|-----------|
| `grey-0`     | `#FFFFFF` | `grey-400`    | `#B7BFD9` |
| `grey-10`    | `#F8F9FC` | `grey-800`    | `#45474D` |
| `grey-20`    | `#EFF2F7` | `grey-900`    | `#2F3034` |
| `grey-50`    | `#E6EAF0` | `grey-1000`   | `#212226` |
| `grey-100`   | `#E1E6EC` | `grey-1100`   | `#18191D` |
| `grey-200`   | `#CDD4DC` | `grey-1200`   | `#121317` |
| `grey-300`   | `#B2BBC5` |               |           |

## Tipografi
- Font: sans-serif geometris yang ringan. Saat ini proyek memakai **Geist Sans** (sudah terpasang via `--font-sans`); referensi aslinya Google Sans Flex. Ganti font hanya jika diputuskan di `design.md`.
- Heading memakai weight **450** (medium-ringan), bukan bold. Body 400.

| Level | Size (desktop) | Weight | Line-height | Tracking |
|-------|----------------|--------|-------------|----------|
| Display (hero besar, opsional) | 98–124px | 450 | 1.0–1.05 | -1.8px s/d -2.48px |
| H1    | 72–80px | 450 | 1.1  | -1.5px |
| H2    | 36–42px | 450 | 1.04 | -0.73px |
| Body  | 17–17.5px | 400 | 1.45–1.56 | normal |

- Mobile: turunkan heading secara proporsional (mis. H1 ±44–48px, H2 ±28–32px), body tetap ≥16px.
- Hierarki dibangun dari ukuran & warna (Text vs Muted), bukan dari banyak variasi weight.

## Spacing & Layout
- Grid 8px. Skala utama: **8, 16, 24, 72** (boleh kelipatan 8 lain seperti 32, 48 jika perlu). Hindari nilai acak (mis. 13px, 27px).
- 72px untuk jarak antar section besar; 24px untuk gap dalam komponen/grid card; 8–16px untuk jarak elemen kecil.
- Beri banyak ruang kosong; satu ide utama per section.

## Radius
Pakai hanya token berikut — jangan bikin nilai one-off.

| Token      | Nilai   | Dipakai untuk |
|------------|---------|---------------|
| `corner-xs`  | 4px   | Elemen sangat kecil (badge mini, focus ring dalam) |
| `corner-sm`  | 8px   | Thumbnail kecil |
| `corner-md`  | 16px  | Gambar, panel kecil |
| `corner-lg`  | 24px  | Container sedang |
| `corner-xl`  | 36px  | **Card** |
| `corner-2xl` | 48px  | Section/blok besar |
| `full`       | 9999px | **Button, input, chip** (pill) |

## Komponen
- **Button (primary):** bg `#121317`, teks `#FFFFFF`, radius pill, padding `10px 16px 10px 24px` (sisi kanan lebih kecil karena biasanya diikuti ikon/arrow), weight 450. Hover: sedikit lebih terang (`grey-1000`/`grey-900`), tanpa shadow.
- **Button (secondary):** bg `grey-20`/`#F8F9FC` atau outline border `grey-200`, teks `#202124`, tetap pill.
- **Card:** bg `#F8F9FC`, radius 36px, tanpa shadow, padding 24–48px.
- **Input:** radius pill, bg putih atau `grey-10`, border `grey-200`; focus pakai ring `#121317`.
- **Chip/Tag:** pill, bg `grey-20`, teks Muted.
- **Link:** `#121317`, underline saat hover.

## DO
- Simpan `#121317` untuk aksi utama dan momen penting.
- Patuhi skala spacing dan radius di atas.
- Tombol primer berwarna tegas, aksi sekunder pakai tone muted.
- Definisikan semua token di `src/app/globals.css` (`@theme`) lalu pakai lewat utility Tailwind.

## DON'T
- Menyalin desain antigravity.google secara verbatim.
- Menambah warna di luar palet (terutama warna primer pesaing).
- Memakai shadow untuk elevasi, atau radius/spacing one-off.
- Heading bold 700 berlebihan — tetap 450 agar konsisten dengan karakter ringan.