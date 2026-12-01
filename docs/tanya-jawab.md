# Tanya–Jawab Penguji — Website Portofolio Reza Nur Kholis

Bentuk: **pertanyaan → jawaban singkat yang bisa langsung diucapkan**, plus "kalau ditanya lebih
dalam" untuk pertanyaan lanjutan. Urutannya dari yang paling mungkin ditanya.

---

## A. Pertanyaan pembuka (pasti ditanya)

**1. Website ini tentang apa dan untuk apa?**
Portofolio satu halaman berisi profil, riwayat pendidikan, keahlian, dua karya, satu bukti belajar,
dan kontak. Tujuannya supaya guru dan teman cukup membuka satu tautan untuk melihat semua tugas saya.

**2. Kamu pakai teknologi apa saja?**
Next.js 16 dengan React 19 dan TypeScript untuk struktur dan komponen, CSS murni untuk tampilan,
GSAP + ScrollTrigger untuk animasi gulir, Locomotive Scroll untuk scroll halus, Three.js untuk latar
3D, dan Tabler Icons untuk ikon. Deploy otomatis ke GitHub Pages lewat GitHub Actions.

**3. Berapa lama membuatnya?**
Saya mulai dari mengikuti tutorial, lalu bagian tema, dua bahasa, pencarian, modal proyek, formulir,
dan deploy saya kerjakan sendiri sambil belajar. Yang paling lama justru bagian deploy ke GitHub Pages.

**4. Bagian mana yang kamu kerjakan sendiri?**
Tema gelap/terang dan penyimpanannya, dua bahasa (ID/EN), pencarian ⌘K, modal detail proyek,
formulir dengan jalur email, penyesuaian warna dan teks di `lib/content.ts`, serta alur build dan
deploy ke GitHub Pages. Kerangka awalnya dari tutorial.

**5. Kenapa pakai Next.js, bukan HTML + CSS biasa?**
Karena isinya berulang (kartu proyek, keahlian, sertifikat). Dengan komponen, saya menulis satu kartu
dan memakainya berkali-kali dengan data berbeda. Next.js juga sudah mengurus font, metadata SEO, dan
build produksi. Tapi hasil akhirnya tetap HTML statis, jadi tetap ringan dan gratis di-host.

---

## B. Pertanyaan tentang struktur kode

**6. Di mana isi teks website disimpan?**
Di `lib/content.ts`. Semua teks berupa objek dua bahasa `{ id, en }`. Jadi mengganti nama, proyek,
atau sertifikat tidak perlu menyentuh kode tampilan.

**7. Kenapa isi dipisah dari komponen?**
Supaya satu sumber kebenaran: mengubah satu baris langsung mengubah halaman, dan tidak ada teks yang
tertinggal di tempat lain. Ini juga memudahkan orang lain (atau saya enam bulan lagi) memperbarui isi.

**8. Apa fungsi `lib/site.tsx`?**
Menyimpan **bahasa** dan **tema** dalam React Context, membacanya dari `localStorage`, lalu
menyediakan fungsi `t()` untuk memilih teks Indonesia atau Inggris. Semua komponen mengambilnya lewat
`useSite()`.

**9. Kenapa memakai Context, bukan props biasa?**
Karena hampir semua komponen butuh tema/bahasa. Kalau lewat props, harus dioper berlapis dari
`page.tsx` → `Nav` → `Hero` → anak-anaknya. Context membuat kode lebih bersih.

**10. Apa fungsi `lib/scroll.ts`?**
Menyimpan satu instance scroll (Locomotive/Lenis) dan menyediakan tiga fungsi: `scrollToSection()`
untuk melompat ke section, `lockScroll()` untuk mengunci gulir saat modal terbuka, dan `scrollToTop()`.
Kalau instance belum siap, fungsi tetap jalan memakai `window.scrollTo` — jadi tidak pernah error.

**11. Kenapa memakai TypeScript?**
Supaya salah ketik nama properti data (misalnya `project.tagline`) langsung ketahuan saat menulis kode,
bukan setelah halaman dibuka. Tipe `Bi`, `Project`, dan `Certificate` juga jadi dokumentasi isi data.

