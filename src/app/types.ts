export interface OGTemplate {
  id: string;
  name: string;
  bgGradient: string;
  textColor: string;
  subtitleColor: string;
  fontSize: number;
  subtitleFontSize: number;
  pattern: "none" | "dots" | "grid" | "diagonal" | "circles";
  fontFamily: string;
  showLogo: boolean;
  logoPosition: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}

export const DEFAULT_TEMPLATES: OGTemplate[] = [
  {
    id: "stripe-purple",
    name: "Stripe Purple",
    bgGradient: "linear-gradient(135deg, #635bff 0%, #7c3aed 50%, #a855f7 100%)",
    textColor: "#ffffff",
    subtitleColor: "#e0d4ff",
    fontSize: 48,
    subtitleFontSize: 24,
    pattern: "dots",
    fontFamily: "Inter",
    showLogo: false,
    logoPosition: "bottom-right",
  },
  {
    id: "dark-minimal",
    name: "Dark Minimal",
    bgGradient: "linear-gradient(135deg, #0a0e27 0%, #1a1f3a 100%)",
    textColor: "#e6e8f0",
    subtitleColor: "#8892b0",
    fontSize: 44,
    subtitleFontSize: 22,
    pattern: "grid",
    fontFamily: "Inter",
    showLogo: false,
    logoPosition: "top-right",
  },
  {
    id: "sunset-orange",
    name: "Sunset Warm",
    bgGradient: "linear-gradient(135deg, #f97316 0%, #ef4444 50%, #ec4899 100%)",
    textColor: "#ffffff",
    subtitleColor: "#fff3e0",
    fontSize: 46,
    subtitleFontSize: 24,
    pattern: "none",
    fontFamily: "Inter",
    showLogo: false,
    logoPosition: "bottom-left",
  },
  {
    id: "ocean-teal",
    name: "Ocean Teal",
    bgGradient: "linear-gradient(135deg, #0d9488 0%, #0ea5e9 50%, #6366f1 100%)",
    textColor: "#ffffff",
    subtitleColor: "#ccfbf1",
    fontSize: 46,
    subtitleFontSize: 24,
    pattern: "circles",
    fontFamily: "Inter",
    showLogo: false,
    logoPosition: "top-right",
  },
  {
    id: "clean-white",
    name: "Clean White",
    bgGradient: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
    textColor: "#0a2540",
    subtitleColor: "#525f7f",
    fontSize: 48,
    subtitleFontSize: 24,
    pattern: "dots",
    fontFamily: "Inter",
    showLogo: false,
    logoPosition: "bottom-right",
  },
  {
    id: "forest-green",
    name: "Forest Green",
    bgGradient: "linear-gradient(135deg, #065f46 0%, #059669 50%, #10b981 100%)",
    textColor: "#ffffff",
    subtitleColor: "#a7f3d0",
    fontSize: 46,
    subtitleFontSize: 24,
    pattern: "diagonal",
    fontFamily: "Inter",
    showLogo: false,
    logoPosition: "top-left",
  },
  {
    id: "midnight-blue",
    name: "Midnight Blue",
    bgGradient: "linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4f46e5 100%)",
    textColor: "#ffffff",
    subtitleColor: "#c7d2fe",
    fontSize: 44,
    subtitleFontSize: 22,
    pattern: "grid",
    fontFamily: "Inter",
    showLogo: false,
    logoPosition: "bottom-right",
  },
  {
    id: "rose-gold",
    name: "Rose Gold",
    bgGradient: "linear-gradient(135deg, #be185d 0%, #e11d48 50%, #f59e0b 100%)",
    textColor: "#ffffff",
    subtitleColor: "#ffe4e6",
    fontSize: 46,
    subtitleFontSize: 24,
    pattern: "none",
    fontFamily: "Inter",
    showLogo: false,
    logoPosition: "top-right",
  },
];

export interface OGConfig {
  title: string;
  subtitle: string;
  author: string;
  template: OGTemplate;
  width: number;
  height: number;
  customBg: string;
  customTextColor: string;
}
