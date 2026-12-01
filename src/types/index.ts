export type ProjectCategory =
  | "all"
  | "toko-digital"
  | "undangan-interaktif"
  | "alat-umkm"
  | "web-bisnis";

export type ProjectStatus = "live" | "preview";

export type PortfolioTab = "projects" | "certificates" | "stack";

export type BriefProjectType =
  | "Landing Page / Web Profil"
  | "Undangan Digital Custom"
  | "Toko Produk Digital"
  | "Web Kasir / Alat UMKM"
  | "Lainnya";

export type BriefTimeline =
  | "Kilat (1–3 Hari)"
  | "Standar (3–5 Hari)"
  | "Fleksibel";

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  status: ProjectStatus;
  shortSummary: string;
  problem: string;
  solution: string;
  turnaround: string;
  highlights: string[];
  previewImage: string;
  briefType: BriefProjectType;
  liveUrl?: string;
}

export type AdvantageIconName = "zap" | "sparkles" | "sliders" | "layers";

export interface AdvantageItem {
  id: string;
  metric: string;
  title: string;
  description: string;
  icon: AdvantageIconName;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  note: string;
}

export interface AboutStatItem {
  value: string;
  label: string;
  caption: string;
}

export interface JourneyItem {
  period: string;
  role: string;
  place: string;
  summary: string;
}

export interface BuildPrincipleItem {
  code: string;
  title: string;
  description: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: string;
  summary: string;
  image?: string;
  credentialUrl?: string;
}

export type TechStackIconKey =
  | "nextjs"
  | "typescript"
  | "react"
  | "tailwind"
  | "javascript"
  | "html"
  | "css"
  | "three"
  | "gsap"
  | "supabase"
  | "git"
  | "vercel";

export interface TechStackItem {
  id: string;
  name: string;
  category: string;
  iconKey: TechStackIconKey;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BriefFormState {
  projectType: BriefProjectType;
  timeline: BriefTimeline;
  clientName: string;
  details: string;
}

export interface BriefValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof BriefFormState, string>>;
}

export interface ParticleConfig {
  desktopCount: number;
  mobileCount: number;
  maxDpr: number;
  mobileMaxDpr: number;
}