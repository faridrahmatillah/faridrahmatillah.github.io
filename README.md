# Farid Rahmatillah — Portofolio

Portofolio pribadi **Farid Rahmatillah**, mahasiswa Ilmu Komputer dan web developer. Dibangun dengan **HTML**, **Tailwind CSS v4**, dan **JavaScript murni** — tanpa framework dan tanpa runtime dependency. Tampilannya bertema gelap dengan aksen mint dan gaya terminal.

![Pratinjau portofolio Farid Rahmatillah](assets/og-image.png)

**Live:** https://faridrahmatillah.github.io/

## Fitur

- **Satu halaman** — hero, about (`profile.json`), skills, projects, journey, dan kontak.
- **Dua project unggulan** (InventaHub, Smart-Chef-AI) plus grid 6 project lain dengan filter kategori: Semua, Web App, Data & API, Tools.
- **Konten terminal** — prompt `$ ./perkenalan`, kartu `profile.json`, daftar skill berlabel folder, dan timeline perjalanan belajar.
- **Interaksi ringan** — salin email ke clipboard, menu mobile, tombol kembali ke atas, highlight navigasi aktif, dan animasi reveal saat scroll.
- **Responsif** — diuji di desktop 1440px dan mobile 390px tanpa overflow horizontal.
- **Aksesibel & hemat gerak** — atribut ARIA, fokus keyboard, dan animasi yang berhenti kalau `prefers-reduced-motion` aktif.
- **Siap dibagikan** — metadata Open Graph dengan gambar PNG 1200×630 (`assets/og-image.png`).

## Stack

| Bagian | Teknologi |
| --- | --- |
| Markup | HTML5 semantik |
| Styling | Tailwind CSS v4 via `@tailwindcss/cli` (token tema di `src/input.css`) |
| Interaksi | JavaScript murni (ES2020+, tanpa library) |
| Aset | Cover project & favicon berupa SVG buatan sendiri, OG image PNG |
| Deploy | GitHub Pages (statis, tanpa server) |

## Menjalankan lokal

Cukup jalankan server statis dari root project — CSS hasil build sudah ikut di-commit:

```bash
npx serve .
# atau
python -m http.server 5500
```

Lalu buka `http://localhost:3000` (atau `http://localhost:5500`). Jalankan lewat `localhost`, bukan `file://`, supaya fitur clipboard bekerja.

Kalau mengubah class Tailwind di `index.html` atau token di `src/input.css`, install dependency lalu build ulang:

```bash
npm install
npm run build     # bangun assets/style.css (minified)
npm run dev       # watch mode saat sedang mengedit
```

## Struktur project

```text
porto/
├── index.html              # seluruh konten & struktur halaman
├── src/
│   └── input.css           # import Tailwind + token tema + komponen kustom
├── assets/
│   ├── style.css           # hasil build Tailwind (jangan diedit manual)
│   ├── favicon.svg
│   ├── og-image.svg        # sumber OG image
│   ├── og-image.png        # OG image 1200×630 untuk media sosial
│   └── projects/           # 8 cover SVG project (1200×750)
├── js/
│   └── main.js             # menu mobile, filter project, copy email, reveal, dsb.
├── .nojekyll               # lewati pemrosesan Jekyll di GitHub Pages
├── package.json
└── README.md
```

## Kustomisasi

- **Email / kontak** — cari `faridrahmatillah972@gmail.com` di `index.html` (ada di link `mailto:`, tombol salin, dan teks kontak) lalu ganti.
- **Teks & data diri** — semua konten ada di `index.html`; data `profile.json` ada di bagian About.
- **Skills & project** — daftar chip skill, kartu project (termasuk `data-categories="web|data|tools"` untuk filter), dan timeline ada di `index.html`.
- **Warna & font** — ubah token di `@theme` pada `src/input.css`, lalu `npm run build`.
- **OG image** — edit `assets/og-image.svg`, render ulang ke PNG 1200×630, simpan sebagai `assets/og-image.png`. Path `og:image` di `index.html` sudah memakai URL absolut `https://faridrahmatillah.github.io/assets/og-image.png`.
- **Cover project** — file SVG di `assets/projects/` adalah mockup ilustratif (bukan screenshot mentah). Setiap repo project menyimpan salinan cover-nya di `assets/preview.svg` untuk ditampilkan di README.

## Deploy ke GitHub Pages

Repo ini dirancang untuk dipublikasikan sebagai **user site** dengan nama repo `faridrahmatillah.github.io`, sehingga URL-nya langsung `https://faridrahmatillah.github.io/`.

1. Buat repo publik `faridrahmatillah.github.io` di GitHub (kosong, tanpa README/license).
2. Dari folder ini:

   ```bash
   git init -b main
   git add .
   git commit -m "feat: portofolio pribadi Farid Rahmatillah"
   git remote add origin https://github.com/faridrahmatillah/faridrahmatillah.github.io.git
   git push -u origin main
   ```

3. Di GitHub: **Settings → Pages → Build and deployment → Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu **Save**.
4. Tunggu 1–3 menit, buka `https://faridrahmatillah.github.io/`. Cek halaman, tombol salin email, filter project, dan tampilan mobile.

Tidak perlu GitHub Actions atau build di CI: `assets/style.css` sudah ikut di-commit dan situsnya murni statis.

## Checklist publish project lain

Tiga project baru sudah punya repo lokal dengan commit di branch `main` dan README masing-masing:

| Project | Folder lokal | Repo GitHub | URL demo | Status Pages |
| --- | --- | --- | --- | --- |
| GempaWatch | `../gempa-watch` | `faridrahmatillah/gempa-watch` | https://faridrahmatillah.github.io/gempa-watch/ | Deploy dari `main` / root |
| TypeRush | `../typerush` | `faridrahmatillah/typerush` | https://faridrahmatillah.github.io/typerush/ | Deploy dari `main` / root |
| gitreport | `../gitreport` | `faridrahmatillah/gitreport` | — (CLI) | Tidak perlu Pages |

Untuk tiap repo project (contoh `gempa-watch`):

```bash
cd ../gempa-watch
git remote add origin https://github.com/faridrahmatillah/gempa-watch.git
git push -u origin main
```

Lalu buat repo publik dengan nama yang sama di GitHub, aktifkan **Settings → Pages → Deploy from a branch → `main` / `/ (root)`**, dan tunggu sampai URL demo hidup. Tombol `demo ↗` di portofolio mengarah ke URL Pages tersebut.

## Catatan

- Semua tautan demo (`gempa-watch`, `typerush`) dan repo (`gempa-watch`, `typerush`, `gitreport`) mengasumsikan repo tersebut sudah di-push dan Pages sudah aktif.
- Link repo project lama (InventaHub, Smart-Chef-AI, MenuMates/TUBES_wcd, Game Corner/UTS_WCD, individu_WAD) mengarah ke repo GitHub yang sudah ada.
- Data cover dan angka di dalam SVG adalah ilustrasi; untuk data GitHub terbaru pada repo, gunakan [`gitreport`](https://github.com/faridrahmatillah/gitreport).
