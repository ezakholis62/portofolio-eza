/* ============================================================
   SEMUA ISI WEBSITE ADA DI FILE INI.
   Ganti nama, email, GitHub, foto, dan data proyek di sini saja.
   Foto profil: public/profile.png (portrait).
   ============================================================ */

export type Bi = { id: string; en: string };

// GitHub Pages project site dilayani dari /<repo>, jadi aset di public/
// harus ikut basePath. Kosong saat development lokal.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Ubah "/profile.png" jadi "/<basePath>/profile.png" */
export const asset = (path: string) => `${BASE}${path}`;

export const profile = {
  name: 'Reza Nur Kholis',
  shortName: 'Reza',
  initials: 'RN',
  handle: '@ezakholis62',
  photo: asset('/profile.png'),
  email: 'ezakholis62@gmail.com',
  github: 'https://github.com/ezakholis62',
  scratch: 'https://scratch.mit.edu/users/bubupinguin/',
  classYear: '2025 — 2028',
  school: 'SMKN 2 Banjarmasin',
  className: { id: 'Kelas X PPLG B', en: 'Grade 10 · PPLG B' } as Bi,
  major: { id: 'Pengembangan Perangkat Lunak & Gim', en: 'Software & Game Development' } as Bi,
  location: { id: 'Banjarmasin, Kalimantan Selatan', en: 'Banjarmasin, South Kalimantan' } as Bi,
  role: {
    id: 'Pelajar PPLG · Masih tahap belajar',
    en: 'PPLG Student · Still learning',
  } as Bi,
};

export const hero = {
  eyebrow: { id: 'Portofolio Kelas X PPLG B', en: 'Grade 10 · PPLG B Portfolio' } as Bi,
  greeting: { id: 'Halo, saya', en: "Hi, I'm" } as Bi,
  headline: {
    id: 'Baru mulai belajar bikin web dan game.',
    en: 'Just started learning to build websites and games.',
  } as Bi,
  opening: {
    id: 'Saya Reza — siswa kelas 10 jurusan PPLG di SMKN 2 Banjarmasin. Saya baru belajar membuat web dan game sederhana dengan Scratch, HTML, dan CSS. Setiap tugas kecil saya kumpulkan di sini.',
    en: "I'm Reza — a 10th-grade PPLG student at SMKN 2 Banjarmasin. I'm just starting to build simple websites and games with Scratch, HTML and CSS. Every small assignment I finish is collected here.",
  } as Bi,
  hook: {
    id: 'Belum banyak karya, tapi semuanya saya kerjakan sendiri dari nol. Bagian ini akan terus bertambah seiring saya belajar.',
    en: "Not many projects yet, but I built every one of them from scratch. This page will keep growing as I learn.",
  } as Bi,
  ctaPrimary: { id: 'Hubungi Saya', en: 'Contact Me' } as Bi,
  ctaSecondary: { id: 'Lihat Proyek', en: 'View Projects' } as Bi,
  stats: [
    { value: '2', label: { id: 'Karya pertama', en: 'First works' } as Bi },
    { value: '1', label: { id: 'Bukti belajar', en: 'Learning proof' } as Bi },
    { value: '6', label: { id: 'Teknologi dicoba', en: 'Tools explored' } as Bi },
  ],
  marquee: ['Scratch', 'HTML', 'CSS', 'JavaScript', 'Figma', 'Git', 'React', 'Next.js', 'GSAP'],
};

export const nav: { id: string; label: Bi }[] = [
  { id: 'home', label: { id: 'Beranda', en: 'Home' } },
  { id: 'about', label: { id: 'Tentang', en: 'About' } },
  { id: 'skills', label: { id: 'Keahlian', en: 'Skills' } },
  { id: 'projects', label: { id: 'Proyek', en: 'Projects' } },
  { id: 'certificates', label: { id: 'Sertifikat', en: 'Certificates' } },
  { id: 'contact', label: { id: 'Kontak', en: 'Contact' } },
];

