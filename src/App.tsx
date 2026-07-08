import React, { useState, useEffect } from "react";
import MarketingPage from "./components/MarketingPage";
import ClientPortal from "./components/ClientPortal";
import ChronologySandbox from "./components/ChronologySandbox";
import SecurityDrawer from "./components/SecurityDrawer";
import BookingPanel from "./components/BookingPanel";
import AdminPanel from "./components/AdminPanel";
import { DynamicPage, AdminSettings, BookingDetails } from "./types";
import { Scale, ShieldAlert, Sparkles, Server, HelpCircle, FileText, Lock, Menu, X, ChevronRight, Settings } from "lucide-react";

const DEFAULT_PAGES: DynamicPage[] = [
  { id: "overview", title: "Overview", navTitle: "Overview", isSystem: true, isEnabled: true, content: "" },
  { id: "portal", title: "Workspace", navTitle: "Workspace", isSystem: true, isEnabled: true, content: "" },
  { id: "sandbox", title: "Sandbox", navTitle: "Sandbox", isSystem: true, isEnabled: true, content: "" },
  { id: "security", title: "Compliance", navTitle: "Compliance", isSystem: true, isEnabled: true, content: "" },
  { id: "booking", title: "White-Glove Trial", navTitle: "White-Glove Trial", isSystem: true, isEnabled: true, content: "" },
];

const DEFAULT_SETTINGS: AdminSettings = {
  flatRate: "1,995",
  heroTitle: "Automated Clinical Case\nValidation & Master Chronology",
  heroSub: "The exclusive medical intelligence platform engineered for Personal Injury, Medical Malpractice, and Mass Tort managing partners. Instantly transform chaotic medical chart dumps into hyper-indexed, trial-ready clinical master binders.",
  sansFont: "Outfit",
  serifFont: "Playfair Display",
  monoFont: "JetBrains Mono",
  primaryColor: "emerald",
  backgroundColor: "#0F172A",
  textColor: "#e2e8f0"
};

