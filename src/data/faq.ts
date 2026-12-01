import type { BriefProjectType, BriefTimeline, FaqItem } from "@/types";

export const ABOUT_CONTENT = {
  eyebrow: "ABOUT",
  heading: "Di Balik RizzFlow",
  paragraphs: [
    "Halo, saya Faris — Independent Micro Web App Builder di balik RizzFlow. Saya fokus membangun website berskala ringkas yang tajam secara visual sekaligus langsung menyelesaikan kebutuhan nyata: mulai dari landing page bisnis, undangan digital interaktif, toko produk digital, hingga alat operasional ringan untuk UMKM.",
    "Dengan latar belakang studi Manajemen sekaligus praktik langsung di lapangan, setiap antarmuka saya rancang agar mudah dipahami pengguna awam, cepat dibuka lewat HP, dan bebas dari kerumitan yang tidak diperlukan.",
  ],
} as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-communication",
    question: "Bagaimana alur diskusi dan koordinasi selama proyek berlangsung?",
    answer:
      "Seluruh diskusi, pengiriman referensi, pembaruan progres, hingga revisi dilakukan ringkas 100% lewat chat teks tanpa perlu repot menjadwalkan meeting atau video call. Lebih hemat waktu, fleksibel dibalas di sela kesibukan, dan seluruh catatan proyek terdokumentasi rapi.",
  },
  {
    id: "faq-duration",
    question: "Apakah pengerjaan benar-benar bisa selesai dalam 1–5 hari?",
    answer:
      "Ya, untuk lingkup micro-website seperti landing page, web profil usaha, undangan digital custom, atau alat kasir ringan. Durasi pastinya bergantung pada kompleksitas fitur dan kesiapan materi (teks/foto), lalu disepakati sejak awal sebelum pengerjaan dimulai.",
  },
  {
    id: "faq-revision",
    question: "Apakah tersedia kesempatan revisi sebelum serah terima akhir?",
    answer:
      "Tentu. Kamu akan menerima link live preview yang bisa langsung dicoba di HP, lengkap dengan sesi revisi ringan (teks, foto, warna, dan detail tata letak) agar hasil akhir benar-benar sesuai harapan.",
  },
  {
    id: "faq-payment",
    question: "Bagaimana mekanisme pembayaran yang aman untuk proyek baru?",
    answer:
      "Pengerjaan dimulai setelah kesepakatan ruang lingkup dan DP 50%. Pelunasan dilakukan setelah seluruh fitur selesai dikerjakan dan kamu sudah mengecek langsung melalui link live preview.",
  },
  {
    id: "faq-domain",
    question: "Apakah website sudah ramah HP dan bisa memakai domain sendiri?",
    answer:
      "Semua website dirancang mobile-first agar cepat dan rapi dibuka dari tautan WhatsApp maupun media sosial. Secara default web langsung aktif memakai link siap sebar, dan dapat dihubungkan ke domain kustom (.com / .id) kapan pun dibutuhkan.",
  },
];

export const BRIEF_PROJECT_TYPES: BriefProjectType[] = [
  "Landing Page / Web Profil",
  "Undangan Digital Custom",
  "Toko Produk Digital",
  "Web Kasir / Alat UMKM",
  "Lainnya",
];

export const BRIEF_TIMELINES: BriefTimeline[] = [
  "Kilat (1–3 Hari)",
  "Standar (3–5 Hari)",
  "Fleksibel",
];