export const ui = {
  searchPlaceholder: { id: 'Cari bagian, proyek, atau keahlian…', en: 'Search sections, projects or skills…' } as Bi,
  searchEmpty: { id: 'Tidak ada hasil. Coba kata lain.', en: 'No results. Try another word.' } as Bi,
  searchHint: { id: '↑ ↓ untuk pilih · Enter untuk buka · Esc untuk tutup', en: '↑ ↓ to select · Enter to open · Esc to close' } as Bi,
  searchLabel: { id: 'Pencarian', en: 'Search' } as Bi,
  searchOpen: { id: 'Cari', en: 'Search' } as Bi,
  themeDark: { id: 'Mode gelap', en: 'Dark mode' } as Bi,
  themeLight: { id: 'Mode terang', en: 'Light mode' } as Bi,
  langLabel: { id: 'Ganti bahasa', en: 'Switch language' } as Bi,
  menu: { id: 'Menu', en: 'Menu' } as Bi,
  close: { id: 'Tutup', en: 'Close' } as Bi,
  backToTop: { id: 'Ke atas', en: 'Back to top' } as Bi,
  scrollHint: { id: 'Gulir', en: 'Scroll' } as Bi,
  detail: { id: 'Lihat detail', en: 'View detail' } as Bi,
  preview: { id: 'Pratinjau Proyek', en: 'Project Preview' } as Bi,
  demo: { id: 'Buka Demo', en: 'Open Demo' } as Bi,
  code: { id: 'Kode', en: 'Code' } as Bi,
  noDemo: { id: 'Demo belum tersedia', en: 'Demo not available yet' } as Bi,
  noCode: { id: 'Repo belum ada', en: 'No repo yet' } as Bi,
  copy: { id: 'Salin', en: 'Copy' } as Bi,
  copied: { id: 'Tersalin!', en: 'Copied!' } as Bi,
  all: { id: 'Semua', en: 'All' } as Bi,
  hardSkills: { id: 'Hard Skills', en: 'Hard Skills' } as Bi,
  softSkills: { id: 'Soft Skills', en: 'Soft Skills' } as Bi,
  openImage: { id: 'Perbesar gambar', en: 'Enlarge image' } as Bi,
  playable: { id: 'Bisa dimainkan langsung di sini', en: 'Playable right here' } as Bi,
};

