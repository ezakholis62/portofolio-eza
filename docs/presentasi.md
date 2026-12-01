# Panduan Presentasi — Website Portofolio Reza Nur Kholis

Dokumen ini menjelaskan **setiap bagian kode** yang berhubungan dengan fitur website, ditulis
supaya bisa dipakai saat presentasi atau tanya-jawab dengan penguji.

- **Nama:** Reza Nur Kholis — Kelas X PPLG B, SMKN 2 Banjarmasin
- **Situs:** https://ezakholis62.github.io/portofolio-eza/
- **Repo:** https://github.com/ezakholis62/portofolio-eza
- **Stack:** Next.js 16 (App Router) · React 19 · TypeScript · CSS murni · GSAP + ScrollTrigger ·
  Locomotive Scroll (Lenis) · Three.js · Tabler Icons
- **Jenis build:** static export (`output: 'export'`) → folder `out/` → GitHub Pages

---

## 1. Struktur folder (hafalkan 5 baris ini)

```
app/
  layout.tsx        kerangka <html>, font, metadata SEO, skrip anti-kedip tema
  page.tsx          urutan section halaman
  globals.css       token warna (:root + [data-theme=dark]) + reset + utilitas
  styles/           sections.css, projects.css, contact.css, components.css
  icon.svg          favicon
components/         Nav, Hero, ThreeHero, About, Skills, Projects, Certificates,
                    Contact, Footer, SearchDialog, SmoothScroll, BackToTop, Cursor, EmText, Icons
lib/
  content.ts        SEMUA ISI WEBSITE (dua bahasa) + helper asset()
  site.tsx          Context bahasa & tema (ID/EN, gelap/terang)
  scroll.ts         helper scroll: scrollToSection, lockScroll, scrollToTop
next.config.mjs     konfigurasi static export + basePath
.github/workflows/deploy.yml   CI/CD ke GitHub Pages
scripts/            QA screenshot & uji interaksi (Playwright, hanya untuk dev)
```

Aturan penting: **komponen = logika tampilan, `lib/content.ts` = isi teks/gambar.** Jadi mengganti
nama, proyek, atau sertifikat tidak perlu menyentuh kode React.

---

## 2. Urutan halaman — `app/page.tsx`

```tsx
<a className="skip-link" href="#about">Lewati ke konten</a>
<Nav />
<main>
  <Hero /> <About /> <Skills /> <Projects /> <Certificates /> <Contact />
</main>
<Footer /> <BackToTop /> <Cursor />
```

`skip-link` adalah tautan tersembunyi yang baru muncul saat ditekan Tab — standar aksesibilitas
supaya pengguna keyboard bisa melompati menu. `BackToTop` dan `Cursor` diletakkan di luar `<main>`
karena keduanya elemen global (tombol mengambang dan kursor kustom).

---

## 3. Kerangka dokumen — `app/layout.tsx`

Tiga hal besar ada di file ini:

**a. Font** memakai `next/font/google` (Space Grotesk, Instrument Serif, JetBrains Mono) lalu
disimpan sebagai variabel CSS:

```tsx
const grotesk = Space_Grotesk({ subsets: ['latin'], weight: [...], variable: '--font-grotesk', display: 'swap' });
<html className={`${grotesk.variable} ${serif.variable} ${mono.variable}`}>
```

Keuntungan: font diunduh dari server sendiri (bukan request ke Google saat runtime), `display: 'swap'`
mencegah teks hilang sementara font dimuat, dan nama font dipakai lewat `var(--font-sans)` di CSS.

**b. Metadata SEO** — `title`, `description`, `keywords`, `authors`, `openGraph`, `twitter`,
`robots`, plus `themeColor` gelap/terang di `viewport`. Ini yang muncul saat link dibagikan ke
WhatsApp/media sosial.

**c. Skrip anti-kedip tema ("anti-flash")** dijalankan **sebelum** React hidup:

