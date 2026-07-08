import React, { useState } from "react";
import { AdminSettings, DynamicPage, BookingDetails } from "../types";
import { 
  Settings, Palette, FileText, Plus, Trash2, Eye, EyeOff, Save, 
  RotateCcw, Lock, Key, Check, AlertCircle, X, Users, BookOpen, 
  Sparkles, FileCode, Heading, HelpCircle, DollarSign, CheckCircle2
} from "lucide-react";

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  pages: DynamicPage[];
  onUpdatePages: (pages: DynamicPage[]) => void;
  settings: AdminSettings;
  onUpdateSettings: (settings: AdminSettings) => void;
  onResetDefaults: () => void;
  adminBookings: BookingDetails[];
  onClearBookings: () => void;
}

export default function AdminPanel({
  isOpen,
  onClose,
  pages,
  onUpdatePages,
  settings,
  onUpdateSettings,
  onResetDefaults,
  adminBookings,
  onClearBookings,
}: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loginError, setLoginError] = useState<string | null>(null);

  // Form states
  const [activeAdminTab, setActiveAdminTab] = useState<"theme" | "pages" | "text" | "bookings">("theme");
  const [tempSettings, setTempSettings] = useState<AdminSettings>({ ...settings });
  const [tempPages, setTempPages] = useState<DynamicPage[]>([...pages]);

  // State for new custom page form
  const [newPageTitle, setNewPageTitle] = useState<string>("");
  const [newPageNavTitle, setNewPageNavTitle] = useState<string>("");
  const [newPageContent, setNewPageContent] = useState<string>("");
  const [pageError, setPageError] = useState<string | null>(null);

  // Sync temp settings on open
  React.useEffect(() => {
    if (isOpen) {
      setTempSettings({ ...settings });
      setTempPages([...pages]);
    }
  }, [isOpen, settings, pages]);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim().toLowerCase() === "admin" && password === "admin123") {
      setIsAuthenticated(true);
      setLoginError(null);
    } else {
      setLoginError("Invalid administrator credentials. Hint: admin / admin123");
    }
  };

  const handleAutoFillAndLogin = () => {
    setUsername("admin");
    setPassword("admin123");
    setIsAuthenticated(true);
    setLoginError(null);
  };

  const handleSaveAll = () => {
    onUpdateSettings(tempSettings);
    onUpdatePages(tempPages);
    onClose();
  };

  const handleAddPage = (e: React.FormEvent) => {
    e.preventDefault();
    setPageError(null);

    if (!newPageTitle.trim() || !newPageNavTitle.trim()) {
      setPageError("Page Title and Navigation Label are required.");
      return;
    }

    const newId = `custom_${newPageTitle.toLowerCase().replace(/[^a-z0-9]/g, "_")}`;
    if (tempPages.some(p => p.id === newId)) {
      setPageError("A page with this title or structure already exists.");
      return;
    }

    const newPage: DynamicPage = {
      id: newId,
      title: newPageTitle,
      navTitle: newPageNavTitle,
      isSystem: false,
      isEnabled: true,
      content: newPageContent || `Welcome to ${newPageTitle}. This is a custom administrative page.`
    };

    setTempPages([...tempPages, newPage]);
    setNewPageTitle("");
    setNewPageNavTitle("");
    setNewPageContent("");
  };

  const handleDeletePage = (id: string) => {
    // For custom pages, completely delete
    // For system pages, toggle isEnabled to false (delete simulation)
    const page = tempPages.find(p => p.id === id);
    if (!page) return;

    if (page.isSystem) {
      setTempPages(tempPages.map(p => p.id === id ? { ...p, isEnabled: false } : p));
    } else {
      setTempPages(tempPages.filter(p => p.id !== id));
    }
  };

  const handleRestorePage = (id: string) => {
    setTempPages(tempPages.map(p => p.id === id ? { ...p, isEnabled: true } : p));
  };

  const handleUpdatePageContent = (id: string, newContent: string) => {
    setTempPages(tempPages.map(p => p.id === id ? { ...p, content: newContent } : p));
  };

  const handleUpdatePageTitle = (id: string, newTitle: string) => {
    setTempPages(tempPages.map(p => p.id === id ? { ...p, title: newTitle, navTitle: newTitle } : p));
  };

  const PRESET_BG_COLORS = [
    { name: "Slate Dark (Original)", hex: "#0F172A", text: "#e2e8f0" },
    { name: "Midnight Black", hex: "#020617", text: "#f1f5f9" },
    { name: "Rich Charcoal", hex: "#111827", text: "#f3f4f6" },
    { name: "Zinc Dark", hex: "#09090b", text: "#f4f4f5" },
    { name: "Clinical Light Slate", hex: "#F8FAFC", text: "#0F172A" },
    { name: "Stark White", hex: "#FFFFFF", text: "#1E293B" }
  ];

  const PRIMARY_COLOR_PRESETS = [
    { id: "emerald", name: "Emerald (Default)", color: "bg-emerald-500" },
    { id: "blue", name: "Classic Blue", color: "bg-blue-500" },
    { id: "indigo", name: "Royal Indigo", color: "bg-indigo-500" },
    { id: "violet", name: "Deep Violet", color: "bg-violet-500" },
    { id: "amber", name: "Gold Amber", color: "bg-amber-500" },
    { id: "rose", name: "Rose Crimson", color: "bg-rose-500" },
    { id: "cyan", name: "Electric Cyan", color: "bg-cyan-500" }
  ];

  const SANS_FONTS = ["Outfit", "Inter", "Space Grotesk"];
  const SERIF_FONTS = ["Playfair Display", "Lora", "Merriweather"];
  const MONO_FONTS = ["JetBrains Mono", "Fira Code"];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-5xl h-[85vh] flex flex-col rounded-2xl border border-emerald-500/20 bg-slate-950 shadow-2xl overflow-hidden font-sans">
        
        {/* Header bar */}
        <div className="flex items-center justify-between border-b border-slate-900 bg-slate-950 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-700 p-[1px] flex items-center justify-center">
              <div className="h-full w-full rounded-[7px] bg-slate-950 flex items-center justify-center">
                <Settings className="h-4.5 w-4.5 text-emerald-400 animate-spin" style={{ animationDuration: '8s' }} />
              </div>
            </div>
            <div>
              <h1 className="font-serif font-bold text-base sm:text-lg text-white flex items-center gap-2">
                Litigator.AI <span className="text-emerald-400 font-sans font-semibold text-xs tracking-wider uppercase bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">Control Center</span>
              </h1>
              <p className="text-[10px] text-slate-400 font-mono">Live Configuration Console & CMS Node</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:text-white hover:bg-slate-900 transition-all"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!isAuthenticated ? (
          /* Login View */
          <div className="flex-1 flex flex-col items-center justify-center p-6 bg-slate-950/40 relative">
            <div className="absolute inset-0 bg-radial-gradient from-emerald-500/5 via-transparent to-transparent pointer-events-none" />
            
            <form onSubmit={handleLogin} className="w-full max-w-md p-8 rounded-xl border border-emerald-500/20 bg-slate-950/90 shadow-xl space-y-5 relative">
              <div className="text-center space-y-2">
                <Lock className="mx-auto h-8 w-8 text-emerald-400 animate-pulse" />
                <h2 className="font-serif text-xl font-semibold text-white">Administrator Verification</h2>
                <p className="text-xs text-slate-400">Please authenticate to gain live modification permissions</p>
              </div>

              {loginError && (
                <div className="flex items-center gap-2 rounded bg-rose-500/10 p-3 border border-rose-500/20 text-xs text-rose-400">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">Username</label>
                  <input
                    type="text"
                    required
                    placeholder="admin"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-400"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">Password</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-400"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleAutoFillAndLogin}
                  className="flex-1 rounded border border-emerald-500/30 hover:bg-emerald-500/10 text-emerald-400 text-xs font-semibold py-2.5 transition-all text-center"
                >
                  Bypass with Demo Account
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold py-2.5 transition-all shadow-lg shadow-emerald-500/10 flex items-center justify-center gap-1.5"
                >
                  <Check className="h-4 w-4" />
                  Verify Access
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Logged In Admin View */
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden bg-slate-950/20">
            
            {/* Left sidebar nav tabs */}
            <div className="w-full md:w-56 border-r border-slate-900 bg-slate-950/80 p-3 space-y-1 flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible">
              <button
                onClick={() => setActiveAdminTab("theme")}
                className={`w-full text-left rounded-lg px-3.5 py-2.5 text-xs font-semibold flex items-center gap-2.5 transition-all flex-shrink-0 ${
                  activeAdminTab === "theme"
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    : "text-slate-400 hover:text-white hover:bg-slate-900"
                }`}
              >
                <Palette className="h-4 w-4" />
                <span>Modify Fonts & Colors</span>
              </button>
              <button
                onClick={() => setActiveAdminTab("pages")}
                className={`w-full text-left rounded-lg px-3.5 py-2.5 text-xs font-semibold flex items-center gap-2.5 transition-all flex-shrink-0 ${
                  activeAdminTab === "pages"
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    : "text-slate-400 hover:text-white hover:bg-slate-900"
                }`}
              >
                <BookOpen className="h-4 w-4" />
                <span>Add / Delete Pages</span>
              </button>
              <button
                onClick={() => setActiveAdminTab("text")}
                className={`w-full text-left rounded-lg px-3.5 py-2.5 text-xs font-semibold flex items-center gap-2.5 transition-all flex-shrink-0 ${
                  activeAdminTab === "text"
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    : "text-slate-400 hover:text-white hover:bg-slate-900"
                }`}
              >
                <FileText className="h-4 w-4" />
                <span>Text Copy Editor</span>
              </button>
              <button
                onClick={() => setActiveAdminTab("bookings")}
                className={`w-full text-left rounded-lg px-3.5 py-2.5 text-xs font-semibold flex items-center gap-2.5 transition-all flex-shrink-0 ${
                  activeAdminTab === "bookings"
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    : "text-slate-400 hover:text-white hover:bg-slate-900"
                }`}
              >
                <Users className="h-4 w-4" />
                <span>Client Bookings Log</span>
                {adminBookings.length > 0 && (
                  <span className="ml-auto bg-emerald-500 text-slate-950 font-mono font-bold text-[9px] px-1.5 py-0.2 rounded-full">
                    {adminBookings.length}
                  </span>
                )}
              </button>

              <div className="hidden md:block pt-8 border-t border-slate-900 mt-auto px-2">
                <button
                  onClick={() => {
                    if (window.confirm("Are you sure you want to revert all configurations back to the factory defaults? This will erase custom styles and page adjustments.")) {
                      onResetDefaults();
                      onClose();
                    }
                  }}
                  className="w-full text-left text-slate-500 hover:text-slate-300 font-mono text-[10px] flex items-center gap-1.5 transition-all py-1"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Factory Reset Settings</span>
                </button>
              </div>
            </div>

            {/* Main content pane */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">

              {/* 1. Theme Configuration Tab */}
              {activeAdminTab === "theme" && (
                <div className="space-y-6">
                  <div className="space-y-1.5 border-b border-slate-900 pb-3">
                    <h3 className="font-serif text-lg font-semibold text-white">Visual Design Customizer</h3>
                    <p className="text-xs text-slate-400">Modify fonts, colors, and layout presets. Changes are applied instantly globally.</p>
                  </div>

                  {/* Primary Color Customizer */}
                  <div className="space-y-3">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold block">Primary Theme Color Palette</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {PRIMARY_COLOR_PRESETS.map((preset) => (
                        <button
                          key={preset.id}
                          onClick={() => setTempSettings({ ...tempSettings, primaryColor: preset.id })}
                          className={`flex items-center gap-2.5 p-2.5 rounded-lg border text-xs text-left font-medium transition-all ${
                            tempSettings.primaryColor === preset.id
                              ? "bg-emerald-500/10 border-emerald-500/80 text-white shadow-md shadow-emerald-500/5"
                              : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
                          }`}
                        >
                          <span className={`h-4 w-4 rounded-full ${preset.color} border border-slate-950/40`} />
                          <span>{preset.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Background Presets */}
                  <div className="space-y-3">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold block">Background & Text Tone Preset</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {PRESET_BG_COLORS.map((preset) => (
                        <button
                          key={preset.name}
                          onClick={() => setTempSettings({ 
                            ...tempSettings, 
                            backgroundColor: preset.hex,
                            textColor: preset.text
                          })}
                          className={`p-3.5 rounded-lg border text-xs text-left font-medium transition-all ${
                            tempSettings.backgroundColor === preset.hex
                              ? "bg-emerald-500/10 border-emerald-500/80 text-white"
                              : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <span>{preset.name}</span>
                            <div className="flex gap-1">
                              <span className="h-4 w-4 rounded border border-slate-800" style={{ backgroundColor: preset.hex }} />
                              <span className="h-4 w-4 rounded border border-slate-800" style={{ backgroundColor: preset.text }} />
                            </div>
                          </div>
                          <p className="text-[10px] text-slate-400 font-mono mt-1">BG: {preset.hex} | Text: {preset.text}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Font Customizer */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div className="space-y-2">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold block flex items-center gap-1.5">
                        <Heading className="h-3.5 w-3.5 text-emerald-400" /> Sans Font (General UI)
                      </label>
                      <select
                        value={tempSettings.sansFont}
                        onChange={(e) => setTempSettings({ ...tempSettings, sansFont: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-800 rounded p-2.5 text-xs text-white focus:outline-none focus:border-emerald-400 font-medium"
                      >
                        {SANS_FONTS.map(f => (
                          <option key={f} value={f}>{f}</option>
                        ))}
                      </select>
                      <p className="text-[10px] text-slate-500 font-sans italic">Applied to buttons, forms, lists.</p>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold block flex items-center gap-1.5">
                        <Heading className="h-3.5 w-3.5 text-emerald-400 font-serif" /> Serif Font (Headings)
                      </label>
                      <select
                        value={tempSettings.serifFont}
                        onChange={(e) => setTempSettings({ ...tempSettings, serifFont: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-800 rounded p-2.5 text-xs text-white focus:outline-none focus:border-emerald-400 font-medium"
                      >
                        {SERIF_FONTS.map(f => (
                          <option key={f} value={f}>{f}</option>
                        ))}
                      </select>
                      <p className="text-[10px] text-slate-500 font-sans italic">Applied to titles, section headers.</p>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold block flex items-center gap-1.5">
                        <FileCode className="h-3.5 w-3.5 text-emerald-400" /> Monospace Font (Logs & Data)
                      </label>
                      <select
                        value={tempSettings.monoFont}
                        onChange={(e) => setTempSettings({ ...tempSettings, monoFont: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-800 rounded p-2.5 text-xs text-white focus:outline-none focus:border-emerald-400 font-medium"
                      >
                        {MONO_FONTS.map(f => (
                          <option key={f} value={f}>{f}</option>
                        ))}
                      </select>
                      <p className="text-[10px] text-slate-500 font-sans italic">Applied to badges, logs, metrics.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* 2. Page Manager Tab */}
              {activeAdminTab === "pages" && (
                <div className="space-y-6">
                  <div className="space-y-1.5 border-b border-slate-900 pb-3">
                    <h3 className="font-serif text-lg font-semibold text-white">Dynamic Page Manager</h3>
                    <p className="text-xs text-slate-400">Add custom navigation nodes, modify core page states, or hide system routes.</p>
                  </div>

                  {/* Active navigation directory list */}
                  <div className="space-y-3">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold block">App Navigation Nodes Directory</label>
                    <div className="space-y-2.5">
                      {tempPages.map((page) => (
                        <div 
                          key={page.id} 
                          className={`p-4 rounded-xl border flex flex-col gap-3 transition-all ${
                            page.isEnabled 
                              ? "bg-slate-900/60 border-slate-800" 
                              : "bg-slate-950 border-slate-950 opacity-40"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className={`h-2 w-2 rounded-full ${page.isEnabled ? "bg-emerald-500" : "bg-slate-700"}`} />
                              <div>
                                <span className="text-xs font-semibold text-white mr-2">{page.title}</span>
                                <span className="font-mono text-[9px] uppercase px-1.5 py-0.2 rounded bg-slate-950 border border-slate-800/80 text-slate-400">
                                  {page.isSystem ? "System Core Route" : "Custom Add-On Node"}
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              {page.isEnabled ? (
                                <button
                                  type="button"
                                  onClick={() => handleDeletePage(page.id)}
                                  className="rounded p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all text-xs flex items-center gap-1 font-mono uppercase"
                                  title={page.isSystem ? "Disable (Hide from navigation)" : "Delete page"}
                                >
                                  {page.isSystem ? <EyeOff className="h-3.5 w-3.5" /> : <Trash2 className="h-3.5 w-3.5" />}
                                  <span>{page.isSystem ? "Hide Node" : "Delete"}</span>
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => handleRestorePage(page.id)}
                                  className="rounded p-1.5 text-slate-500 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all text-xs flex items-center gap-1 font-mono uppercase"
                                >
                                  <Eye className="h-3.5 w-3.5" />
                                  <span>Restore Node</span>
                                </button>
                              )}
                            </div>
                          </div>

                          {/* Editable Page Title for custom, or contents */}
                          {!page.isSystem && page.isEnabled && (
                            <div className="space-y-2.5 border-t border-slate-950/60 pt-3">
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                  <label className="text-[9px] font-mono text-slate-400 uppercase">Page Display Title</label>
                                  <input
                                    type="text"
                                    value={page.title}
                                    onChange={(e) => handleUpdatePageTitle(page.id, e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-900 rounded px-2.5 py-1 text-xs text-white focus:outline-none focus:border-emerald-400"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="text-[9px] font-mono text-slate-400 uppercase">Route Key ID (Static)</label>
                                  <input
                                    type="text"
                                    disabled
                                    value={page.id}
                                    className="w-full bg-slate-950/40 border border-slate-900 rounded px-2.5 py-1 text-xs text-slate-500 font-mono"
                                  />
                                </div>
                              </div>
                              <div className="space-y-1">
                                <label className="text-[9px] font-mono text-slate-400 uppercase">Page Content (Markdown / Text)</label>
                                <textarea
                                  rows={4}
                                  value={page.content}
                                  onChange={(e) => handleUpdatePageContent(page.id, e.target.value)}
                                  className="w-full bg-slate-950 border border-slate-900 rounded p-2 text-xs text-white font-mono focus:outline-none focus:border-emerald-400"
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Add New Page Node Form */}
                  <form onSubmit={handleAddPage} className="p-4 rounded-xl border border-dashed border-slate-800 bg-slate-950/40 space-y-4">
                    <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono font-semibold">
                      <Plus className="h-4 w-4" />
                      <span>PROVISION NEW DYNAMIC NAVIGATION NODE</span>
                    </div>

                    {pageError && (
                      <div className="flex items-center gap-2 rounded bg-rose-500/10 p-2.5 border border-rose-500/20 text-xs text-rose-400">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{pageError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono uppercase text-slate-400 block">Page Title (Display Headings)</label>
                        <input
                          type="text"
                          placeholder="e.g. Expert Credentials"
                          value={newPageTitle}
                          onChange={(e) => {
                            setNewPageTitle(e.target.value);
                            if (!newPageNavTitle) setNewPageNavTitle(e.target.value);
                          }}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-400"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono uppercase text-slate-400 block">Header Navigation Label</label>
                        <input
                          type="text"
                          placeholder="e.g. Credentials"
                          value={newPageNavTitle}
                          onChange={(e) => setNewPageNavTitle(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-400"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase text-slate-400 block">Page Body Content (Markdown/HTML/Text)</label>
                      <textarea
                        rows={3}
                        placeholder="Welcome to our Expert Credentials panel. We hold partnerships with..."
                        value={newPageContent}
                        onChange={(e) => setNewPageContent(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded p-2.5 text-xs text-white font-mono focus:outline-none focus:border-emerald-400"
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="rounded bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:border-slate-700 text-white text-xs font-semibold px-4 py-2 transition-all flex items-center gap-1"
                      >
                        <Plus className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Add Page Node</span>
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* 3. Text Copy Editor Tab */}
              {activeAdminTab === "text" && (
                <div className="space-y-6">
                  <div className="space-y-1.5 border-b border-slate-900 pb-3">
                    <h3 className="font-serif text-lg font-semibold text-white">Dynamic Copy Content Editor</h3>
                    <p className="text-xs text-slate-400">Modify global pricing parameters, promotional banners, and hero content text.</p>
                  </div>

                  {/* Pricing parameter block */}
                  <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 grid grid-cols-1 sm:grid-cols-3 gap-5 items-center">
                    <div className="space-y-1 sm:col-span-2">
                      <div className="flex items-center gap-1.5 text-xs text-white font-semibold">
                        <DollarSign className="h-4 w-4 text-emerald-400" />
                        <span>Litigator Flat Rate Per-Case Cost</span>
                      </div>
                      <p className="text-[11px] text-slate-400 font-light leading-relaxed">
                        Adjust the baseline litigation cost. Billed direct to client ledger and recovered at settle.
                      </p>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block">Flat rate value ($ USD)</label>
                      <div className="relative">
                        <span className="absolute left-3 top-2 text-slate-500 text-xs font-semibold">$</span>
                        <input
                          type="text"
                          value={tempSettings.flatRate}
                          onChange={(e) => setTempSettings({ ...tempSettings, flatRate: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded pl-7 pr-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-emerald-400 font-bold"
                        />
                      </div>
                      <p className="text-[9px] text-slate-500 font-mono">Current: ${tempSettings.flatRate}</p>
                    </div>
                  </div>

                  {/* Hero Headings block */}
                  <div className="space-y-4">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold block">Front-Page Landing Hero Copy</label>
                    
                    <div className="space-y-1.5">
                      <label className="text-xs text-slate-300">Hero Main Title (HTML/Break Tags Enabled)</label>
                      <textarea
                        rows={2}
                        value={tempSettings.heroTitle}
                        onChange={(e) => setTempSettings({ ...tempSettings, heroTitle: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-800 rounded p-2.5 text-xs text-white focus:outline-none focus:border-emerald-400 leading-relaxed font-sans"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs text-slate-300">Hero Subtitle Paragraph</label>
                      <textarea
                        rows={4}
                        value={tempSettings.heroSub}
                        onChange={(e) => setTempSettings({ ...tempSettings, heroSub: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-800 rounded p-2.5 text-xs text-white focus:outline-none focus:border-emerald-400 leading-relaxed font-light"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* 4. Bookings Log Viewer */}
              {activeAdminTab === "bookings" && (
                <div className="space-y-6">
                  <div className="space-y-1.5 border-b border-slate-900 pb-3 flex items-center justify-between">
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-white">White-Glove Trial Bookings</h3>
                      <p className="text-xs text-slate-400">Audit in-memory litigation case requests from practitioners.</p>
                    </div>
                    {adminBookings.length > 0 && (
                      <button
                        onClick={() => {
                          if (window.confirm("Are you sure you want to clear all in-memory practitioner booking requests from this session?")) {
                            onClearBookings();
                          }
                        }}
                        className="rounded border border-rose-500/20 bg-rose-500/5 hover:bg-rose-500/10 px-2.5 py-1 text-[10px] text-rose-400 font-mono uppercase font-semibold transition-all"
                      >
                        Clear Trial Logs
                      </button>
                    )}
                  </div>

                  {adminBookings.length === 0 ? (
                    <div className="rounded-xl border border-slate-900 bg-slate-950 p-12 text-center space-y-3">
                      <Users className="mx-auto h-8 w-8 text-slate-600" />
                      <p className="text-xs text-slate-400">No trial bookings logged in this active server container yet.</p>
                      <p className="text-[10px] text-slate-500">Go to the 'White-Glove Trial' tab to simulate submitting a case file request!</p>
                    </div>
                  ) : (
                    <div className="rounded-lg border border-slate-900 bg-slate-950 overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs font-mono">
                          <thead className="bg-slate-900 text-slate-400 text-[10px] uppercase tracking-wider">
                            <tr>
                              <th className="p-3">Ticket ID</th>
                              <th className="p-3">Practitioner Name</th>
                              <th className="p-3">Firm Name</th>
                              <th className="p-3">Email Address</th>
                              <th className="p-3">Case Volume</th>
                              <th className="p-3 text-right">Registered</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-900 text-slate-200">
                            {adminBookings.map((bk) => (
                              <tr key={bk.id} className="hover:bg-slate-900/30">
                                <td className="p-3 text-emerald-400 font-bold">{bk.id}</td>
                                <td className="p-3 font-sans font-medium">{bk.practitionerName}</td>
                                <td className="p-3 font-sans">{bk.firmName}</td>
                                <td className="p-3">{bk.email}</td>
                                <td className="p-3">{bk.volume} / mo</td>
                                <td className="p-3 text-right text-slate-500 text-[10px]">
                                  {new Date(bk.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div className="bg-slate-900/60 border-t border-slate-900 p-3 font-sans text-[10px] text-slate-400 flex justify-between items-center">
                        <span>Logged Session Events: {adminBookings.length}</span>
                        <span className="text-emerald-400 font-mono">● Real-time container sync active</span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Footer controls */}
        {isAuthenticated && (
          <div className="border-t border-slate-900 bg-slate-950 px-6 py-4 flex items-center justify-between gap-4">
            <div className="text-[10px] font-mono text-slate-500 flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              <span>Admin Context Active (Local Memory Buffer)</span>
            </div>
            <div className="flex gap-2.5">
              <button
                onClick={onClose}
                className="rounded border border-slate-800 bg-slate-950 hover:bg-slate-900 text-xs font-semibold px-4.5 py-2 transition-all text-slate-300"
              >
                Cancel Changes
              </button>
              <button
                onClick={handleSaveAll}
                className="rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold px-5 py-2 transition-all shadow-md flex items-center gap-1.5"
              >
                <Save className="h-4 w-4" />
                <span>Save config & Close</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