export const about = {
  label: { id: 'Tentang', en: 'About' } as Bi,
  title: { id: 'Siswa kelas 10 yang baru |mulai belajar.', en: 'A grade-10 student |just getting started.' } as Bi,
  lead: {
    id: 'Nama saya Reza Nur Kholis, biasa dipanggil Reza. Sekarang saya duduk di kelas X PPLG B, SMKN 2 Banjarmasin. Sebelumnya saya sekolah sambil tinggal di Pondok Pesantren Shiratuttholibin.',
    en: "My name is Reza Nur Kholis, Reza for short. I'm now in grade X PPLG B at SMKN 2 Banjarmasin. Before that I studied while living at the Shiratuttholibin Islamic boarding school.",
  } as Bi,
  body: [
    {
      id: 'Di jurusan PPLG saya mulai dari dasar: mengenal HTML dan CSS, menyusun halaman sederhana, lalu masuk ke logika pemrograman. Saya juga banyak mencoba Scratch karena di situ saya bisa langsung melihat hasil karya saya berjalan.',
      en: 'In the PPLG major I started from the basics: learning HTML and CSS, building simple pages, then moving on to programming logic. I also spend a lot of time in Scratch, because there I can see my work run right away.',
    },
    {
      id: 'Saya sadar masih jauh dari kata mahir. Karena itu situs ini tidak saya isi dengan angka yang dilebih-lebihkan — hanya karya yang benar-benar sudah saya buat dan pelajaran yang sedang saya jalani.',
      en: 'I know I am still far from skilled. That is why this site is not filled with exaggerated numbers — only work I have actually made and lessons I am currently working through.',
    },
  ] as Bi[],
  facts: [
    { k: { id: 'Nama lengkap', en: 'Full name' } as Bi, v: { id: 'Reza Nur Kholis', en: 'Reza Nur Kholis' } as Bi },
    { k: { id: 'Sekolah', en: 'School' } as Bi, v: { id: 'SMKN 2 Banjarmasin — Kelas X PPLG B', en: 'SMKN 2 Banjarmasin — Grade X PPLG B' } as Bi },
    { k: { id: 'Jurusan', en: 'Major' } as Bi, v: { id: 'Pengembangan Perangkat Lunak & Gim', en: 'Software & Game Development' } as Bi },
    { k: { id: 'Asal sekolah', en: 'Previous school' } as Bi, v: { id: 'SDN Kuin Utara 4 & PP Shiratuttholibin', en: 'SDN Kuin Utara 4 & PP Shiratuttholibin' } as Bi },
    { k: { id: 'Domisili', en: 'Location' } as Bi, v: { id: 'Banjarmasin, Kalsel', en: 'Banjarmasin, South Kalimantan' } as Bi },
    { k: { id: 'Fokus sekarang', en: 'Current focus' } as Bi, v: { id: 'Dasar web & game Scratch', en: 'Web basics & Scratch games' } as Bi },
  ],
  educationTitle: { id: 'Riwayat Pendidikan', en: 'Education' } as Bi,
  education: [
    {
      year: '2025 — sekarang',
      title: 'SMKN 2 Banjarmasin',
      sub: { id: 'Kelas X PPLG B · Pengembangan Perangkat Lunak & Gim', en: 'Grade X PPLG B · Software & Game Development' } as Bi,
      note: { id: 'Materi: dasar pemrograman, HTML/CSS, algoritma, dan proyek P5.', en: 'Courses: programming basics, HTML/CSS, algorithms, P5 projects.' } as Bi,
    },
    {
      year: '2022 — 2025',
      title: 'Pondok Pesantren Shiratuttholibin',
      sub: { id: 'Pendidikan menengah pertama sambil tinggal di asrama', en: 'Lower secondary school while living in the dormitory' } as Bi,
      note: { id: 'Belajar agama dan kedisiplinan, mulai mengenal komputer di waktu luang.', en: 'Studied religion and discipline, started exploring computers in free time.' } as Bi,
    },
    {
      year: '2016 — 2022',
      title: 'SDN Kuin Utara 4',
      sub: { id: 'Pendidikan dasar', en: 'Primary education' } as Bi,
      note: { id: 'Pertama kali belajar mengetik dan memakai komputer sekolah.', en: 'First learned to type and use the school computer.' } as Bi,
    },
  ],
  interestsTitle: { id: 'Minat', en: 'Interests' } as Bi,
  interests: [
    { title: { id: 'Game Scratch', en: 'Scratch Games' } as Bi, desc: { id: 'Menyusun blok gerak, suara, dan animasi jadi game kecil yang bisa dimainkan.', en: 'Combining motion, sound and animation blocks into small playable games.' } as Bi },
    { title: { id: 'Dasar Web', en: 'Web Basics' } as Bi, desc: { id: 'Latihan HTML dan CSS: struktur halaman, warna, dan tata letak sederhana.', en: 'Practising HTML and CSS: page structure, colour and simple layout.' } as Bi },
    { title: { id: 'Desain Sederhana', en: 'Simple Design' } as Bi, desc: { id: 'Mencoba Figma dan Canva untuk membuat tampilan yang rapi dan mudah dibaca.', en: 'Trying Figma and Canva to make clean, easy-to-read layouts.' } as Bi },
    { title: { id: 'Belajar Mandiri', en: 'Self Learning' } as Bi, desc: { id: 'Mengikuti materi interaktif di HP atau laptop, lalu langsung dipraktikkan.', en: 'Following interactive lessons on phone or laptop, then practising right away.' } as Bi },
  ],
};

