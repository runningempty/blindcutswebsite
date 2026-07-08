export interface ChronologyItem {
  date: string;
  time: string;
  event: string;
  recordSource: string;
  severity: "alert" | "warning" | "info";
  explanation: string;
}

export interface DeviationAlert {
  standardOfCare: string;
  deviation: string;
  impact: string;
  litigationCitation: string;
}

export interface CaseValidationResponse {
  caseScore: number;
  summary: string;
  chronology: ChronologyItem[];
  deviations: DeviationAlert[];
}

export interface BookingDetails {
  id: string;
  practitionerName: string;
  firmName: string;
  email: string;
  volume: string;
  timestamp: string;
}

export interface DynamicPage {
  id: string;
  title: string;
  navTitle: string;
  isSystem: boolean;
  isEnabled: boolean;
  content: string; // Markdown/HTML for custom pages
}

export interface AdminSettings {
  flatRate: string; // e.g. "1,995"
  heroTitle: string;
  heroSub: string;
  sansFont: string; // "Outfit" | "Inter" | "Space Grotesk"
  serifFont: string; // "Playfair Display" | "Lora" | "Merriweather"
  monoFont: string; // "JetBrains Mono" | "Fira Code"
  primaryColor: string; // "emerald" | "blue" | "indigo" | "violet" | "amber" | "rose" | "cyan"
  backgroundColor: string; // hex
  textColor: string; // hex
}