const PRIMARY_COLORS_MAP = {
  emerald: {
    '--color-emerald-400': '#34d399',
    '--color-emerald-500': '#10b981',
    '--color-emerald-600': '#059669',
    '--color-emerald-700': '#047857',
    '--color-emerald-950': '#022c22',
    '--color-amber-400': '#34d399',
    '--color-amber-500': '#10b981',
    '--color-amber-600': '#059669',
  },
  blue: {
    '--color-emerald-400': '#60a5fa',
    '--color-emerald-500': '#3b82f6',
    '--color-emerald-600': '#2563eb',
    '--color-emerald-700': '#1d4ed8',
    '--color-emerald-950': '#172554',
    '--color-amber-400': '#60a5fa',
    '--color-amber-500': '#3b82f6',
    '--color-amber-600': '#2563eb',
  },
  indigo: {
    '--color-emerald-400': '#818cf8',
    '--color-emerald-500': '#6366f1',
    '--color-emerald-600': '#4f46e5',
    '--color-emerald-700': '#4338ca',
    '--color-emerald-950': '#1e1b4b',
    '--color-amber-400': '#818cf8',
    '--color-amber-500': '#6366f1',
    '--color-amber-600': '#4f46e5',
  },
  violet: {
    '--color-emerald-400': '#a78bfa',
    '--color-emerald-500': '#8b5cf6',
    '--color-emerald-600': '#7c3aed',
    '--color-emerald-700': '#6d28d9',
    '--color-emerald-950': '#2e1065',
    '--color-amber-400': '#a78bfa',
    '--color-amber-500': '#8b5cf6',
    '--color-amber-600': '#7c3aed',
  },
  amber: {
    '--color-emerald-400': '#fbbf24',
    '--color-emerald-500': '#f59e0b',
    '--color-emerald-600': '#d97706',
    '--color-emerald-700': '#b45309',
    '--color-emerald-950': '#451a03',
    '--color-amber-400': '#fbbf24',
    '--color-amber-500': '#f59e0b',
    '--color-amber-600': '#d97706',
  },
  rose: {
    '--color-emerald-400': '#fb7185',
    '--color-emerald-500': '#f43f5e',
    '--color-emerald-600': '#e11d48',
    '--color-emerald-700': '#be123c',
    '--color-emerald-950': '#4c0519',
    '--color-amber-400': '#fb7185',
    '--color-amber-500': '#f43f5e',
    '--color-amber-600': '#e11d48',
  },
  cyan: {
    '--color-emerald-400': '#22d3ee',
    '--color-emerald-500': '#06b6d4',
    '--color-emerald-600': '#0891b2',
    '--color-emerald-700': '#0e7490',
    '--color-emerald-950': '#083344',
    '--color-amber-400': '#22d3ee',
    '--color-amber-500': '#06b6d4',
    '--color-amber-600': '#0891b2',
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("overview");
  const [isSecurityDrawerOpen, setIsSecurityDrawerOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState<boolean>(false);

  const [pages, setPages] = useState<DynamicPage[]>(() => {
    const saved = localStorage.getItem("lit_chronology_pages");
    return saved ? JSON.parse(saved) : DEFAULT_PAGES;
  });

  const [settings, setSettings] = useState<AdminSettings>(() => {
    const saved = localStorage.getItem("lit_chronology_settings");
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  const [adminBookings, setAdminBookings] = useState<BookingDetails[]>([]);

  useEffect(() => {
    localStorage.setItem("lit_chronology_pages", JSON.stringify(pages));
  }, [pages]);

  useEffect(() => {
    localStorage.setItem("lit_chronology_settings", JSON.stringify(settings));
  }, [settings]);

  // Fetch registered trial bookings periodically
  const fetchBookings = async () => {
    try {
      const res = await fetch("/api/admin/bookings");
      if (res.ok) {
        const data = await res.json();
        setAdminBookings(data.bookings || []);
      }
    } catch (err) {
      console.error("Error fetching bookings:", err);
    }
  };

  useEffect(() => {
    fetchBookings();
    const interval = setInterval(fetchBookings, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleClearBookings = () => {
    setAdminBookings([]);
  };

  const handleResetDefaults = () => {
    setPages(DEFAULT_PAGES);
    setSettings(DEFAULT_SETTINGS);
  };

  const navigateToTab = (tab: string) => {
    setActiveTab(tab);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isPageEnabled = (id: string) => {
    return pages.some(p => p.id === id && p.isEnabled);
  };

  const activeColorSet = PRIMARY_COLORS_MAP[settings.primaryColor as keyof typeof PRIMARY_COLORS_MAP] || PRIMARY_COLORS_MAP.emerald;

  const appStyle = {
    fontFamily: `var(--font-sans)`,
    '--font-sans': `"${settings.sansFont}", ui-sans-serif, system-ui, sans-serif`,
    '--font-serif': `"${settings.serifFont}", Georgia, serif`,
    '--font-mono': `"${settings.monoFont}", ui-monospace, SFMono-Regular, monospace`,
    backgroundColor: settings.backgroundColor,
    color: settings.textColor,
    ...activeColorSet,
  } as React.CSSProperties;

  return (
    <div style={appStyle} className="min-h-screen flex flex-col justify-between selection:bg-emerald-500/20 selection:text-emerald-300">
      
      {/* Dynamic Header */}
      <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-emerald-500/30 px-4 sm:px-6 py-4.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo / Brand */}
          <div 
            onClick={() => navigateToTab("overview")} 
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="relative h-10 w-10 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-700 p-[1px] shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-all">
              <div className="h-full w-full rounded-[7px] bg-slate-950 flex items-center justify-center">
                <Scale className="h-4.5 w-4.5 text-emerald-400" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-base sm:text-lg tracking-tight text-white flex items-center gap-1.5">
                LITIGATOR<span className="text-emerald-500 font-sans font-semibold text-xs tracking-wider">CHRONOLOGY</span>
              </span>
              <span className="text-[10px] text-emerald-500/70 font-mono tracking-widest uppercase leading-none">Clinical Case Validation</span>
            </div>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-900/50 p-1 rounded-full border border-slate-800 font-sans">
            {pages.filter(p => p.isEnabled).map((page) => (
              <button
                key={page.id}
                onClick={() => navigateToTab(page.id)}
                id={`nav-${page.id}`}
                className={`rounded-full px-4.5 py-1.5 text-xs font-semibold tracking-wider uppercase transition-all ${
                  activeTab === page.id
                    ? "bg-emerald-500 text-slate-950 shadow-[0_0_15px_var(--color-emerald-500)] font-bold"
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                }`}
              >
                {page.navTitle}
              </button>
            ))}
          </nav>

          {/* Quick Security Trigger, Admin Console Launcher & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            {/* Reimbursable Badge - Desktop */}
            <div className="hidden lg:flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 font-mono text-[10px] text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
              <span>Flat ${settings.flatRate} Case Cost: 100% Reimbursable</span>
            </div>

            {/* Admin Console Launch button */}
            <button
              onClick={() => setIsAdminPanelOpen(true)}
              className="rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 p-2 text-slate-400 hover:text-white transition-all flex items-center gap-1.5"
              title="Admin CMS Control Center"
            >
              <Settings className="h-4 w-4 text-emerald-400 animate-spin" style={{ animationDuration: '12s' }} />
              <span className="hidden sm:inline text-[11px] font-mono font-medium">ADMIN</span>
            </button>

            <button
              onClick={() => setIsSecurityDrawerOpen(true)}
              id="hdr-lock-btn"
              className="rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 p-2 text-slate-400 hover:text-white transition-all flex items-center gap-1.5"
              title="IT Security Drawer"
            >
              <Lock className="h-4 w-4 text-emerald-400" />
              <span className="hidden sm:inline text-[11px] font-mono font-medium">HIPAA SECURED</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 p-2 text-slate-400 hover:text-white"
            >
              {isMobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-3 border-t border-slate-900 pt-3 space-y-1 animate-fade-in font-mono text-xs">
            {pages.filter(p => p.isEnabled).map((page) => (
              <button
                key={page.id}
                onClick={() => navigateToTab(page.id)}
                className={`w-full text-left rounded-lg p-2.5 ${activeTab === page.id ? "bg-slate-900 text-white" : "text-slate-400 hover:text-white"}`}
              >
                {page.title}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Layout Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
        {activeTab === "overview" && isPageEnabled("overview") && (
          <MarketingPage
            onNavigateToPortal={() => navigateToTab("portal")}
            onNavigateToSandbox={() => navigateToTab("sandbox")}
            onNavigateToBooking={() => navigateToTab("booking")}
            settings={settings}
          />
        )}

        {activeTab === "portal" && isPageEnabled("portal") && <ClientPortal />}

        {activeTab === "sandbox" && isPageEnabled("sandbox") && <ChronologySandbox />}

        {activeTab === "security" && isPageEnabled("security") && <SecurityDrawer embedMode={true} />}

        {activeTab === "booking" && isPageEnabled("booking") && <BookingPanel />}

        {/* Custom Admin CMS Created Page Rendering */}
        {!["overview", "portal", "sandbox", "security", "booking"].includes(activeTab) && (
          <div className="rounded-2xl border border-emerald-500/10 bg-slate-950/80 p-8 sm:p-12 space-y-6 animate-fade-in font-sans">
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-semibold">CMS Configured Node</span>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-white">
                {pages.find(p => p.id === activeTab)?.title}
              </h1>
            </div>
            <div className="prose prose-invert max-w-none text-slate-300 text-sm font-light leading-relaxed whitespace-pre-wrap font-sans border-t border-slate-900 pt-6">
              {pages.find(p => p.id === activeTab)?.content}
            </div>
          </div>
        )}
      </main>

      {/* Corporate footer */}
      <footer className="border-t border-emerald-500/20 bg-slate-950 px-4 sm:px-6 py-12 text-slate-400">
        <div className="max-w-7xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-4 items-start">
          
          {/* Col 1 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Scale className="h-4.5 w-4.5 text-emerald-400" />
              <span className="font-serif font-bold text-sm tracking-tight text-white uppercase">Litigator Chronology</span>
            </div>
            <p className="text-[11px] leading-relaxed font-light font-sans">
              Elite institutional-grade clinical case validation & automated Master Chronologies. Dedicated to Personal Injury, MedMal, and Mass Tort managing partners.
            </p>
          </div>

          {/* Col 2 */}
          <div className="space-y-3 font-mono text-[11px]">
            <h5 className="text-white font-bold uppercase tracking-wider text-xs font-sans">PORTAL SECTIONS</h5>
            <div className="flex flex-col gap-2">
              {pages.filter(p => p.isEnabled).map((page) => (
                <button 
                  key={page.id} 
                  onClick={() => navigateToTab(page.id)} 
                  className="text-left hover:text-white transition-all flex items-center gap-1"
                >
                  <ChevronRight className="h-3 w-3" /> {page.title}
                </button>
              ))}
            </div>
          </div>

          {/* Col 3 */}
          <div className="space-y-3 font-mono text-[11px]">
            <h5 className="text-white font-bold uppercase tracking-wider text-xs font-sans">PRICING WORKFLOW</h5>
            <div className="space-y-2">
              <div className="text-white font-medium font-sans">Flat ${settings.flatRate} Per-Case Cost</div>
              <p className="text-[10px] text-slate-500 leading-normal font-sans">
                Structured as a litigation disbursement. Cost bills straight to client ledger and recovered at trial or settlement. Operates completely outside firm monthly overhead.
              </p>
            </div>
          </div>

          {/* Col 4 */}
          <div className="space-y-3 font-mono text-[11px]">
            <h5 className="text-white font-bold uppercase tracking-wider text-xs font-sans">IT COMPLIANCE</h5>
            <div className="space-y-2.5">
              <button
                onClick={() => setIsSecurityDrawerOpen(true)}
                className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-semibold underline"
              >
                Launch Official Security statement
              </button>
              <p className="text-[10px] text-slate-500 leading-normal font-sans">
                PBKDF2 isolation, AES-256 at-rest, TLS 1.3 handshakes, and Zero-Retention memory pipelines.
              </p>
            </div>
          </div>
        </div>

        {/* Legal and fine-print */}
        <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono text-slate-500">
          <div>
            © 2026 Litigator.AI. All corporate intellectual assets protected. HIPAA Secure.
          </div>
          <div className="flex gap-4">
            <button onClick={() => setIsSecurityDrawerOpen(true)} className="hover:text-white">HIPAA Addendum</button>
            <span>•</span>
            <button onClick={() => setIsSecurityDrawerOpen(true)} className="hover:text-white">Terms of Processing</button>
            <span>•</span>
            <span className="text-emerald-500/80">● Active Encrypted Pipeline</span>
          </div>
        </div>
      </footer>

      {/* Floating sliding drawer - persistent */}
      <SecurityDrawer
        isOpen={isSecurityDrawerOpen}
        onClose={() => setIsSecurityDrawerOpen(false)}
      />

      {/* Admin Panel Customizer - Dynamic CMS */}
      <AdminPanel
        isOpen={isAdminPanelOpen}
        onClose={() => setIsAdminPanelOpen(false)}
        pages={pages}
        onUpdatePages={setPages}
        settings={settings}
        onUpdateSettings={setSettings}
        onResetDefaults={handleResetDefaults}
        adminBookings={adminBookings}
        onClearBookings={handleClearBookings}
      />
    </div>
  );
}
