import type { ProjectCategory, ProjectItem } from "@/types";

export const PROJECT_CATEGORIES: { value: ProjectCategory; label: string }[] = [
  { value: "all", label: "Semua" },
  { value: "toko-digital", label: "Toko Digital" },
  { value: "undangan-interaktif", label: "Undangan Interaktif" },
  { value: "alat-umkm", label: "Alat UMKM" },
  { value: "web-bisnis", label: "Web Bisnis" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-toko-digital",
    slug: "toko-produk-digital",
    title: "RizzFlow Store — Toko Produk Digital",
    category: "toko-digital",
    categoryLabel: "Toko Digital",
    status: "live",
    shortSummary:
      "Etalase jualan produk digital mandiri dengan alur checkout cepat, pembayaran QRIS, dan pengiriman otomatis tanpa potongan marketplace.",
    problem:
      "Penjual produk digital sering repot melayani pengiriman file manual lewat chat satu per satu dan terpotong komisi besar di platform pihak ketiga.",
    solution:
      "Dibangun web toko ringan khusus satu brand dengan katalog rapi, verifikasi pembayaran QRIS, pengiriman file/akses otomatis, dan halaman kelola pesanan yang mudah dipakai dari HP.",
    turnaround: "4–5 Hari",
    highlights: [
      "Checkout ringkas ramah layar HP dengan QRIS",
      "Pengiriman file & konfirmasi pesanan otomatis",
      "Panel admin ringan untuk atur produk & pantau transaksi",
      "Tanpa biaya langganan bulanan platform pihak ketiga",
    ],
    previewImage: "/images/projects/toko-digital.webp",
    briefType: "Toko Produk Digital",
    // GANTI URL DI BAWAH DENGAN LINK LIVE DEMO TOKO DIGITAL KAMU:
    liveUrl: "https://rizzflow-theta.vercel.app",
  },
  {
    id: "proj-undangan-digital",
    slug: "undangan-digital-interaktif",
    title: "Aurelia — Undangan Digital Interaktif",
    category: "undangan-interaktif",
    categoryLabel: "Undangan Interaktif",
    status: "live",
    shortSummary:
      "Undangan pernikahan berbasis web bergaya eksklusif dengan nama tamu personal, galeri interaktif, musik latar, dan kontrol isi mandiri.",
    problem:
      "Banyak undangan digital memakai template pasaran yang desainnya seragam, berat saat dibuka dari tautan WhatsApp, dan sulit disesuaikan dengan tema acara.",
    solution:
      "Dirancang undangan web custom yang ringan dibuka di HP, mendukung nama tamu otomatis per tautan, galeri foto mulus, tombol lokasi & amplop digital, serta panel ubah konten praktis.",
    turnaround: "2–3 Hari",
    highlights: [
      "Desain custom eksklusif sesuai konsep acara (non-template)",
      "Nama tamu otomatis di sampul undangan lewat link",
      "Galeri interaktif, peta lokasi, RSVP, & amplop digital",
      "Ringan dibuka langsung dari browser bawaan WhatsApp",
    ],
    previewImage: "/images/projects/undangan-digital.webp",
    briefType: "Undangan Digital Custom",
    // GANTI URL DI BAWAH DENGAN LINK LIVE DEMO UNDANGAN DIGITAL KAMU:
    liveUrl: "https://serena-wedding.vercel.app/",
  },
  {
    id: "proj-kasir-umkm",
    slug: "web-kasir-nota-cepat-umkm",
    title: "Kasir & Nota Cepat Fleksibel UMKM",
    category: "alat-umkm",
    categoryLabel: "Alat UMKM",
    status: "preview",
    shortSummary:
      "Aplikasi web kasir dan pencatat nota instan untuk toko grosir/eceran yang harganya luwes mengikuti kebiasaan jualan harian.",
    problem:
      "Software kasir konvensional terlalu kaku untuk toko grosir/UMKM yang punya harga nego, pesanan masuk via WhatsApp, dan tidak ingin repot input stok berlapis.",
    solution:
      "Menyediakan alat kasir berbasis browser dengan input barang cepat, harga fleksibel per transaksi, rekap harian, serta cetak atau kirim struk digital langsung ke WhatsApp pembeli.",
    turnaround: "3–5 Hari",
    highlights: [
      "Alur transaksi fleksibel cocok untuk harga grosir & eceran",
      "Bisa langsung dipakai dari browser HP atau laptop toko",
      "Buat nota rapi siap kirim ke WhatsApp pelanggan",
      "Ringan, bebas menu rumit yang jarang terpakai",
    ],
    previewImage: "/images/projects/kasir-umkm.webp",
    briefType: "Web Kasir / Alat UMKM",
    // Jika proyek ini sudah online nanti, ubah status menjadi "live" dan isi liveUrl di sini:
    // liveUrl: "https://...",
  },
  {
    id: "proj-web-bisnis",
    slug: "landing-page-profil-bisnis",
    title: "Landing Page & Profil Usaha Lokal",
    category: "web-bisnis",
    categoryLabel: "Web Bisnis",
    status: "preview",
    shortSummary:
      "Halaman profil usaha dan promosi produk yang tersusun jelas untuk meningkatkan kepercayaan calon pembeli dan mengarahkan chat ke WhatsApp.",
    problem:
      "Banyak usaha lokal hanya mengandalkan bio media sosial sehingga informasi produk, lokasi, dan keunggulan usaha tersebar dan kurang meyakinkan pembeli baru.",
    solution:
      "Menyusun landing page cepat muat dengan struktur penawaran tajam, katalog produk/layanan yang mudah dipindai di HP, peta lokasi, serta tombol pesan langsung ke WhatsApp.",
    turnaround: "1–3 Hari",
    highlights: [
      "Tampilan rapi, cepat dibuka di jaringan 4G mobile",
      "Struktur konten disusun khusus untuk mendorong klik chat",
      "Siap tampil rapi saat link dibagikan ke WhatsApp & medsos",
      "Mudah ditambahkan ke profil Google Maps & bio Instagram",
    ],
    previewImage: "/images/projects/web-bisnis.webp",
    briefType: "Landing Page / Web Profil",
    // Jika proyek ini sudah online nanti, ubah status menjadi "live" dan isi liveUrl di sini:
    // liveUrl: "https://...",
  },
];