**12. Bagaimana cara menambah proyek baru?**
Buka `lib/content.ts`, tambah satu objek di array `projects` dengan `id`, `kind`, `tag`, `tagline`,
`goal`, `tech`, `features`, `demo`, `code`, `accent`. Kartu, filter, pencarian, dan modal otomatis
menampilkannya — tidak ada file lain yang perlu diubah.

**13. Bagaimana cara mengganti foto profil?**
Ganti file `public/profile.png` (rasio 4:5). Kalau file tidak ada, hero otomatis menampilkan monogram
"RN" sebagai cadangan.

---

## C. Tema & bahasa

**14. Bagaimana tema gelap/terang bekerja?**
Tema disimpan sebagai atribut di `<html>`, misalnya `<html data-theme="dark">`. Di CSS ada dua blok
variabel: `:root` untuk terang dan `[data-theme='dark']` untuk gelap. Mengubah atribut itu otomatis
mengubah semua warna karena semua komponen memakai `var(--bg)`, `var(--text)`, `var(--accent)`.

**15. Kenapa memakai CSS variable, bukan class terpisah per komponen?**
Satu perubahan warna hanya di satu tempat, dan tidak ada risiko ada komponen yang terlupa diganti.
Menambah tema baru pun hanya perlu satu blok variabel.

**16. Apakah pilihan tema tersimpan? Apa tema kedip saat reload?**
Tersimpan di `localStorage` (`site-theme`). Tidak kedip, karena di `app/layout.tsx` ada skrip kecil di
`<head>` yang membaca `localStorage` **sebelum** halaman digambar, jadi tema sudah benar sejak frame
pertama. Ini yang disebut *anti-flash*.

**17. Kalau pengguna belum pernah memilih?**
Dipakai preferensi sistem: `prefers-color-scheme`.

**18. Bagaimana dua bahasa diterapkan?**
Setiap teks berupa `{ id, en }`, fungsi `t()` memilih sesuai bahasa aktif. `document.documentElement.lang`
juga diubah ke `id`/`en` supaya pembaca layar dan mesin pencari tahu bahasanya. Pilihannya tersimpan di
`localStorage` (`site-lang`).

**19. Kenapa tidak memakai library i18n seperti next-intl?**
Kebutuhannya hanya dua bahasa pada satu halaman, jadi objek `{ id, en }` sudah cukup dan tanpa
tambahan dependensi. Kalau nanti halaman bertambah banyak, saya akan pindah ke library i18n.

**20. Ada kesulitan dengan hydration saat mengubah tema/bahasa?**
Ada. React akan menganggap `<html>` tidak cocok dengan hasil server karena atributnya diubah skrip.
Solusinya `suppressHydrationWarning` pada elemen `<html>`, dan status `ready` di Context supaya React
tidak menimpa pilihan pengguna sebelum sempat membacanya.

---

## D. Animasi & interaksi

**21. Animasi gulirnya bagaimana?**
Dua lapis. Pertama, scroll halus dari Locomotive Scroll (berbasis Lenis) dengan `lerp 0.09`. Kedua,
GSAP ScrollTrigger: elemen bertanda `data-reveal` muncul saat masuk layar, kartu bertanda `data-stagger`
muncul berurutan, dan bar keahlian terisi ketika terlihat. Karena Lenis menggeser halaman sendiri,
setiap gerakan itu saya teruskan ke GSAP lewat `lenisInstance.on('scroll', ScrollTrigger.update)`.

**22. Kenapa animasinya hanya sekali (`once: true`)?**
Supaya tidak mengganggu saat pengguna menggulir naik-turun, dan menghemat kerja browser.

**23. Bagaimana kalau pengguna memilih "kurangi gerakan" di HP/komputernya?**
Semua animasi dimatikan: smooth scroll tidak dimuat, animasi GSAP dilewati, latar 3D hanya digambar
satu frame, kursor kustom tidak aktif, dan CSS punya blok `@media (prefers-reduced-motion: reduce)`.

**24. Latar 3D-nya bagaimana cara kerjanya?**
Ada satu bola berisi ribuan titik, satu icosahedron wireframe, dan dua cincin orbit. Titik disimpan di
satu buffer (`Float32Array`) agar ringan. Bola dan cincin berputar pelan, kamera mengikuti posisi mouse
dengan interpolasi supaya geraknya halus (parallax), bukan mengikuti kaku.

