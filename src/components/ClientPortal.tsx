import React, { useState, useEffect } from "react";
import { Server, Shield, Play, Key, Check, RefreshCw, Upload, AlertTriangle, FileText, Settings, KeyRound, MonitorCheck } from "lucide-react";

export default function ClientPortal() {
  const [useSimulation, setUseSimulation] = useState<boolean>(true);
  const [isIframeLoaded, setIsIframeLoaded] = useState<boolean>(false);
  const [iframeUrl, setIframeUrl] = useState<string>("http://localhost:8501");
  const [isEngineLaunched, setIsEngineLaunched] = useState<boolean>(false);

  // Simulation State
  const [step, setStep] = useState<"auth" | "upload" | "processing" | "results">("auth");
  const [totpToken, setTotpToken] = useState<string>("");
  const [isTotpValid, setIsTotpValid] = useState<boolean>(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [processingProgress, setProcessingProgress] = useState<number>(0);
  const [specialty, setSpecialty] = useState<string>("emergency");
  const [confidenceThreshold, setConfidenceThreshold] = useState<number>(85);
  const [logMessages, setLogMessages] = useState<string[]>([]);

  // Simulation Progress Timer
  useEffect(() => {
    let interval: any;
    if (step === "processing") {
      setProcessingProgress(0);
      setLogMessages(["[SYSTEM] Initializing AES-256 decrypted streaming volume...", "[SYSTEM] Mounting logical multi-tenant isolation sandbox..."]);
      
      interval = setInterval(() => {
        setProcessingProgress((prev) => {
          const next = prev + 5;
          
          // Append realistic log messages at different progress points
          if (next === 20) {
            setLogMessages((prevLogs) => [...prevLogs, "[OCR] Initiating Deep-Linguistic PDF segmentation...", "[OCR] Read 2,140 document nodes."]);
          } else if (next === 45) {
            setLogMessages((prevLogs) => [...prevLogs, "[MED-ALIGN] Cross-checking standard-of-care clinical markers...", "[MED-ALIGN] Found 3 potential deviation alerts."]);
          } else if (next === 75) {
            setLogMessages((prevLogs) => [...prevLogs, "[PUBMED] Pulling relevant guideline citations for litigation...", "[PUBMED] Match found: Davis et al., spinal epidural guidance."]);
          } else if (next >= 100) {
            clearInterval(interval);
            setStep("results");
            return 100;
          }
          return next;
        });
      }, 150);
    }
    return () => clearInterval(interval);
  }, [step]);

  // Handle Drag Events
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
      setLogMessages((prev) => [...prev, `[FILE] Attached file: ${e.dataTransfer.files[0].name}`]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const verifyTotp = () => {
    if (totpToken.trim().length === 6) {
      setIsTotpValid(true);
      setStep("upload");
    }
  };

  const resetSimulation = () => {
    setStep("auth");
    setTotpToken("");
    setIsTotpValid(false);
    setSelectedFile(null);
    setProcessingProgress(0);
    setLogMessages([]);
  };

  return (
    <div className="space-y-6">
      {/* Workspace Header / Mode Selector */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-amber-500/10 p-2 border border-amber-500/20">
            <Server className="h-5 w-5 text-amber-400" />
          </div>
          <div>
            <div className="text-white font-semibold flex items-center gap-2">
              LITIGATOR CLIENT PORTAL INTERFACE
              <span className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-[9px] text-emerald-400 border border-emerald-500/20">ONLINE</span>
            </div>
            <p className="text-slate-400 text-[10px]">Secure multi-tenant environment running AES-256 and TLS 1.3 encryption.</p>
          </div>
        </div>

        {/* Tab switcher: Live local port vs High-Fidelity Simulator */}
        <div className="inline-flex rounded-lg bg-slate-900 p-1 border border-slate-800">
          <button
            onClick={() => setUseSimulation(false)}
            id="portal-tab-live"
            className={`rounded px-3 py-1 text-[11px] font-medium transition-all ${
              !useSimulation
                ? "bg-amber-500 text-slate-950 font-semibold"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Local Port 8501 (Live Frame)
          </button>
          <button
            onClick={() => setUseSimulation(true)}
            id="portal-tab-sim"
            className={`rounded px-3 py-1 text-[11px] font-medium transition-all ${
              useSimulation
                ? "bg-amber-500 text-slate-950 font-semibold"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Interactive Portal Simulator
          </button>
        </div>
      </div>

      {/* Main Viewport Workspace Container */}
      <div className="relative rounded-xl border border-slate-800 bg-slate-950 overflow-hidden min-h-[550px] flex flex-col">
        
        {/* If live port option is selected */}
        {!useSimulation ? (
          <div className="flex-1 flex flex-col">
            {/* Control Bar */}
            <div className="bg-slate-900 border-b border-slate-800 px-4 py-3 flex flex-wrap justify-between items-center gap-4">
              <div className="flex items-center gap-2 text-xs font-mono">
                <Shield className="h-4 w-4 text-emerald-400" />
                <span className="text-slate-400">Streamlit Gateway Target:</span>
                <input
                  type="text"
                  value={iframeUrl}
                  onChange={(e) => setIframeUrl(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded px-2 py-0.5 text-white w-48 font-mono focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsEngineLaunched(true)}
                  id="launch-streamlit-btn"
                  className="inline-flex items-center gap-1.5 rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-semibold px-4 py-1.5 transition-all shadow-md active:scale-95"
                >
                  <Play className="h-3 w-3 fill-current" />
                  Launch Secure Streamlit Engine Workspace
                </button>
                <button
                  onClick={() => {
                    setIsIframeLoaded(false);
                    const iframe = document.getElementById("streamlit-iframe") as HTMLIFrameElement;
                    if (iframe) iframe.src = iframe.src;
                  }}
                  className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-400 hover:text-white"
                  title="Reload Iframe"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Iframe Viewport Container */}
            {isEngineLaunched ? (
              <div className="flex-1 relative bg-slate-900 min-h-[500px]">
                <iframe
                  id="streamlit-iframe"
                  src={iframeUrl}
                  onLoad={() => setIsIframeLoaded(true)}
                  className="absolute inset-0 w-full h-full border-0"
                  title="Streamlit Legal Portal"
                  sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts"
                />
                
                {/* Visual loading/fallback indicator since port 8501 might not be running */}
                {!isIframeLoaded && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 p-6 text-center space-y-4">
                    <div className="h-12 w-12 rounded-full border-4 border-amber-500/20 border-t-amber-500 animate-spin" />
                    <div className="space-y-1">
                      <p className="text-white font-medium text-sm font-mono">Attempting connection to local system at {iframeUrl}...</p>
                      <p className="text-xs text-slate-400 max-w-md mx-auto">
                        This gateway utilizes an embedded high-fidelity frame to host your locally running Streamlit PDF parsing container. Ensure your local Python Streamlit script is executed on port 8501.
                      </p>
                    </div>

                    <div className="pt-4 flex gap-4">
                      <button
                        onClick={() => setUseSimulation(true)}
                        className="rounded bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 px-4 py-2 text-xs font-semibold transition-all font-mono"
                      >
                        ⚡ Engage Simulated Mode Instead
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
                <MonitorCheck className="h-12 w-12 text-slate-600" />
                <div className="space-y-1">
                  <h4 className="text-white font-serif text-lg font-semibold">Ready to Bind Streamlit Processors</h4>
                  <p className="text-xs text-slate-400 max-w-lg mx-auto leading-relaxed">
                    Instantiate your containerized Streamlit workspace inside our premium compliance portal framework. This maps local PDF extractions to our centralized IT compliance layer.
                  </p>
                </div>
                <button
                  onClick={() => setIsEngineLaunched(true)}
                  className="rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 hover:bg-amber-400 px-6 py-3 text-xs font-semibold shadow-md active:scale-95 flex items-center gap-1.5"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Launch Secure Streamlit Engine Workspace
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Streamlit Dashboard Simulation Mode */
          <div className="flex-1 flex bg-[#0e1117] text-[#fafafa] font-sans">
            {/* Streamlit Sidebar Mockup */}
            <aside className="w-64 bg-[#1a1d24] border-r border-[#262730] p-4 flex flex-col justify-between select-none">
              <div className="space-y-6">
                {/* Brand inside sidebar */}
                <div className="space-y-1.5 border-b border-[#262730] pb-4">
                  <div className="flex items-center gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-[#ff4b4b]" />
                    <span className="font-mono text-xs tracking-wider text-slate-400 font-semibold uppercase">st.sidebar</span>
                  </div>
                  <h5 className="font-semibold text-sm text-[#fafafa]">LITIGATOR.AI ENGINE</h5>
                </div>

                {/* Streamlit Inputs */}
                {step !== "auth" && (
                  <div className="space-y-4">
                    {/* Specialty Picker */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-semibold text-slate-400 uppercase font-mono tracking-wider">st.selectbox (Specialty)</label>
                      <select
                        value={specialty}
                        onChange={(e) => setSpecialty(e.target.value)}
                        className="w-full bg-[#0e1117] border border-[#262730] rounded p-2 text-xs text-white focus:outline-none focus:border-[#ff4b4b]"
                      >
                        <option value="emergency">Emergency Medicine (ED)</option>
                        <option value="surgical">Surgical / Anesthesia</option>
                        <option value="obstetrical">Obstetrical Liability</option>
                        <option value="cardio">Cardiovascular / Hemorrhage</option>
                      </select>
                    </div>

                    {/* Slider confidence */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                        <span className="font-semibold uppercase">st.slider (Confidence)</span>
                        <span className="text-[#ff4b4b] font-semibold">{confidenceThreshold}%</span>
                      </div>
                      <input
                        type="range"
                        min="50"
                        max="99"
                        value={confidenceThreshold}
                        onChange={(e) => setConfidenceThreshold(parseInt(e.target.value))}
                        className="w-full accent-[#ff4b4b] bg-slate-800 h-1 rounded appearance-none cursor-pointer"
                      />
                    </div>

                    {/* System Parameters Info */}
                    <div className="rounded bg-[#0e1117]/60 p-2.5 border border-[#262730] text-[10px] space-y-1 text-slate-400">
                      <div className="font-semibold text-white">Configured Parameters:</div>
                      <div>• AES-256 Sandbox Mode</div>
                      <div>• Zero Model Retain Policy</div>
                      <div>• PBKDF2 Multi-Tenant Lock</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar footer */}
              <div className="border-t border-[#262730] pt-4 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                <span>V2.4.1-STREAMLIT</span>
                <span>Port 8501 Simulator</span>
              </div>
            </aside>

            {/* Streamlit Main Canvas Mockup */}
            <main className="flex-1 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
              {/* Streamlit top red accent bar */}
              <div className="absolute top-0 right-0 left-64 h-[3px] bg-[#ff4b4b]" />

              <div className="space-y-6">
                {/* Header */}
                <div className="flex justify-between items-start border-b border-[#262730] pb-4">
                  <div className="space-y-1">
                    <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                      <FileText className="h-5 w-5 text-[#ff4b4b]" />
                      Clinical Chronology Extractor
                    </h1>
                    <p className="text-xs text-slate-400">
                      Multi-tenant logical instance linked securely via Streamlit 2FA protocol.
                    </p>
                  </div>
                  <div className="rounded bg-[#ff4b4b]/10 text-[#ff4b4b] px-2 py-0.5 text-[10px] font-mono border border-[#ff4b4b]/20">
                    SECURE INSTANCE
                  </div>
                </div>

                {/* STEP 1: Multi-Tenant authentication / TOTP Unlock */}
                {step === "auth" && (
                  <div className="max-w-md mx-auto rounded-lg bg-[#1a1d24] border border-[#262730] p-6 space-y-4">
                    <div className="text-center space-y-2">
                      <div className="h-10 w-10 mx-auto rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                        <KeyRound className="h-5 w-5 text-amber-400" />
                      </div>
                      <h4 className="text-sm font-semibold text-white">TOTP Authentication Required</h4>
                      <p className="text-xs text-slate-400">
                        Enter the 6-digit verification code from your authenticated corporate device (Google Authenticator/Duo) to decrypt your local directory access.
                      </p>
                    </div>

                    <div className="space-y-3 pt-2">
                      <div className="flex justify-center">
                        <input
                          type="text"
                          maxLength={6}
                          placeholder="000000"
                          value={totpToken}
                          onChange={(e) => setTotpToken(e.target.value.replace(/\D/g, ""))}
                          className="w-40 tracking-[0.5em] text-center font-mono font-bold text-lg bg-[#0e1117] border border-[#262730] rounded p-2.5 text-amber-400 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <button
                        onClick={verifyTotp}
                        id="totp-verify-btn"
                        disabled={totpToken.length !== 6}
                        className="w-full rounded bg-[#ff4b4b] hover:bg-[#ff4b4b]/90 disabled:opacity-50 text-white font-semibold text-xs py-2 transition-all"
                      >
                        Decrypt Sandbox Access
                      </button>
                    </div>

                    <div className="text-[10px] text-center text-slate-500 font-mono">
                      🔒 Logical Multi-Tenant Isolation: Salted PBKDF2 hash verify.
                    </div>
                  </div>
                )}

                {/* STEP 2: Drag & Drop PDF Uploader */}
                {step === "upload" && (
                  <div className="space-y-4 max-w-xl mx-auto">
                    <div className="space-y-2">
                      <h4 className="text-xs font-semibold text-slate-400 uppercase font-mono tracking-wider">st.file_uploader</h4>
                      
                      <div
                        onDragEnter={handleDrag}
                        onDragOver={handleDrag}
                        onDragLeave={handleDrag}
                        onDrop={handleDrop}
                        className={`h-40 rounded-lg border-2 border-dashed flex flex-col items-center justify-center p-6 text-center transition-all ${
                          dragActive
                            ? "border-[#ff4b4b] bg-[#ff4b4b]/5"
                            : "border-[#262730] hover:border-slate-700 bg-[#1a1d24]/50"
                        }`}
                      >
                        <input
                          type="file"
                          id="streamlit-file"
                          onChange={handleFileChange}
                          accept=".pdf"
                          className="hidden"
                        />
                        <Upload className="h-8 w-8 text-slate-400 mb-2 animate-bounce" />
                        <p className="text-xs text-white font-medium mb-1">
                          {selectedFile ? `Selected: ${selectedFile.name}` : "Drag and drop client medical chart PDF here"}
                        </p>
                        <p className="text-[10px] text-slate-500 mb-3">Limit 200MB per file • PDF / TIFF scans only</p>
                        
                        <label
                          htmlFor="streamlit-file"
                          className="rounded bg-[#0e1117] border border-[#262730] hover:bg-[#1a1d24] cursor-pointer text-xs font-semibold px-4 py-1.5 text-slate-300"
                        >
                          Browse Local Directory
                        </label>
                      </div>
                    </div>

                    {/* Run processing trigger */}
                    <button
                      onClick={() => setStep("processing")}
                      id="sim-run-process-btn"
                      disabled={!selectedFile}
                      className="w-full rounded bg-[#ff4b4b] hover:bg-[#ff4b4b]/90 disabled:opacity-50 text-white font-semibold text-xs py-3 transition-all"
                    >
                      🚀 Initiate AI Standard of Care Diagnostic Process
                    </button>
                  </div>
                )}

                {/* STEP 3: Progress Bar & Streaming Logging console */}
                {step === "processing" && (
                  <div className="max-w-lg mx-auto space-y-6 pt-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-mono text-slate-400">
                        <span>st.progress() in progress...</span>
                        <span className="text-[#ff4b4b] font-bold">{processingProgress}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#ff4b4b] transition-all duration-150"
                          style={{ width: `${processingProgress}%` }}
                        />
                      </div>
                    </div>

                    {/* Interactive Log Console */}
                    <div className="rounded bg-[#0c0e12] border border-[#262730] p-4 font-mono text-[10px] space-y-1 text-slate-400 h-40 overflow-y-auto">
                      <div className="text-slate-500 italic pb-1">-- Clinical Engine Secure Pipeline Log Output --</div>
                      {logMessages.map((log, idx) => (
                        <div key={idx} className="leading-relaxed">
                          {log}
                        </div>
                      ))}
                      <div className="animate-pulse text-[#ff4b4b]">█ Pipeline actively scanning...</div>
                    </div>
                  </div>
                )}

                {/* STEP 4: Mocked Extraction Outputs */}
                {step === "results" && (
                  <div className="space-y-4 animate-fade-in">
                    <div className="flex justify-between items-center bg-[#ff4b4b]/10 text-[#ff4b4b] p-3 rounded-lg border border-[#ff4b4b]/20 font-mono text-xs">
                      <div className="flex items-center gap-1.5 font-bold">
                        <Check className="h-4 w-4" /> SUCCESSFUL EXTRACTION COMPLETED
                      </div>
                      <button onClick={resetSimulation} className="underline hover:text-white font-semibold">Clear and Upload New Chart</button>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-lg bg-[#1a1d24] border border-[#262730] p-4 space-y-2 text-xs">
                        <h4 className="font-semibold text-white uppercase font-mono text-[11px] text-[#ff4b4b]">st.metric (Identified Key Lapses)</h4>
                        <div className="text-2xl font-bold">4 Major Standard-of-Care Deviations</div>
                        <p className="text-slate-400 text-[10px]">Cross-checked with 18 relevant clinical studies.</p>
                      </div>

                      <div className="rounded-lg bg-[#1a1d24] border border-[#262730] p-4 space-y-2 text-xs">
                        <h4 className="font-semibold text-white uppercase font-mono text-[11px] text-[#ff4b4b]">st.metric (Processed Nodes)</h4>
                        <div className="text-2xl font-bold">2,140 Individual Event Records Indexed</div>
                        <p className="text-slate-400 text-[10px]">Successfully compiled into complete Trial-Ready excel binder format.</p>
                      </div>
                    </div>

                    <div className="rounded-lg bg-[#1a1d24] border border-[#262730] p-4 text-xs space-y-2 text-slate-300">
                      <h4 className="font-bold text-white text-[11px] font-mono">Streamlit Output Preview Summary:</h4>
                      <p className="italic text-[11px] leading-relaxed text-slate-400">
                        "The deep scan successfully detected clinical standard deviation at medical center. Emergency physician Dr. Vance discharged spinal tenderness complaint without scheduling a back spine MRI assay. This directly delayed surgery by 18+ hours, creating irreversible spinal cord damage."
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Mock footer */}
              <div className="pt-6 border-t border-[#262730] flex justify-between items-center text-[10px] text-slate-500 font-mono">
                <span>Streamlit Web Framework Simulation</span>
                <span>HIPAA Data Guard Enforced</span>
              </div>
            </main>
          </div>
        )}
      </div>
    </div>
  );
}