export const skills = {
  label: { id: 'Keahlian', en: 'Skills' } as Bi,
  title: { id: 'Keahlian yang masih |saya pelajari', en: 'Skills I am still |learning' } as Bi,
  desc: {
    id: 'Angka di bawah ini masih rendah dan memang apa adanya — saya baru mulai. Anggap ini peta jalan belajar, bukan klaim sudah mahir.',
    en: 'The numbers below are still low and honest — I have only just started. Treat them as a learning roadmap, not a claim of mastery.',
  } as Bi,
  hard: [
    { name: 'Scratch (blok)', value: 55, note: { id: 'Sprite, blok gerak, suara, variabel', en: 'Sprites, motion blocks, sound, variables' } as Bi },
    { name: 'HTML & CSS', value: 45, note: { id: 'Struktur halaman, warna, flex sederhana', en: 'Page structure, colour, simple flex' } as Bi },
    { name: 'JavaScript', value: 25, note: { id: 'Variabel, kondisi, tombol interaktif', en: 'Variables, conditions, interactive buttons' } as Bi },
    { name: 'UI Design (Figma)', value: 30, note: { id: 'Menyusun layout dan memilih warna', en: 'Laying out screens and choosing colours' } as Bi },
    { name: 'Git & GitHub', value: 25, note: { id: 'Commit dan upload tugas', en: 'Commits and uploading assignments' } as Bi },
    { name: 'React & Next.js', value: 15, note: { id: 'Baru mengenal komponen', en: 'Just met components' } as Bi },
    { name: 'PHP & MySQL', value: 10, note: { id: 'Baru teori dasar', en: 'Theory only so far' } as Bi },
  ],
  soft: [
    { name: { id: 'Rasa Ingin Tahu', en: 'Curiosity' } as Bi, value: 85 },
    { name: { id: 'Tanggung Jawab', en: 'Responsibility' } as Bi, value: 78 },
    { name: { id: 'Kerja Tim', en: 'Teamwork' } as Bi, value: 72 },
    { name: { id: 'Komunikasi', en: 'Communication' } as Bi, value: 68 },
    { name: { id: 'Manajemen Waktu', en: 'Time Management' } as Bi, value: 60 },
    { name: { id: 'Problem Solving', en: 'Problem Solving' } as Bi, value: 55 },
  ],
  tools: ['Scratch', 'VS Code', 'GitHub', 'Figma', 'Canva', 'Chrome DevTools'],
};

export type Project = {
  id: string;
  name: string;
  year: string;
  kind: 'dashboard' | 'landing' | 'app' | 'editorial' | 'scratch';
  tag: Bi;
  tagline: Bi;
  goal: Bi;
  role: Bi;
  tech: string[];
  features: Bi[];
  demo: string;
  code: string | null;
  embed?: string;
  accent: string;
  mockTitle: string;
};

