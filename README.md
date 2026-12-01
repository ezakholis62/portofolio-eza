# Portofolio — Reza Nur Kholis · X PPLG B · SMKN 2 Banjarmasin

Website portofolio satu halaman untuk siswa kelas X PPLG B.
Dibangun dengan **Next.js (App Router) + GSAP + Locomotive Scroll + Three.js + Tabler Icons**.

## Jalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # cek produksi
```

## Yang sudah ada

| Bagian | Isi |
| --- | --- |
| Navbar | Link section, scrollspy, tombol cari, switch **ID/EN**, switch **tema gelap/terang**, menu mobile |
| Hero | Foto profil (fallback monogram "RN"), kata pembuka, hook, 2 CTA, statistik, marquee, latar Three.js |
| About | Tentang diri, kartu fakta, **riwayat pendidikan** (SMKN 2 · PP Shiratuttholibin · SDN Kuin Utara 4), minat |
| Skills | Hard skills bar persen (masih rendah, jujur), soft skills ring persen, daftar tools |
| Projects | Grid proyek + filter, pratinjau browser tiruan, **modal detail** dengan **iframe Scratch** yang bisa dimainkan di halaman |
| Certificates | Kartu besar berisi **tangkapan layar bukti belajar** + lightbox (klik gambar untuk memperbesar) |
| Contact | Email (tombol salin), GitHub, Scratch, badge status, **formulir kesan & pesan** |
| Lain-lain | Pencarian ⌘K, back-to-top dengan progress ring, cursor kustom, grain overlay, footer |

## Ganti isi website

Semua teks ada di **`lib/content.ts`** (dua bahasa: `id` dan `en`).

1. `profile` → nama, email, GitHub, Scratch, sekolah, kelas, monogram (`initials`).
2. **Foto profil:** simpan sebagai `public/profile.jpg` (rasio 4:5, misal 840×1050). Selama belum ada, hero memakai monogram.
3. **Proyek Scratch:** sudah memakai iframe
   `https://scratch.mit.edu/projects/1386867409/embed` (field `embed`) dan tombol demo ke halaman Scratch.
   Proyek **harus dibagikan (Share)** di Scratch, kalau belum dibagikan iframe hanya menampilkan layar kosong.
4. **Sertifikat:** file gambar ada di `public/sertifikat-1.png`; tambahkan item baru di
   `certificates.items[]` dengan `image: asset('/nama-file.png')` bila punya bukti belajar lain.
   Selalu bungkus path aset `public/` dengan `asset()` supaya tetap benar di GitHub Pages.
5. Proyek baru: tambah objek di `projects[]`. Field `kind` menentukan bentuk pratinjau:
   `scratch`, `dashboard`, `landing`, `app`, atau `editorial`. `embed` dipakai untuk iframe,
   `demo` untuk tombol buka demo, `code` untuk tautan repo.

Teks dengan tanda `|` dirender setengah italic, contoh: `'Karya yang sudah |selesaikan'`.

## Formulir kesan & pesan

Situs ini di-deploy sebagai **HTML statis** (GitHub Pages), jadi tidak ada server yang menyimpan pesan.
Formulir otomatis membuka aplikasi email dengan isi pesan sudah terisi (`mailto:` ke `profile.email`).
Ingin pesan benar-benar tersimpan? Tambahkan layanan seperti Formspree, Supabase, atau Google Apps Script,
lalu sesuaikan `submit()` di `components/Contact.tsx`.

> Catatan: route server `POST /api/messages` dihapus karena `output: 'export'` tidak mendukung route handler
dinamis. Kodenya masih ada di riwayat git bila nanti butuh hosting server (Vercel).

## Deploy ke GitHub Pages

Situs lama menampilkan `README.md` karena GitHub Pages memakai sumber "Deploy from a branch" +
Jekyll, sedangkan repo ini aplikasi Next.js (tidak punya `index.html` di root). Sekarang:

1. `next.config.mjs` memakai `output: 'export'` (hasil build ada di folder `out/`) dan `basePath`
   dari env `NEXT_PUBLIC_BASE_PATH`.
2. Workflow `.github/workflows/deploy.yml` membangun situs lalu meng-upload `out/` sebagai artefak Pages.
3. Di repo GitHub: **Settings → Pages → Build and deployment → Source = GitHub Actions** (bukan "Deploy from a branch").
4. Push ke `main` → Actions jalan sendiri → situs di `https://ezakholis62.github.io/portofolio-eza/`.

Uji build lokal persis seperti di server:

```bash
# Git Bash / macOS / Linux
NEXT_PUBLIC_BASE_PATH=/portofolio-eza npm run build && npx serve out

# PowerShell (Windows)
$env:NEXT_PUBLIC_BASE_PATH="/portofolio-eza"; npm run build
```

## Struktur

```
app/
  layout.tsx          font, metadata, script tema (anti-flash), provider
  page.tsx            urutan section
  globals.css         token warna + reset + utilitas
  styles/             css per area (sections, projects, contact, components)
components/           Nav, Hero, ThreeHero, About, Skills, Projects, Certificates, Contact, Footer, Search, dll.
lib/content.ts        SEMUA ISI WEBSITE
lib/site.tsx          konteks bahasa + tema
lib/scroll.ts         helper smooth scroll (Locomotive) + lock scroll
scripts/              screenshot & QA (Playwright, dev only)
```

## Detail teknis

- **Tema:** atribut `data-theme` di `<html>`, disimpan di `localStorage`, script inline mencegah flash.
- **Bahasa:** konteks React + `localStorage`, `document.lang` ikut berubah.
- **Smooth scroll:** Locomotive Scroll v5 (berbasis Lenis) dimuat dinamis; jarak aman navbar
  memakai `scroll-margin-top`.
- **Animasi:** GSAP ScrollTrigger untuk reveal, bar keahlian, progress bar baca; otomatis nonaktif
  bila pengguna memakai `prefers-reduced-motion`.
- **3D:** Three.js (partikel bola + icosahedron wireframe + ring orbit), warna mengikuti tema.
- **Pencarian:** ⌘/Ctrl + K, navigasi ↑ ↓ Enter, hasil dari section, proyek, keahlian, sertifikat, minat.
- **Ikon:** Tabler Icons lewat `components/Icons.tsx` (satu pintu export).

## QA terakhir

`npm run build` sukses; uji Playwright (1440×950 & 390×844, tema gelap/terang): nama & monogram baru,
tidak ada tautan Instagram, email/GitHub/Scratch benar, iframe Scratch terpasang, gambar sertifikat
tampil + lightbox, pencarian ⌘K, tema & bahasa tersimpan setelah reload, form tersimpan ke
`data/messages.json`, tanpa horizontal scroll di mobile.