**25. Apakah 3D-nya berat?**
Dibatasi: jumlah titik 1700 di desktop dan 900 di HP, rasio piksel maksimal 2, ukuran canvas mengikuti
container, dan semua geometry/material/renderer dibuang (`dispose`) saat komponen dilepas. Kalau
perangkat tidak mendukung WebGL, halaman tetap tampil normal.

**26. Bagaimana animasi kursor kustom?**
Titik kecil mengikuti mouse dengan `requestAnimationFrame` dan interpolasi 0.2, jadi ada sedikit
keterlambatan yang terasa halus. Di perangkat layar sentuh atau saat "kurangi gerakan" aktif, kursor
ini tidak dijalankan.

**27. Tombol "ke atas" itu ada cincinnya, apa itu?**
Progres baca. Rumusnya `scrollY / (tinggi halaman − tinggi layar)`, lalu dipetakan ke keliling lingkaran
SVG (`2πr`) lewat `strokeDashoffset`, sehingga cincin terisi sesuai posisi gulir.

---

## E. Fitur pencarian & navigasi

**28. Pencarian ⌘K itu bagaimana?**
Saat dibuka, komponen membangun satu daftar indeks dari data: 6 section, proyek, hard skill, soft skill,
sertifikat, dan minat. Saat mengetik, daftar itu disaring dengan pencocokan teks. Bisa dipakai tanpa
mouse: ↑ ↓ untuk memilih, Enter membuka, Esc menutup.

**29. Kalau mencari proyek, kenapa langsung membuka modalnya?**
Karena pencarian mengirim sinyal `CustomEvent('open-project')` berisi id proyek, lalu komponen proyek
mendengarkan sinyal itu dan membuka modal. Jadi komponen pencarian tidak perlu tahu isi komponen proyek
(decoupling).

**30. Menu aktif di navbar tahu dari mana?**
Dari `IntersectionObserver` dengan `rootMargin: '-42% 0px -52% 0px'` — section yang berada di bagian
tengah layar dianggap aktif. Ini lebih hemat daripada menghitung posisi di setiap event scroll.

**31. Navbar bisa sembunyi sendiri?**
Ya. Saat pengguna menggulir ke bawah lebih dari 4 piksel (dan sudah lewat 340 piksel), navbar
disembunyikan; saat menggulir ke atas, navbar muncul lagi. Pendengar scroll memakai `{ passive: true }`
agar tidak memperlambat gulir.

**32. Navigasi antar section halus, itu CSS atau JavaScript?**
JavaScript, lewat `scrollToSection()`. Kalau Locomotive belum siap, dipakai `window.scrollTo({ behavior:
'smooth' })` dengan kompensasi 96 piksel tinggi navbar.

---

## F. Proyek & sertifikat

**33. Gambar pratinjau proyeknya dari mana?**
Bukan gambar, tapi dibuat dengan `<div>` di komponen `Mock`: sidebar, grafik, kartu, stage Scratch.
Bentuknya ditentukan field `kind` (`dashboard`, `landing`, `app`, `scratch`, `editorial`), dan warnanya
dari `project.accent` yang dikirim sebagai CSS variable `--mock-accent`. Hasilnya ringan, tajam di semua
ukuran layar, dan tidak ada file gambar besar.

**34. Game Scratch-nya benar-benar jalan di halaman?**
Ya, memakai iframe resmi Scratch (`scratch.mit.edu/projects/<id>/embed`). Syaratnya proyek Scratch sudah
dibagikan (Share). Kalau belum, iframe kosong — karena itu ada tombol "Buka Demo".

