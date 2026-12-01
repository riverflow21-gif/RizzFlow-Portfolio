import type { AdvantageItem, WorkflowStep } from "@/types";

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: "adv-speed",
    metric: "1–5 DAYS",
    title: "Pengerjaan Kilat Siap Pakai",
    description:
      "Estimasi durasi disepakati sejak awal. Kamu terima beres dalam bentuk link web aktif yang langsung bisa dibagikan ke pelanggan maupun tamu.",
    icon: "zap",
  },
  {
    id: "adv-custom",
    metric: "NON-TEMPLATE",
    title: "Desain Eksklusif & Ramah HP",
    description:
      "Setiap micro-website disusun mengikuti karakter brand atau acaramu—bukan template pasaran—dan diuji nyaman dibuka di layar smartphone.",
    icon: "sparkles",
  },
  {
    id: "adv-flexible",
    metric: "CUSTOM FLOW",
    title: "Alur Fleksibel Sesuai Bisnis",
    description:
      "Tidak memaksakan sistem yang kaku. Fitur dan alur kerja web menyesuaikan kebiasaan operasional usahamu agar benar-benar terpakai setiap hari.",
    icon: "sliders",
  },
  {
    id: "adv-handover",
    metric: "READY TO SCALE",
    title: "Siap Domain Sendiri & Mudah Dikelola",
    description:
      "Struktur halaman rapi, ringan, mudah diperbarui, dan siap dihubungkan ke domain kustom (.com / .id) maupun dikembangkan ke tahap berikutnya.",
    icon: "layers",
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "01",
    title: "Brief Singkat & Referensi",
    description:
      "Pilih jenis website lewat Mini Brief di bawah atau kirim contoh referensi yang kamu suka. Kita sepakati fitur, estimasi hari, dan biaya secara transparan.",
    note: "Lingkup jelas sejak hari pertama",
  },
  {
    step: "02",
    title: "Pengerjaan & Live Preview",
    description:
      "Web dikerjakan terfokus dalam 1–5 hari. Kamu langsung mendapat link live preview yang bisa diklik dan dicoba langsung dari HP sebelum finalisasi.",
    note: "Progres terlihat nyata, bukan sekadar screenshot",
  },
  {
    step: "03",
    title: "Revisi Ringan & Serah Terima",
    description:
      "Lakukan penyesuaian teks, warna, atau detail kecil hingga sesuai ekspektasi. Setelah cocok, web diserahkan dalam kondisi aktif dan siap pakai.",
    note: "Link langsung siap disebar",
  },
];