```tsx
const themeScript = `(function(){try{var t=localStorage.getItem('site-theme'); ... 
  document.documentElement.setAttribute('data-theme',t); })();`;
<head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
```

Tanpa skrip ini, pengguna tema gelap akan melihat kedipan putih sebelum React memasang tema.
Karena `<html>` diubah oleh skrip (bukan oleh React), dipakai `suppressHydrationWarning` supaya
React tidak protes *hydration mismatch*.

Di `<body>` ada empat lapisan global:
`<SiteProvider>` (bahasa+tema) → `<SmoothScroll />` (animasi scroll) → `.grain` (tekstur butiran,
`aria-hidden`) → `.scroll-progress` (garis progres baca di atas).

---

## 4. Sumber isi website — `lib/content.ts`

Semua teks berbentuk **objek dua bahasa**:

```ts
export type Bi = { id: string; en: string };
export const asset = (path: string) => `${BASE}${path}`;  // BASE = NEXT_PUBLIC_BASE_PATH
export const profile = { name: 'Reza Nur Kholis', photo: asset('/profile.png'), ... };
export const hero = { headline: { id: '...', en: '...' }, stats: [...], marquee: [...] };
export const nav = [{ id: 'home', label: { id: 'Beranda', en: 'Home' } }, ...];
export const ui = { searchHint: {...}, themeDark: {...}, ... };   // label kecil yang dipakai berulang
export const about = { facts: [...], education: [...], interests: [...] };
export const skills = { hard: [{ name, value, note }], soft: [...], tools: [...] };
export type Project = { id, kind, tag, goal, tech, features, demo, code, embed, accent };
export const projects: Project[] = [ ... ];
export const certificates = { items: [{ image: asset('/sertifikat-1.png') }] };
export const contact = { success, error, emailFallback, required, ... };
export const footer = { tagline, builtWith, rights, madeIn };
```

Tiga alasan desain ini:

1. **Satu sumber kebenaran** — ubah satu baris, seluruh halaman ikut berubah.
2. **Dua bahasa tanpa duplikasi layout** — komponen hanya memanggil `t(objek)`.
3. **Basepath-safe** — `asset()` menambahkan `/portofolio-eza` di GitHub Pages, dan tetap kosong
   saat `npm run dev` lokal. Ini yang membuat `profile.png` dan `sertifikat-1.png` tidak 404.

Teks judul memakai penanda `|` untuk bagian miring, contoh
`'Keahlian yang masih |saya pelajari'` → dirender oleh `components/EmText.tsx`:

```tsx
const [lead, accent] = text.split('|');
return <>{lead}{accent ? <em>{accent}</em> : null}</>;
```

---

## 5. Bahasa & tema — `lib/site.tsx`

```tsx
type SiteContextValue = { lang, theme, ready, setLang, setTheme, toggleLang, toggleTheme, t };
const [lang, setLangState] = useState<Lang>('id');
const [theme, setThemeState] = useState<Theme>('dark');

useEffect(() => {                       // baca pilihan tersimpan setelah mount
  const l = localStorage.getItem('site-lang'); ...
  setLangState(savedLang); setThemeState(savedTheme); setReady(true);
}, []);

useEffect(() => { if (!ready) return;
  document.documentElement.dataset.theme = theme;      // -> <html data-theme="dark">
  localStorage.setItem('site-theme', theme);
}, [theme, ready]);

const t = useCallback((value?: Bi | string) => {
  if (!value) return ''; if (typeof value === 'string') return value;
  return value[lang];                                  // pilih versi id atau en
}, [lang]);
```

Poin yang sering ditanya:

- Mengapa `ready`? Agar React tidak menulis tema default ke `localStorage` sebelum sempat membaca
  pilihan pengguna (kalau tidak, tema pilihan bisa tertimpa saat reload).
- Mengapa `Context`? Tema dan bahasa dibutuhkan hampir semua komponen; Context menghindari
  "oper-props" berlapis-lapis (`Nav → Hero → ...`).
- Mengapa `useMemo`/`useCallback`? Supaya objek context tidak dibuat ulang setiap render dan
  komponen anak tidak ikut render ulang tanpa perlu.
- `document.documentElement.lang` ikut diubah, jadi pembaca layar dan mesin pencari tahu bahasanya.
- `useSite()` melempar error jika dipakai di luar `SiteProvider` → bug cepat ketemu.

---

## 6. Smooth scroll & animasi gulir — `lib/scroll.ts` + `components/SmoothScroll.tsx`

`lib/scroll.ts` menyimpan **satu instance** scroll di tingkat modul:

```ts
export const scrollRef: { current: ScrollInstance | null } = { current: null };

export function scrollToSection(id: string, offset = 0) {
  const instance = scrollRef.current;
  if (id === 'home') { instance?.scrollTo ? instance.scrollTo(0, { duration: 1.15 })
                                          : window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
  const el = document.getElementById(id);
  if (instance?.scrollTo) return instance.scrollTo(el, { offset, duration: 1.15 });
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 96, behavior: 'smooth' });
}

export function lockScroll(locked: boolean) {          // dipakai modal, menu mobile, lightbox
  document.body.classList.toggle('no-scroll', locked);
  locked ? instance?.lenisInstance?.stop() : instance?.lenisInstance?.start();
}
```

Kenapa perlu dua jalur (`instance` vs `window.scrollTo`)? Karena Locomotive Scroll dimuat **malas**
(lazy) dan tidak aktif bagi pengguna `prefers-reduced-motion`. Kalau library belum siap, fungsi
tetap bekerja dengan scroll bawaan browser. `-96` px adalah tinggi navbar (`scroll-margin-top: 96px`).

`components/SmoothScroll.tsx` mengurus semua animasi gulir:

```tsx
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  import('locomotive-scroll').then((mod) => {
    instance = new mod.default({ lenisOptions: { lerp: 0.09, wheelMultiplier: 1 } });
    scrollRef.current = instance;
    instance.lenisInstance?.on('scroll', ScrollTrigger.update);   // sinkron GSAP <-> Lenis
    ScrollTrigger.refresh();
  });
}
gsap.utils.toArray('[data-reveal]').forEach((el) => gsap.from(el, {
  y: 42, opacity: 0, duration: 1.05, ease: 'power3.out',
  scrollTrigger: { trigger: el, start: 'top 90%', once: true },
}));
```

- **`import('...')` dinamis**: library ini butuh `window`, jadi tidak boleh ikut di-render server;
  sekaligus mengecilkan bundle awal.
- **`ScrollTrigger.update`**: memberi tahu GSAP setiap kali Lenis menggeser halaman, sehingga animasi
  tidak "telat" dari scroll halus.
- **`once: true`**: animasi hanya sekali — hemat CPU dan tidak mengganggu saat pengguna menggulir balik.
- **`ctx.revert()` + `trigger.kill()` di cleanup**: mencegah animasi ganda saat komponen dipasang ulang.
- **`ScrollTrigger.refresh()`** setelah `load` dan setelah 1,2 detik: tinggi halaman berubah ketika
  font/gambar selesai dimuat.

Atribut `data-reveal` / `data-stagger` sengaja dipakai di HTML, bukan `useRef` per elemen, supaya
animasi bisa diterapkan dari satu tempat saja.

---

## 7. Navbar — `components/Nav.tsx`

Empat mekanisme di dalamnya:

1. **Mengecil saat digulir, sembunyi saat turun**
   ```tsx
   const onScroll = () => {
     const y = window.scrollY;
     setScrolled(y > 20);
     setHidden(y > last + 4 && y > 340 && !mobileOpen);
     last = y;
   };
   window.addEventListener('scroll', onScroll, { passive: true });
   ```
   `passive: true` membuat browser tidak menunggu JavaScript saat menggulir (lebih halus).

2. **Scrollspy** (menandai menu yang sedang aktif) memakai `IntersectionObserver`, bukan menghitung
   posisi tiap scroll:
   ```tsx
   new IntersectionObserver(..., { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
   ```
   Artinya: section yang sedang berada di sepertiga tengah layar dianggap aktif. Jauh lebih hemat
   daripada memeriksa `getBoundingClientRect()` di setiap event scroll.

3. **Pintasan keyboard**: `⌘/Ctrl + K` membuka pencarian, `Esc` menutup menu mobile.

4. **Menu mobile** memakai `inert` + `aria-expanded` + `lockScroll` supaya latar tidak bisa digulir
   dan pembaca layar tidak membaca menu yang tertutup.

---

## 8. Pencarian cepat (⌘K) — `components/SearchDialog.tsx`

```tsx
const index = useMemo<Hit[]>(() => {
  const items = nav.map(...);                       // 6 section
  projects.forEach(...);                            // proyek
  skills.hard.forEach(...); skills.soft.forEach(...); // keahlian
  certificates.items.forEach(...);                  // sertifikat
  about.interests.forEach(...);                     // minat
  return items;
}, [lang, t, onNavigate]);

const results = query ? index.filter(h => `${h.title} ${h.sub} ${h.group}`.toLowerCase().includes(q))
                      : index;
```

- **Indeks dibangun dari data**, jadi menambah proyek baru otomatis bisa dicari — tanpa mendaftar manual.
- **Navigasi keyboard**: `↑ ↓` memindah kursor, `Enter` membuka, `Esc` menutup; item aktif digulir
  otomatis (`scrollIntoView({ block: 'nearest' })`).
- Untuk proyek, pencarian tidak membuka modal sendiri, tapi mengirim sinyal:
  ```tsx
  window.dispatchEvent(new CustomEvent('open-project', { detail: project.id }));
  ```
  `Projects.tsx` mendengarkan event itu lalu membuka modal. Ini **decoupling**: komponen pencarian
  tidak perlu tahu isi komponen proyek.
- `if (!open) return null;` → dialog tidak dirender saat tertutup (DOM ringan).
- `data-lenis-prevent` pada daftar hasil: memberi tahu Lenis agar scroll di dalam daftar tidak
  "dibajak" oleh smooth scroll halaman.

---

## 9. Hero + foto profil — `components/Hero.tsx`

**Animasi masuk** dibungkus `gsap.context(..., rootRef)` sehingga semua tween otomatis dibersihkan
saat komponen dilepas; kelas `.hero-intro` dianimasikan berurutan (`stagger: 0.09`).

**Foto dengan fallback** — kalau `profile.png` tidak ada, yang tampil monogram "RN":

```tsx
useEffect(() => {
  const probe = new window.Image();
  probe.onload = () => setPhotoOk(true);
  probe.onerror = () => setPhotoOk(false);
  probe.src = profile.photo;
}, []);
...
{photoOk ? <img src={profile.photo} width={840} height={1050} alt={`Foto profil ${profile.name}`} />
         : <div className="photo-fallback" role="img" aria-label="Inisial ...">RN</div>}
```

Kenapa `new Image()` dan bukan `onError` saja pada `<img>`? Karena gambar dirender juga di server;
error-nya sering terjadi **sebelum** React sempat memasang handler. Probing memastikan status gambar
sudah diketahui sebelum foto ditampilkan. `width`/`height` eksplisit mencegah layout melompat (CLS).

**Marquee** teknologi: isi daftar digandakan dua kali (`MarqueeGroup` dipanggil 2×) lalu digeser CSS
`translateX(-50%)` — hasilnya berulang tanpa jeda, tanpa JavaScript, dan ditandai `aria-hidden`
karena murni dekoratif. `hero.stats` dan dua tombol CTA memakai `scrollToSection()` agar halus.

---

## 10. Latar 3D Three.js — `components/ThreeHero.tsx`

Tiga objek: **partikel bola** (1700 titik desktop / 900 titik mobile), **icosahedron wireframe**,
dan **dua cincin orbit**. Diagram alurnya:

```tsx
renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));   // batasi beban GPU

// titik disebar merata di permukaan bola (distribusi sudut bola):
const phi = Math.acos(2 * Math.random() - 1);
const theta = Math.random() * Math.PI * 2;
positions[i*3]   = radius * Math.sin(phi) * Math.cos(theta);   // x
positions[i*3+1] = radius * Math.cos(phi);                     // y
positions[i*3+2] = radius * Math.sin(phi) * Math.sin(theta);   // z
new THREE.BufferAttribute(positions, 3);       // 1 buffer, bukan 1700 objek

new THREE.PointsMaterial({ size: 0.021, blending: THREE.AdditiveBlending, depthWrite: false });
new THREE.IcosahedronGeometry(1.42, 1);        // wireframe inti
new THREE.TorusGeometry(2.5, 0.0035, 6, 180);  // cincin tipis

// kamera mengikuti mouse dengan interpolasi (parallax halus)
camera.position.x += (pointer.x * 0.55 - camera.position.x) * 0.045;
camera.lookAt(0, 0, 0);
```

Poin penting yang layak disebut saat presentasi:

| Keputusan | Alasan |
| --- | --- |
| `BufferGeometry` + `Float32Array` | satu buffer untuk ribuan titik → ringan |
| `setPixelRatio(min(dpr, 2))` | layar Retina tidak memaksa render 3× lebih berat |
| jumlah titik dibedakan desktop/mobile | hemat baterai HP |
| warna tema lewat `materialsRef` + `effect` | ganti tema gelap/terang tanpa membuat ulang scene |
| `ResizeObserver` | canvas selalu ikut ukuran container, bukan ukuran window |
| `prefers-reduced-motion` → render 1 frame | pengguna yang sensitif gerak tidak diberi animasi |
| cleanup `geometry.dispose()` / `renderer.dispose()` | mencegah kebocoran memori GPU |
| `try/catch` saat membuat renderer | perangkat tanpa WebGL tetap menampilkan halaman normal |

---

## 11. Tentang & riwayat pendidikan — `components/About.tsx`

Murni data-driven: `about.facts` (daftar fakta kiri), `about.education` (timeline `<ol class="timeline">`
dengan tahun), `about.interests` (kartu minat). Tidak ada logika khusus — semua teks dua bahasa lewat
`t()`, animasi lewat `data-reveal` / `data-stagger`. Nilai edukatifnya: struktur HTML semantik
(`<ol>`, `<h3>`, `<ul>`) dan aksesibilitas.

---

## 12. Keahlian — `components/Skills.tsx`

Dua bentuk visual berbeda, dua teknik animasi:

```tsx
// 1. Bar horizontal: lebar dari 0% -> value%
gsap.fromTo(el, { width: '0%' }, { width: `${value}%`, duration: 1.25,
  scrollTrigger: { trigger: el, start: 'top 94%', once: true } });

// 2. Cincin: CSS conic-gradient membaca --p, dianimasikan lewat objek proxy
const proxy = { v: 0 };
gsap.to(proxy, { v: value, duration: 1.4, onUpdate: () => el.style.setProperty('--p', proxy.v.toFixed(1)) });
```

Kenapa `proxy`? GSAP tidak bisa meng-animasikan *custom property* CSS secara langsung; jadi nilai
angka dianimasikan di objek JavaScript, lalu ditulis ke `--p` setiap frame. Cincinnya sendiri:

```css
.ring { background: conic-gradient(var(--accent) calc(var(--p) * 1%), var(--line) 0); }
```

Angka keahlian sengaja rendah (Scratch 55%, HTML/CSS 45%, React 15%) — ini keputusan **kejujuran
data**, bukan kelemahan teknis. Jika ditanya, jawab: "persentase adalah penilaian diri sebagai peta
belajar, bukan sertifikasi."

---

## 13. Proyek, filter, dan modal — `components/Projects.tsx`

**a. Pratinjau tanpa gambar.** Setiap kartu punya "mockup browser" yang dibuat dari `<div>`:

```tsx
function Mock({ project }: { project: Project }) {
  const style = { '--mock-accent': project.accent } as React.CSSProperties;
  return <div className="mock" style={style}> ...badan sesuai project.kind... </div>;
}
```

`project.kind` menentukan bentuk mockup: `dashboard` (sidebar + grafik), `landing`, `app`, `scratch`
(stage + blok warna), `editorial` (tipografi). Warna aksen tiap kartu dikirim lewat **CSS variable**
`--mock-accent`, jadi satu komponen bisa tampil beda tanpa CSS terpisah. Keuntungan: tidak perlu file
gambar besar, halaman tetap ringan dan tajam di layar apa pun.

**b. Filter** dibangun otomatis dari data:

```tsx
const filters = useMemo(() => { const seen = new Map(); projects.forEach(p => seen.set(p.tag.id, t(p.tag)));
  return [...seen.entries()]; }, [t]);
const visible = filter ? projects.filter(p => p.tag.id === filter) : projects;
```

**c. Modal detail** dengan standar dialog yang benar:

```tsx
<div role="dialog" aria-modal="true" aria-labelledby="project-modal-title"
     onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
  <button ref={closeRef} aria-label="Tutup">...</button>
  {active.embed && <iframe src={active.embed} title="... — Scratch" loading="lazy"
                           allow="fullscreen" />}
```

- `Esc` menutup, klik latar menutup, fokus awal dipindah ke tombol tutup.
- `lockScroll(true)` menghentikan scroll halaman di belakang modal.
- Game Scratch bisa **dimainkan langsung** di dalam halaman (iframe resmi Scratch).
- Kartu punya `role="button"`, `tabIndex={0}`, dan `onKeyDown` Enter/Spasi → bisa dibuka tanpa mouse.
- Kalau `demo`/`code` kosong, ditampilkan chip "belum tersedia" — tidak ada tautan mati.

---

## 14. Sertifikat & lightbox — `components/Certificates.tsx`

`certificates.items[]` berisi gambar bukti belajar. Klik gambar → `setPreview(src)` → overlay
`.lightbox` (`role="dialog"`, `aria-modal`) dengan `Esc` dan klik latar untuk menutup, plus
`lockScroll`. Gambar memakai `loading="lazy"` supaya tidak diunduh sebelum terlihat.

---

## 15. Formulir pesan — `components/Contact.tsx`

```tsx
const submit = async (event) => {
  event.preventDefault();
  if (!form.name.trim() || !form.message.trim()) { setStatus('err'); setNotice(t(contact.required)); return; }
  setStatus('sending');
  try {
    const response = await fetch(asset('/api/messages'), { method: 'POST', ... });
    if (!response.ok) throw new Error('failed');
    setStatus('ok'); setNotice(t(contact.success));
  } catch {
    const subject = encodeURIComponent(`Pesan dari ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ''}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus('ok'); setNotice(t(contact.emailFallback));
  }
};
```

Fitur lain: tombol **Salin** email (`navigator.clipboard.writeText`) dengan umpan balik "Tersalin!",
penghitung karakter `0/1200`, `maxLength`, `noValidate` + validasi sendiri agar pesan kesalahan
memakai bahasa yang dipilih pengguna, serta `timerRef` yang dibersihkan di `useEffect` (mencegah
`setState` setelah komponen dilepas).

**Alasan desain penting (sering ditanya):** situs ini statis di GitHub Pages, jadi tidak ada server
untuk menyimpan pesan. Karena itu, bila API tidak tersedia, formulir berpindah ke jalur email
(`mailto:`) — pengguna tetap bisa menghubungi tanpa kehilangan pesannya. Rencana berikutnya:
menyambung ke Formspree/Supabase kalau memang perlu kotak pesan.

---

## 16. Footer, Back-to-Top, dan kursor — `Footer.tsx`, `BackToTop.tsx`, `Cursor.tsx`

- **Footer**: tahun otomatis (`new Date().getFullYear()`), navigasi, tiga kanal kontak, dan wordmark
  besar `aria-hidden` (dekoratif).
- **BackToTop**: cincin progres menggulir dihitung dari rumus
  `progress = scrollY / (scrollHeight - innerHeight)` lalu dipetakan ke SVG:
  ```tsx
  const C = 2 * Math.PI * 24;
  <circle strokeDasharray={C} strokeDashoffset={C * (1 - progress)} />
  ```
  Tombol baru muncul setelah 4% halaman digulir.
- **Cursor**: hanya untuk perangkat bertunjuk presisi (`pointer: coarse` dilewati), memakai
  `requestAnimationFrame` + interpolasi `0.2` supaya gerak kursor mengikuti dengan halus, dan
  membesar ketika berada di atas elemen interaktif (`closest('a, button, [role="button"], ...')`).
  `translate3d` dipakai agar animasi ditangani GPU. Bagi pengguna `prefers-reduced-motion`, kursor
  kustom tidak diaktifkan sama sekali.

---

## 17. Sistem desain CSS — `app/globals.css` + `app/styles/*.css`

Tema dikendalikan **satu atribut**:

```css
:root            { --bg:#f4f1ea; --text:#14141a; --accent:#e5431f; ... color-scheme: light; }
[data-theme='dark'] { --bg:#07080a; --text:#f3f2ee; --accent:#d7ff4a; ... color-scheme: dark; }
```

Semua komponen memakai `var(--bg)`, `var(--text)`, `var(--accent)`. Jadi menambah tema baru hanya
perlu satu blok variabel — tidak menyentuh satu pun komponen. `body` diberi `transition` warna 0.45s
agar pergantian tema terasa halus.

Bagian lain yang perlu disebut:

| Bagian | Fungsi |
| --- | --- |
| `--ease: cubic-bezier(0.22,1,0.36,1)` | satu kurva gerak untuk seluruh situs → terasa konsisten |
| `:focus-visible` | cincin fokus jelas untuk pengguna keyboard |
| `.skip-link` | tautan "Lewati ke konten" (muncul saat Tab) |
| `.grain` | tekstur butiran halus, `aria-hidden` |
| `.scroll-progress` | garis tipis kemajuan baca (diatur GSAP) |
| `@media (prefers-reduced-motion: reduce)` | mematikan transisi/animasi bagi yang sensitif gerak |
| breakpoint `1080 / 900 / 760 / 480` | penyesuaian grid: 1 kolom di HP, 2–3 kolom di desktop |
| `scroll-margin-top: 96px` | agar judul section tidak tertutup navbar saat melompat |

File CSS dipisah per area (`sections`, `projects`, `contact`, `components`) lalu diimpor di
`globals.css` — mudah dicari saat presentasi: "kalau soal kartu proyek, ada di `projects.css`".

---

## 18. Build & deploy — `next.config.mjs` + `.github/workflows/deploy.yml`

```js
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const nextConfig = { output: 'export', trailingSlash: true, basePath,
  assetPrefix: basePath || undefined, images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath } };
```

Alur otomatis setiap `git push` ke `main`:

```yaml
- uses: actions/checkout@v4
- uses: actions/setup-node@v4   # Node 20 + cache npm
- run: npm ci
- run: npm run build            # NEXT_PUBLIC_BASE_PATH=/${{ github.event.repository.name }}
- uses: actions/configure-pages@v5
- uses: actions/upload-pages-artifact@v3   # isi folder out/
- uses: actions/deploy-pages@v4            # publish ke GitHub Pages
```

Istilah yang mungkin ditanya:

- **Static export**: Next.js diubah menjadi HTML/CSS/JS biasa (folder `out/`) — tidak butuh Node
  server. Cocok untuk GitHub Pages yang hanya bisa menyajikan file statis.
- **basePath**: alamat situs ada di subfolder `/portofolio-eza`, jadi semua aset harus diberi awalan
  yang sama. Tanpa ini, CSS/JS 404 dan halaman tampil tanpa gaya.
- **`trailingSlash`**: setiap halaman menjadi `.../index.html` sehingga URL tanpa ekstensi tetap aman.
- **`.nojekyll`**: mencegah GitHub memproses folder `_next/` sebagai template Jekyll (folder berawalan
  garis bawah diabaikan Jekyll → aset hilang). Ini juga penyebab dulu yang tampil malah `README.md`.
- **Kenapa API dihapus?** `output: 'export'` tidak mendukung route handler dinamis (`POST /api/...`),
  sehingga formulir memakai jalur email.

---

## 19. QA — `scripts/*.mjs`

Skrip pengujian otomatis dengan Playwright memakai Chrome yang sudah terpasang:

| Skrip | Yang diuji |
| --- | --- |
| `scripts/shoot.mjs` | tangkapan layar tiap section, tema gelap & terang, desktop 1440×950 dan mobile 390×844 |
| `scripts/qa.mjs` | modal proyek, pencarian, submit form, tombol bahasa & tema |
| `scripts/verify.mjs` | tema/bahasa tetap tersimpan setelah reload, navigasi section, keamanan reduced-motion |
| `scripts/qa2.mjs` | pemeriksaan tambahan (scroll horizontal, iframe, dsb.) |

Cara menjalankannya ada di README (`npm run dev` lalu `node scripts/verify.mjs`). Skrip ini tidak
ikut dikirim ke pengunjung — hanya alat kerja di komputer sendiri.

---

## 20. Naskah demo 6 menit (urutan klik)

1. **Buka URL GitHub Pages** → tunjukkan hero, foto, marquee, latar 3D bergerak mengikuti kursor.
   *"Latar ini dibuat dengan Three.js, bukan video."*
2. **Klik tombol tema** → sebutkan `data-theme` + `localStorage` + skrip anti-kedip. Reload halaman
   untuk membuktikan tema tetap.
3. **Klik ID/EN** → scroll ke About/Skills, tunjukkan teks berubah. *"Semua isi ada di
   `lib/content.ts` dalam dua bahasa."*
4. **Ctrl/⌘ + K** → ketik "scratch" → Enter langsung membuka modal proyek yang bisa dimainkan.
5. **Kartu proyek lain** → tunjukkan filter kategori, lalu modal: tujuan, peran, teknologi, fitur.
6. **Sertifikat** → klik gambar, perbesar, tutup dengan Esc.
7. **Skills** → gulir perlahan, tunjukkan bar dan cincin terisi. *"Angka ini penilaian diri, masih rendah."*
8. **Kontak** → salin email, lalu isi formulir dan kirim (jelaskan jalur email).
9. **Tutup dengan arsitektur**: `content.ts` (isi) → komponen (logika) → CSS variable (tampilan) →
   GitHub Actions (deploy). Sebutkan bahwa build-nya statis sehingga cepat dan gratis.

---

## 21. Angka teknis yang mungkin ditanya (hasil ukur nyata)

| Ukuran | Nilai |
| --- | --- |
| HTML halaman (`index.html`) | ± 44 KB |
| CSS (terkompresi gzip) | ± 10,6 KB |
| JS total (10 file, gzip) | ± 376 KB |
| File JS terbesar | ± 147 KB gzip (berisi library animasi/3D) |
| Jumlah file JS | 10 |
| Font | 3 keluarga, di-host sendiri lewat `next/font` |
| Jumlah section | 6 (home, about, skills, projects, certificates, contact) |
| Jumlah proyek / sertifikat | 2 proyek, 1 bukti belajar |
| Titik 3D | 1700 (desktop) / 900 (mobile) |

Kalau ditanya "kenapa bundle-nya cukup besar?" jawab jujur: Three.js + GSAP adalah harga dari latar
3D dan animasi gulir; keduanya dimuat terpisah dan animasi dimatikan pada perangkat yang meminta
`prefers-reduced-motion`. Optimasi berikutnya: memuat `ThreeHero` dengan `next/dynamic` agar tidak
ikut pada kunjungan pertama di HP kelas bawah.

---

## 22. Kelemahan yang sebaiknya diakui lebih dulu (jujur = nilai plus)

1. **Formulir belum punya database** — saat ini mengandalkan email. Solusi: Formspree/Supabase.
2. **Pencarian hanya mencocokkan teks** (bukan fuzzy), cukup untuk 30-an item.
3. **Belum ada sitemap.xml/JSON-LD**; SEO masih dasar (metadata + OpenGraph).
4. **Dua bahasa ditulis manual** di objek `Bi`; kalau halaman bertambah banyak, sebaiknya pindah ke
   `next-intl` atau file JSON per bahasa.
5. **Belum ada unit test**; pengujian masih lewat skrip Playwright (end-to-end).
6. **Gambar sertifikat masih PNG besar**; bisa dikompres ke WebP.
7. **Situs dibuat mengikuti tutorial lalu dimodifikasi** — akui, lalu tunjukkan bagian mana yang
   benar-benar diubah sendiri (tema, dua bahasa, pencarian, modal, deploy, formulir email).