**35. Modal proyek sudah memenuhi standar aksesibilitas?**
Sudah: `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, fokus awal pindah ke tombol tutup,
Esc menutup, klik latar menutup, dan scroll halaman dikunci selama modal terbuka.

**36. Sertifikat bisa diperbesar?**
Bisa, dengan lightbox: klik gambar → tampil besar, Esc atau klik latar untuk menutup. Gambar memakai
`loading="lazy"` supaya tidak diunduh sebelum dilihat.

**37. Kenapa hanya 2 proyek dan 1 sertifikat?**
Karena itu yang benar-benar sudah selesai. Saya lebih memilih menampilkan sedikit karya nyata daripada
angka yang dilebih-lebihkan. Halaman ini akan bertambah seiring tugas baru.

---

## G. Formulir & data

**38. Formulir pesannya disimpan di mana?**
Saat ini **tidak disimpan di server**, karena GitHub Pages hanya bisa menyajikan file statis. Setelah
validasi, formulir mengirim pesan lewat aplikasi email pengguna (`mailto:`) dengan nama dan pesan sudah
terisi otomatis. Sebelumnya saya sempat membuat API penyimpanan di Next.js, tetapi route dinamis tidak
bisa ikut pada build statis, jadi saya ganti ke jalur email.

**39. Kalau ingin pesan benar-benar tersimpan, bagaimana?**
Tambahkan layanan seperti Formspree, Supabase, atau Google Apps Script, lalu ganti bagian `fetch` di
`components/Contact.tsx`. Struktur formulir tidak perlu diubah.

**40. Bagaimana validasinya?**
`noValidate` mematikan validasi bawaan browser, lalu saya periksa sendiri: nama dan pesan wajib diisi,
email opsional, panjang pesan dibatasi 1200 karakter (`maxLength` + penghitung). Pesan kesalahan
mengikuti bahasa yang dipilih pengguna.

**41. Kenapa tidak pakai database?**
Kebutuhan situs ini hanya menampilkan karya. Database menambah biaya dan kerumitan yang tidak sepadan.
Kalau nanti ada kotak pesan atau blog, baru saya tambahkan.

**42. Apakah ada data pribadi yang berisiko?**
Tidak ada data sensitif. Yang tampil hanya nama, sekolah, kota, email, dan tautan publik GitHub/Scratch —
semuanya memang untuk keperluan portofolio.

---

## H. Build, deploy, dan performa

**43. Website ini di-host di mana?**
GitHub Pages, alamatnya https://ezakholis62.github.io/portofolio-eza/. Gratis, HTTPS, dan bisa
diperbarui hanya dengan `git push`.

**44. Bagaimana proses deploy-nya?**
Setiap push ke branch `main`, GitHub Actions menjalankan `npm ci`, lalu `npm run build` dengan
`NEXT_PUBLIC_BASE_PATH` sesuai nama repo, lalu mengunggah folder `out/` sebagai artefak Pages dan
mem-publish-nya. Tidak ada upload manual.

**45. Apa itu static export?**
Next.js diubah menjadi HTML, CSS, dan JavaScript biasa di folder `out/`. Tidak perlu server Node, jadi
bisa di-host di layanan statis apa pun. Konsekuensinya fitur yang butuh server (API, database, render
per-request) tidak tersedia.

**46. Kenapa dulu halaman yang muncul malah isi README?**
Karena GitHub Pages awalnya disetel "Deploy from a branch" dan memakai Jekyll. Repo ini aplikasi
Next.js yang tidak punya `index.html` di root, jadi Jekyll menjadikan `README.md` sebagai halaman depan.
Solusinya: build jadi HTML statis, tambah workflow GitHub Actions, dan set sumber Pages ke
"GitHub Actions". Sekarang yang tampil benar-benar website-nya.

**47. Apa fungsi `basePath` dan `.nojekyll`?**
`basePath` menambahkan awalan `/portofolio-eza` pada semua alamat aset karena situs berada di subfolder.
`.nojekyll` mencegah GitHub memproses folder `_next/` sebagai template Jekyll (folder berawalan garis
bawah akan diabaikan Jekyll, sehingga CSS/JS hilang).

**48. Ukuran halamannya berapa?**
HTML ± 44 KB, CSS ± 11 KB terkompresi, dan total JavaScript ± 376 KB terkompresi (10 file). Bagian
terbesar berasal dari library animasi dan 3D.

**49. Bisakah lebih ringan lagi?**
Bisa: memuat latar tiga dimensi secara dinamis hanya di layar lebar, mengompres gambar sertifikat ke
WebP, dan mengganti sebagian animasi ke CSS. GSAP dan Three.js adalah biaya utama.

**50. Apakah SEO-nya sudah bagus?**
Sudah dasar: `title`, `description`, `keywords`, OpenGraph, Twitter Card, `robots`, dan atribut `lang`
yang berubah sesuai bahasa. Yang belum ada: `sitemap.xml` dan data terstruktur `Person` — itu rencana
berikutnya.

---

## I. Aksesibilitas

**51. Apa saja upaya aksesibilitasnya?**
`skip-link` untuk melompati menu, `:focus-visible` yang jelas, semua tombol ikon punya `aria-label`,
modal memakai `role="dialog"` + `aria-modal` + fokus terkunci, gambar punya `alt`, menu mobile memakai
`inert` saat tertutup, kontras warna dijaga, dan animasi dimatikan bila pengguna meminta
`prefers-reduced-motion`.

**52. Apakah bisa dipakai tanpa mouse?**
Bisa: Tab untuk berpindah, Enter/Spasi membuka kartu proyek, ⌘/Ctrl+K membuka pencarian, panah untuk
memilih hasil, Esc untuk menutup dialog atau menu.

**53. Bagaimana di layar HP?**
Ada breakpoint di 1080, 900, 760, dan 480 piksel. Di HP grid menjadi satu kolom, menu berubah menjadi
panel geser, dan tidak ada scroll horizontal (sudah diperiksa dengan skrip pengujian).

---

## J. Pertanyaan yang agak "menjebak"

**54. Kalau JavaScript dimatikan, websitenya masih terbuka?**
Masih, karena HTML-nya sudah dirender saat build (`output: 'export'`). Teks, gambar, dan tautan tetap
ada. Yang hilang hanya interaksi: pergantian tema/bahasa, pencarian, modal, dan animasi.

**55. Kamu benar-benar paham semua baris kodenya?**
Saya paham alur tiap file: `content.ts` (data), `site.tsx` (tema/bahasa), `scroll.ts` (scroll), lalu
komponen per section. Bagian yang paling dalam bagi saya adalah shader/materi Three.js dan konfigurasi
build — itu saya pelajari sambil mencoba, dan saya bisa menjelaskan apa yang saya ubah serta alasannya.

**56. Bagian tersulit selama membuat?**
Menghubungkan animasi GSAP dengan scroll halus Lenis supaya tidak "telat", dan memperbaiki deploy:
aset 404 karena `basePath`, lalu build gagal karena route API tidak didukung static export. Keduanya
saya selesaikan dengan membaca dokumentasi dan mencoba satu per satu.

**57. Kalau kamu diberi waktu lagi, apa yang diperbaiki lebih dulu?**
Tiga hal: formulir tersambung ke layanan penyimpanan pesan, memuat latar 3D secara dinamis agar HP
kelas bawah lebih ringan, dan menambah sitemap serta data terstruktur untuk SEO.

**58. Apa bedanya website ini dengan template yang dijual online?**
Kerangkanya memang dari tutorial, tapi isinya, dua bahasa, pencarian, modal proyek, jalur email, dan
alur deploy saya susun sendiri. Datanya pun nyata: proyek Scratch saya, bukti belajar saya, dan angka
keahlian yang saya nilai sendiri dengan rendah.

**59. Kenapa angkanya kecil, tidak dibuat 90% saja?**
Karena itu bukan kenyataan. Persentase itu peta belajar, bukan sertifikasi. Saya baru kelas X dan baru
mulai — menuliskan angka besar justru membuat orang meragukan isi portofolio ini.

**60. Bagaimana kamu memastikan tidak ada yang rusak setelah diubah?**
Saya menjalankan `npm run build` (harus sukses tanpa error), lalu skrip Playwright: tangkapan layar tiap
section dalam dua tema dan dua ukuran layar, uji modal, pencarian, tombol bahasa/tema, serta memastikan
pilihan tetap tersimpan setelah reload.

---

## K. Kalimat pembuka & penutup (hafalkan)

**Pembuka:**
"Selamat pagi. Saya Reza Nur Kholis, kelas X PPLG B. Yang saya buat adalah website portofolio satu
halaman. Isinya profil, keahlian, dua karya, satu bukti belajar, dan kontak. Teknologinya Next.js dengan
React dan TypeScript, animasinya GSAP dan Three.js, dan situsnya sudah online di GitHub Pages."

**Penutup:**
"Kesimpulannya, website ini dibuat dengan isi yang jujur dan kode yang bisa saya jelaskan. Isi website
dipisah dari kode di `lib/content.ts`, tampilannya memakai CSS variable sehingga bisa dua tema, dan
setiap `git push` langsung ter-deploy otomatis. Kekurangannya saya sadari: formulir belum punya database
dan latar 3D masih perlu diringankan untuk HP kelas bawah. Terima kasih."