export const projects: Project[] = [
  {
    id: 'bubu-huruf',
    name: 'Mengenal Huruf — Bubu',
    year: '2026',
    kind: 'scratch',
    accent: '#ffb43b',
    tag: { id: 'Game Scratch', en: 'Scratch Game' },
    tagline: {
      id: 'Game edukasi mengenal huruf bersama Bubu si pinguin, dibuat dengan blok Scratch.',
      en: 'An educational letter-learning game with Bubu the penguin, built with Scratch blocks.',
    },
    goal: {
      id: 'Ini karya pertama saya yang bisa dimainkan orang lain. Tujuannya sederhana: mengajak anak-anak mengenal huruf lewat karakter pinguin, bukan lewat hafalan.',
      en: 'This is my first piece of work other people can actually play. The goal was simple: invite children to learn letters through a penguin character instead of memorising.',
    },
    role: { id: 'Semua sendiri: ide, blok kode, sprite, dan suara', en: 'Everything solo: idea, code blocks, sprites and sound' },
    tech: ['Scratch', 'Blok kode', 'Animasi sprite'],
    features: [
      { id: 'Karakter Bubu si pinguin dengan animasi', en: 'Bubu the penguin with simple animation' },
      { id: 'Blok gerak, suara, dan percakapan', en: 'Motion, sound and speech blocks' },
      { id: 'Mengenalkan huruf lewat interaksi', en: 'Learning letters through interaction' },
      { id: 'Langsung bisa dimainkan di browser', en: 'Playable straight in the browser' },
    ],
    demo: 'https://scratch.mit.edu/projects/1386867409/',
    code: null,
    embed: 'https://scratch.mit.edu/projects/1386867409/embed',
    mockTitle: 'scratch.mit.edu/projects/1386867409',
  },
  {
    id: 'portfolio',
    name: 'Portfolio v1',
    year: '2026',
    kind: 'editorial',
    accent: '#9ff0c2',
    tag: { id: 'Website Pribadi', en: 'Personal Site' },
    tagline: {
      id: 'Website yang sedang Anda lihat — dibuat dengan Next.js, GSAP, Locomotive Scroll, dan Three.js.',
      en: "The site you're reading — built with Next.js, GSAP, Locomotive Scroll and Three.js.",
    },
    goal: {
      id: 'Saya butuh satu halaman yang bisa menampung semua tugas dan karya, supaya guru maupun teman cukup membuka satu tautan.',
      en: 'I needed one page that holds all my assignments and work, so teachers and friends only need to open a single link.',
    },
    role: { id: 'Dibuat mengikuti tutorial, lalu saya ubah sendiri', en: 'Built by following a tutorial, then customised myself' },
    tech: ['Next.js', 'GSAP', 'Three.js', 'Locomotive Scroll'],
    features: [
      { id: 'Tema gelap & terang, dua bahasa (ID/EN)', en: 'Dark & light theme, two languages (ID/EN)' },
      { id: 'Smooth scroll dan animasi saat menggulir', en: 'Smooth scroll and scroll animations' },
      { id: 'Pencarian cepat dengan keyboard', en: 'Fast keyboard search' },
      { id: 'Pratinjau proyek & formulir pesan', en: 'Project previews & message form' },
    ],
    demo: '',
    code: 'https://github.com/ezakholis62',
    mockTitle: 'rezakholis.vercel.app',
  },
];

export const projectsSection = {
  label: { id: 'Proyek', en: 'Projects' } as Bi,
  title: { id: 'Karya yang sudah saya |selesaikan', en: 'Work I have |finished' } as Bi,
  desc: {
    id: 'Jumlahnya masih sedikit dan itu wajar. Klik kartu untuk melihat tujuan, teknologi, peran, dan fiturnya. Proyek Scratch bisa langsung dimainkan di dalam halaman ini.',
    en: 'There are only a few so far, and that is fine. Click a card to see the goal, tech, role and features. The Scratch project can be played right inside this page.',
  } as Bi,
  labels: {
    goal: { id: 'Tujuan', en: 'Goal' } as Bi,
    tech: { id: 'Teknologi', en: 'Tech' } as Bi,
    role: { id: 'Peran', en: 'Role' } as Bi,
    features: { id: 'Fitur', en: 'Features' } as Bi,
    play: { id: 'Mainkan di sini', en: 'Play here' } as Bi,
  },
};

export type Certificate = {
  title: Bi;
  issuer: string;
  year: string;
  tag: Bi;
  note: Bi;
  link: string;
  image?: string;
};

