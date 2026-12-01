import type {
  AboutStatItem,
  BuildPrincipleItem,
  CertificateItem,
  JourneyItem,
  TechStackItem,
} from "@/types";

export const HERO_FOCUS_ROLES: string[] = [
  "Landing Page & Web Profil Bisnis",
  "Undangan Digital Interaktif Custom",
  "Toko Produk Digital & Katalog QRIS",
  "Aplikasi Web Ringan untuk UMKM",
];

export const ABOUT_STATS: AboutStatItem[] = [
  {
    value: "4+",
    label: "Core Micro-Apps",
    caption: "Produk & konsep aktif yang dikurasi",
  },
  {
    value: "1–5",
    label: "Days Delivery",
    caption: "Siklus pengerjaan cepat siap pakai",
  },
  {
    value: "3+",
    label: "Programs & Certs",
    caption: "Pelatihan teknologi & literasi bisnis",
  },
];

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    period: "2025 — Sekarang",
    role: "Independent Micro Web App Builder",
    place: "RizzFlow Studio",
    summary:
      "Merancang dan membangun micro-website berfokus pada kecepatan, kejelasan fungsi, serta estetika modern untuk kebutuhan UMKM, acara, dan toko produk digital.",
  },
  {
    period: "2025 — Sekarang",
    role: "Mahasiswa S1 Manajemen",
    place: "Universitas Pamulang",
    summary:
      "Memadukan pemahaman operasional bisnis dan perilaku pelanggan ke dalam setiap struktur halaman web agar tidak sekadar bagus dilihat, tapi juga efektif dipakai.",
  },
];

export const BUILD_PRINCIPLES: BuildPrincipleItem[] = [
  {
    code: "01",
    title: "Craft Over Templates",
    description:
      "Setiap proyek dibangun dari nol dengan karakter visual sendiri—bukan mendaur ulang template pasaran yang mudah ditebak.",
  },
  {
    code: "02",
    title: "Mobile-First Speed",
    description:
      "Dirancang ringan agar nyaman diakses dari tautan WhatsApp maupun media sosial di layar HP tanpa layar loading yang membosankan.",
  },
  {
    code: "03",
    title: "Practical Architecture",
    description:
      "Fokus pada fitur yang benar-benar dipakai sehari-hari dengan struktur kode bersih yang mudah diperluas kapan saja.",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-idcamp",
    title: "IDCamp Data Scientist Program",
    issuer: "Indosat Ooredoo Hutchison × Dicoding",
    year: "2025",
    category: "Data & Tech Program",
    summary:
      "Program pembelajaran terstruktur pemrograman, pengolahan data, dan fondasi teknologi modern bersama Dicoding.",
    // Jika sudah ada file gambar sertifikat, simpan ke public/images/certificates/ lalu isi:
    // image: "/images/certificates/idcamp.webp",
  },
  {
    id: "cert-arcade",
    title: "Google Skills Arcade Fasilitator",
    issuer: "Google Cloud × Dicoding",
    year: "2026",
    category: "Cloud & Modern Tools",
    summary:
      "Partisipasi program akselerasi praktik cloud, arsitektur web modern, dan produktivitas developer.",
    // image: "/images/certificates/arcade.webp",
  },
  {
    id: "cert-finlit",
    title: "Financial Literacy & Business Foundation",
    issuer: "IODA Academy × Plan Indonesia × DBS Foundation",
    year: "2026",
    category: "Business Literacy",
    summary:
      "Pelatihan manajemen keuangan praktis dan pengambilan keputusan usaha sebagai pondasi memahami kebutuhan klien UMKM.",
    // image: "/images/certificates/finlit.webp",
  },
];

export const TECH_STACK: TechStackItem[] = [
  { id: "ts-nextjs", name: "Next.js", category: "Framework", iconKey: "nextjs" },
  {
    id: "ts-typescript",
    name: "TypeScript",
    category: "Language",
    iconKey: "typescript",
  },
  { id: "ts-react", name: "React", category: "UI Library", iconKey: "react" },
  {
    id: "ts-tailwind",
    name: "Tailwind CSS",
    category: "Styling",
    iconKey: "tailwind",
  },
  {
    id: "ts-javascript",
    name: "JavaScript",
    category: "Language",
    iconKey: "javascript",
  },
  { id: "ts-html", name: "HTML5", category: "Markup", iconKey: "html" },
  { id: "ts-css", name: "CSS3", category: "Styling", iconKey: "css" },
  { id: "ts-three", name: "Three.js", category: "3D WebGL", iconKey: "three" },
  { id: "ts-gsap", name: "GSAP", category: "Animation", iconKey: "gsap" },
  {
    id: "ts-supabase",
    name: "Supabase",
    category: "Backend & DB",
    iconKey: "supabase",
  },
  { id: "ts-git", name: "Git", category: "Version Control", iconKey: "git" },
  { id: "ts-vercel", name: "Vercel", category: "Deployment", iconKey: "vercel" },
];