export const certificates = {
  label: { id: 'Sertifikat', en: 'Certificates' } as Bi,
  title: { id: 'Sertifikat & |bukti belajar', en: 'Certificates & |learning proof' } as Bi,
  desc: {
    id: 'Bukan piagam lomba, tapi tangkapan layar dari materi yang benar-benar saya kerjakan. Kolom ini akan bertambah saat ada sertifikat resmi.',
    en: 'Not competition medals, but screenshots of lessons I actually worked through. This column will grow once official certificates arrive.',
  } as Bi,
  items: [
    {
      title: { id: 'Dasar-Dasar HTML', en: 'HTML Fundamentals' } as Bi,
      issuer: 'Materi & tantangan interaktif',
      year: '2026',
      tag: { id: 'Bukti belajar', en: 'Learning proof' } as Bi,
      note: {
        id: 'Menyelesaikan tantangan menulis halaman HTML pertama (judul, head, dan body) sampai kode berjalan.',
        en: 'Completed the first HTML page challenge (title, head and body) until the code ran.',
      } as Bi,
      link: '',
      image: asset('/sertifikat-1.png'),
    },
  ] as Certificate[],
};

export const contact = {
  label: { id: 'Kontak', en: 'Contact' } as Bi,
  title: { id: 'Ayo ngobrol atau |belajar bareng', en: "Let's talk or |learn together" } as Bi,
  desc: {
    id: 'Terbuka untuk teman yang ingin belajar bareng, bertanya soal tugas, atau memberi masukan untuk karya saya. Saya biasanya membalas dalam 1—2 hari.',
    en: 'Open to friends who want to learn together, ask about assignments, or give feedback on my work. I usually reply within 1—2 days.',
  } as Bi,
  emailLabel: { id: 'Email', en: 'Email' } as Bi,
  formTitle: { id: 'Formulir Kesan & Pesan', en: 'Impressions & Messages' } as Bi,
  formDesc: {
    id: 'Tinggalkan kesan, saran, atau pesan. Nama dan pesan Anda akan tersimpan di daftar pesan situs ini.',
    en: 'Leave an impression, suggestion or message. Your name and message are stored in this site’s message list.',
  } as Bi,
  name: { id: 'Nama', en: 'Name' } as Bi,
  namePh: { id: 'Nama kamu', en: 'Your name' } as Bi,
  email: { id: 'Email (opsional)', en: 'Email (optional)' } as Bi,
  emailPh: { id: 'nama@email.com', en: 'name@email.com' } as Bi,
  message: { id: 'Kesan & pesan', en: 'Impression & message' } as Bi,
  messagePh: { id: 'Tulis kesan atau saranmu di sini…', en: 'Write your impression or suggestion here…' } as Bi,
  send: { id: 'Kirim Pesan', en: 'Send Message' } as Bi,
  sending: { id: 'Mengirim…', en: 'Sending…' } as Bi,
  success: { id: 'Terima kasih! Pesanmu sudah tersimpan.', en: 'Thank you! Your message has been saved.' } as Bi,
  error: { id: 'Gagal mengirim. Coba lagi ya.', en: 'Failed to send. Please try again.' } as Bi,
  emailFallback: {
    id: 'Pesanmu dibuka di aplikasi email — tinggal klik kirim.',
    en: 'Your message opened in your email app — just press send.',
  } as Bi,
  required: { id: 'Nama dan pesan wajib diisi.', en: 'Name and message are required.' } as Bi,
  response: { id: 'Biasanya dibalas < 2 hari', en: 'Usually replies < 2 days' } as Bi,
  availability: { id: 'Terbuka untuk kolaborasi', en: 'Open to collaboration' } as Bi,
};

export const footer = {
  tagline: {
    id: 'Dibuat sambil belajar — satu tugas, satu halaman, satu langkah.',
    en: 'Made while learning — one assignment, one page, one step at a time.',
  } as Bi,
  builtWith: { id: 'Dibangun dengan', en: 'Built with' } as Bi,
  rights: { id: 'Semua hak dilindungi.', en: 'All rights reserved.' } as Bi,
  madeIn: { id: 'Banjarmasin, Indonesia', en: 'Banjarmasin, Indonesia' } as Bi,
};
