import React, { useState } from "react";
import { CaseValidationResponse, ChronologyItem, DeviationAlert } from "../types";
import { FileText, Sparkles, AlertCircle, Clock, ShieldAlert, BadgeCheck, FileSpreadsheet, Download, RefreshCw, Layers, HelpCircle, Search, ExternalLink } from "lucide-react";

const SCENARIO_PRESETS = [
  {
    id: "abscess",
    title: "Scenario A: Epidural Abscess Misdiagnosis (ER Liability)",
    estimatedLiability: "$3.2M+",
    description: "44-year-old male with severe lumbar spine pain, high fever, and elevated CRP discharged from ED with simple back strain diagnosis, resulting in permanent paraplegia.",
    narrative: `Patient: James Mercer, 44-year-old Male.
2026-03-12 08:15 AM - Patient presents at ED complaining of sudden-onset, agonizing focal lumbar spine pain (9/10), intermittent fever, and chills. Patient reports history of recent invasive root canal dental surgery 6 days ago.
2026-03-12 10:30 AM - ED attending Dr. Vance evaluates patient. Vitals: Temp 101.4°F, Pulse 104 (tachycardia), BP 122/80. Neurological exam logged as 'grossly intact' with no motor deficits. Patient is tender over L2-L4 vertebral spinous processes.
2026-03-12 11:45 AM - Laboratory returns WBC 14,800/µL (leukocytosis) and CRP 82 mg/L (marked inflammatory elevation).
2026-03-12 01:15 PM - Dr. Vance discharges patient with diagnosis of 'Acute Lumbar Strain & Myofascial Back Pain'. Prescribed Flexeril and 800mg ibuprofen. Advised PCP follow-up in 7 days.
2026-03-13 11:00 PM - Patient represents via EMS. Paramedics note inability to void urine for 12 hours, severe saddle region numbness, and acute bilateral lower extremity motor weakness (1/5 strength).
2026-03-14 01:30 AM - Lumbar MRI performed. Reveals 4.2 cm posterior epidural abscess from L2 to L4 causing severe compression of the thecal sac and cauda equina nerve roots.
2026-03-14 04:45 AM - Emergent surgical L2-L4 decompressive laminectomy and abscess evacuation by neurosurgeon Dr. Sterling.
2026-04-15 10:00 AM - Discharged from neuro-rehabilitation. Final diagnosis: Permanent spastic paraplegia, neurogenic bowel/bladder secondary to delayed surgical decompression of epidural abscess.`
  },
  {
    id: "hemorrhage",
    title: "Scenario B: Post-Operative Hemorrhage (Surgical Oversight)",
    estimatedLiability: "$1.8M+",
    description: "32-year-old female discharged from outpatient surgical center despite progressive tachycardia, dropping blood pressure, and dropping hematocrit following a gallbladder removal.",
    narrative: `Patient: Sarah Jenkins, 32-year-old Female.
2026-05-10 09:00 AM - Elective laparoscopic cholecystectomy performed by Dr. Patel. Gallbladder removed successfully; clip applied to cystic artery. Minimal bleeding noted.
2026-05-10 11:30 AM - Admitted to outpatient recovery (PACU). Vitals: BP 118/76 mmHg, Pulse 82 bpm.
2026-05-10 01:30 PM - Nurse notes pulse elevated to 110 bpm (tachycardia). BP: 98/62 mmHg. Patient complains of severe, radiating abdominal pain and right shoulder tip discomfort.
2026-05-10 03:00 PM - Pulse increases to 124 bpm, BP drops to 88/54 mmHg. Patient appears pale, diaphoretic, and lethargic. Surgical resident Dr. Lin orders 1L saline bolus.
2026-05-10 04:15 PM - Laboratory returns hematocrit level of 24% (down from pre-operative baseline of 41%). Dr. Lin fails to notify attending surgeon Dr. Patel or order imaging.
2026-05-10 06:00 PM - Patient discharged home per standard outpatient protocol. Discharge co-signed remotely by Dr. Patel without in-person evaluation.
2026-05-10 09:30 PM - Patient collapses at home. EMS dispatched. Found in profound hemorrhagic shock with unmeasurable blood pressure.
2026-05-10 11:15 PM - Emergency re-laparotomy performed. Attending surgeon finds 1.8 liters of hemoperitoneum, active arterial hemorrhage from a slipped cystic artery clip. Re-clipped and ligated.`
  }
];

export default function ChronologySandbox() {
  const [medicalText, setMedicalText] = useState<string>(SCENARIO_PRESETS[0].narrative);
  const [selectedCaseType, setSelectedCaseType] = useState<string>("abscess");
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [progressStep, setProgressStep] = useState<number>(0);
  const [analysisResult, setAnalysisResult] = useState<CaseValidationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Filters & Search
  const [severityFilter, setSeverityFilter] = useState<"all" | "alert" | "warning" | "info">("all");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const handleSelectPreset = (id: string, text: string) => {
    setSelectedCaseType(id);
    setMedicalText(text);
  };

  const handleProcessCase = async () => {
    setIsProcessing(true);
    setError(null);
    setAnalysisResult(null);
    setProgressStep(0);

    // Progress bar sub-text steps
    const stepInterval = setInterval(() => {
      setProgressStep((prev) => {
        if (prev >= 4) {
          clearInterval(stepInterval);
          return 4;
        }
        return prev + 1;
      });
    }, 800);

    try {
      const response = await fetch("/api/validate-case", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ medicalText, caseType: selectedCaseType }),
      });

      if (!response.ok) {
        throw new Error("Clinical Engine processing error. Check API credentials or network configuration.");
      }

      const data = await response.json();
      setAnalysisResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to parse the case file.");
    } finally {
      clearInterval(stepInterval);
      setIsProcessing(false);
    }
  };

  // Filter chronology entries
  const filteredChronology = analysisResult?.chronology.filter((item) => {
    const matchesSeverity = severityFilter === "all" || item.severity === severityFilter;
    const matchesSearch = item.event.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.explanation.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.recordSource.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSeverity && matchesSearch;
  }) || [];

  return (
    <div className="space-y-8 py-4">
      {/* Introduction Card */}
      <div className="rounded-xl border border-slate-800 bg-slate-950 p-6 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-serif text-2xl font-semibold text-white flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-emerald-400" />
            Live AI Chronology & Standard of Care Auditor
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed font-light">
            Audit our cognitive framework in real-time. Select a high-value pre-loaded litigation case below, or paste your own raw client charts. Our model parses dates, extracts events, highlights deviations, and links peer-reviewed clinical standard citations.
          </p>
        </div>
        <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 text-xs font-mono text-emerald-400">
          ⚙️ Dual MD/JD Analytics Sandbox
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Input Panel (Left) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-4">
            <h3 className="font-serif text-sm font-semibold text-white">1. Select Scenario Preset</h3>
            
            {/* Scenarios Preset Selection */}
            <div className="space-y-2.5">
              {SCENARIO_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => handleSelectPreset(preset.id, preset.narrative)}
                  id={`preset-${preset.id}`}
                  className={`w-full text-left p-3 rounded-lg border transition-all text-xs space-y-1.5 flex flex-col justify-between ${
                    selectedCaseType === preset.id
                      ? "bg-emerald-500/10 border-emerald-400/80 hover:bg-emerald-500/15"
                      : "bg-slate-900/60 border-slate-800 hover:bg-slate-900"
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className={`font-semibold ${selectedCaseType === preset.id ? "text-emerald-400" : "text-white"}`}>
                      {preset.title}
                    </span>
                    <span className="text-[10px] bg-emerald-500/15 text-emerald-400 rounded px-1.5 py-0.2 border border-emerald-500/20">
                      Est. {preset.estimatedLiability}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-normal">{preset.description}</p>
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <h3 className="font-serif text-sm font-semibold text-white">2. Medical Chart / Case Narrative</h3>
                <button
                  onClick={() => handleSelectPreset("custom", "")}
                  className="text-[10px] text-emerald-400 hover:underline"
                >
                  Clear to paste custom text
                </button>
              </div>
              <textarea
                value={medicalText}
                onChange={(e) => {
                  setSelectedCaseType("custom");
                  setMedicalText(e.target.value);
                }}
                id="sandbox-textarea"
                rows={12}
                placeholder="Paste chronological medical records, deposition summaries, or patient history details here..."
                className="w-full bg-slate-900/80 border border-slate-800 rounded-lg p-3 text-xs text-white font-mono focus:outline-none focus:border-emerald-400 leading-relaxed"
              />
            </div>

            <button
              onClick={handleProcessCase}
              id="process-case-btn"
              disabled={isProcessing || !medicalText.trim()}
              className="w-full rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 disabled:opacity-50 text-slate-950 font-bold text-xs py-3.5 transition-all shadow-md active:scale-95 flex items-center justify-center gap-1.5 shadow-emerald-500/20"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <span>Processing Clinical PDF Dump...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Initiate AI standard of Care Audit</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Panel (Right) */}
        <div className="lg:col-span-7">
          {/* Loading View */}
          {isProcessing && (
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-8 min-h-[450px] flex flex-col items-center justify-center text-center space-y-6">
              <div className="relative h-16 w-16">
                <div className="absolute inset-0 rounded-full border-4 border-emerald-500/10 border-t-emerald-500 animate-spin" />
                <div className="absolute inset-2 rounded-full border-4 border-teal-500/10 border-b-teal-500 animate-spin" style={{ animationDirection: "reverse" }} />
              </div>

              <div className="space-y-2">
                <h4 className="text-white font-serif text-lg font-semibold">Litigator.AI Clinical Processing Core</h4>
                
                {/* Simulated Steps */}
                <div className="text-xs font-mono text-slate-400 max-w-sm mx-auto space-y-1">
                  <div className={`flex items-center justify-center gap-1.5 ${progressStep >= 0 ? "text-emerald-400" : ""}`}>
                    <span>• Structuring dates & medical events</span>
                    {progressStep > 0 && <span className="text-[9px]">✔</span>}
                  </div>
                  <div className={`flex items-center justify-center gap-1.5 ${progressStep >= 1 ? "text-emerald-400" : ""}`}>
                    <span>• Reviewing standard-of-care omissions</span>
                    {progressStep > 1 && <span className="text-[9px]">✔</span>}
                  </div>
                  <div className={`flex items-center justify-center gap-1.5 ${progressStep >= 2 ? "text-emerald-400" : ""}`}>
                    <span>• Matching peer-reviewed PubMed publications</span>
                    {progressStep > 2 && <span className="text-[9px]">✔</span>}
                  </div>
                  <div className={`flex items-center justify-center gap-1.5 ${progressStep >= 3 ? "text-emerald-400 animate-pulse" : ""}`}>
                    <span>• Compiling full litigation trial binder index</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Initial Blank State */}
          {!isProcessing && !analysisResult && !error && (
            <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-8 min-h-[500px] flex flex-col items-center justify-center text-center space-y-4">
              <div className="h-12 w-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500">
                <Layers className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-white font-serif text-base font-semibold">Audit Results Dashboard</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed font-light">
                  Input case details on the left and trigger the standard-of-care audit. Our medical intelligence engine will instantly extract structured timeline entries, deviation scoring, and standard validation links.
                </p>
              </div>
            </div>
          )}

          {/* Error state */}
          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-6 space-y-4">
              <div className="flex items-center gap-2 text-red-400">
                <AlertCircle className="h-5 w-5" />
                <h4 className="font-semibold text-sm font-mono">Engine Diagnostic Fault</h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-mono">
                {error}
              </p>
              <button
                onClick={handleProcessCase}
                className="rounded bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 px-4 py-2 text-xs font-semibold"
              >
                Retry Case Extraction
              </button>
            </div>
          )}

          {/* Render Audit Results */}
          {analysisResult && !isProcessing && (
            <div className="space-y-6 animate-fade-in">
              {/* Score / Executive Summary Header */}
              <div className="rounded-xl border border-slate-800 bg-slate-950 p-6 space-y-4">
                <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between border-b border-slate-900 pb-4">
                  
                  {/* Score */}
                  <div className="flex items-center gap-4">
                    <div className="relative h-16 w-16 rounded-full border-4 border-slate-900 flex flex-col items-center justify-center bg-slate-900/60">
                      <span className="text-lg font-bold text-red-400 font-mono leading-none">{analysisResult.caseScore}</span>
                      <span className="text-[8px] text-slate-400 font-mono font-semibold uppercase tracking-wider">SCORE</span>
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm uppercase tracking-wider font-mono">Liability Expose Index</h4>
                      <p className="text-slate-400 text-[11px]">Magnitude score for observed Standard of Care deviation.</p>
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="rounded bg-red-500/10 px-2 py-0.5 text-red-400 border border-red-500/10 font-bold">CRITICAL LIABILITY DETECTED</span>
                  </div>
                </div>

                {/* Executive Brief */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-semibold">MD/JD Clinical Assessment Brief</span>
                  <p className="text-xs text-slate-200 leading-relaxed font-light">
                    {analysisResult.summary}
                  </p>
                </div>
              </div>

              {/* Standard of Care Deviation Alerts List */}
              <div className="space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400 px-1">
                  <ShieldAlert className="h-4 w-4 text-red-400" />
                  <span>IDENTIFIED STANDARD OF CARE DEVIATIONS</span>
                </div>

                <div className="space-y-3">
                  {analysisResult.deviations.map((dev, idx) => (
                    <div key={idx} className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-3 font-sans">
                      <div className="grid gap-4 sm:grid-cols-2 text-xs">
                        <div className="space-y-1.5">
                          <span className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">Clinical Guideline Expectation</span>
                          <p className="text-slate-300 font-light leading-relaxed">{dev.standardOfCare}</p>
                        </div>
                        <div className="space-y-1.5 border-t sm:border-t-0 sm:border-l border-slate-900 pt-3 sm:pt-0 sm:pl-4">
                          <span className="text-[10px] font-mono uppercase text-red-400 tracking-wider">Observed Failure / Deviation</span>
                          <p className="text-slate-300 font-light leading-relaxed font-medium">{dev.deviation}</p>
                        </div>
                      </div>

                      <div className="border-t border-slate-900 pt-3 space-y-2">
                        <div className="text-xs space-y-1">
                          <span className="text-[10px] font-mono uppercase text-emerald-400 tracking-wider">Direct Physical Causation Link</span>
                          <p className="text-slate-300 font-light leading-relaxed">{dev.impact}</p>
                        </div>

                        {/* Citation */}
                        <div className="flex items-center gap-1.5 font-mono text-[10px] text-emerald-400 bg-emerald-500/5 px-2.5 py-1.5 rounded border border-emerald-500/10">
                          <ExternalLink className="h-3 w-3 flex-shrink-0" />
                          <span className="font-semibold">Litigation Citation:</span>
                          <span className="text-slate-300 select-all">{dev.litigationCitation}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Timeline Master index */}
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                    <Clock className="h-4 w-4 text-emerald-400" />
                    <span>ITEMIZED CLINICAL TIMELINE ({filteredChronology.length} records)</span>
                  </div>

                  {/* Filter controls */}
                  <div className="flex items-center gap-2">
                    <select
                      value={severityFilter}
                      onChange={(e) => setSeverityFilter(e.target.value as any)}
                      className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1 text-[11px] text-white focus:outline-none focus:border-emerald-400 font-mono"
                    >
                      <option value="all">All Severities</option>
                      <option value="alert">Alerts Only</option>
                      <option value="warning">Warnings Only</option>
                      <option value="info">Base Events</option>
                    </select>
                  </div>
                </div>

                {/* Timeline Search box */}
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search chronological events, progress citations, standard explanations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-emerald-400"
                  />
                </div>

                {/* Vertical Timeline Stack */}
                <div className="space-y-4 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-900">
                  {filteredChronology.map((item, idx) => (
                    <div key={idx} className="relative pl-9 group">
                      
                      {/* Timeline dot */}
                      <div className={`absolute left-1.5 top-2.5 h-4 w-4 rounded-full border-2 border-slate-950 flex items-center justify-center ${
                        item.severity === "alert"
                          ? "bg-red-500"
                          : item.severity === "warning"
                          ? "bg-amber-400"
                          : "bg-slate-700"
                      }`} />

                      {/* Card block */}
                      <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-2 hover:border-slate-700 transition-all">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                          <div className="flex items-center gap-2 font-mono text-[10px]">
                            <span className="text-white font-bold">{item.date}</span>
                            <span className="text-slate-500">|</span>
                            <span className="text-slate-400">{item.time}</span>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[9px] bg-slate-900 border border-slate-800 px-1.5 py-0.2 rounded text-slate-400 uppercase font-semibold">
                              {item.recordSource}
                            </span>
                            <span className={`rounded px-1.5 py-0.2 text-[8px] font-mono font-bold uppercase ${
                              item.severity === "alert"
                                ? "bg-red-500/10 text-red-400 border border-red-500/20"
                                : item.severity === "warning"
                                ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                                : "bg-slate-800 text-slate-300 border border-slate-700"
                            }`}>
                              {item.severity}
                            </span>
                          </div>
                        </div>

                        <h4 className="text-xs font-semibold text-white leading-snug">{item.event}</h4>
                        <p className="text-xs text-slate-400 leading-relaxed font-light">{item.explanation}</p>
                      </div>
                    </div>
                  ))}

                  {filteredChronology.length === 0 && (
                    <div className="text-center py-8 text-xs text-slate-500 font-mono">
                      No matching timeline entries detected for search parameters.
                    </div>
                  )}
                </div>
              </div>

              {/* Simulated Toolkit Export Menu */}
              <div className="rounded-xl border border-emerald-500/10 bg-slate-950 p-4 space-y-3 font-mono text-xs">
                <div className="text-white font-semibold flex items-center gap-1.5">
                  <BadgeCheck className="h-4 w-4 text-emerald-400" />
                  <span>LITIGATION SUITE EXPORT UTILITIES</span>
                </div>
                <p className="text-slate-400 text-[10px]">Prepare verified case materials for deposition and trial binders.</p>
                
                <div className="grid gap-2 sm:grid-cols-3">
                  <button
                    onClick={() => alert("Simulation Mode: Re-routing compiled Excel Ledger (2,140 rows) with source hyperlink anchors to file local cache.")}
                    className="flex items-center justify-center gap-1.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 px-3 py-2 text-[10px] text-slate-200"
                  >
                    <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Excel Trial Binder (.xlsx)</span>
                  </button>
                  <button
                    onClick={() => alert("Simulation Mode: Exporting HIPAA-Compliant Case Briefing Memo (PDF format) including PubMed bibliography links.")}
                    className="flex items-center justify-center gap-1.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 px-3 py-2 text-[10px] text-slate-200"
                  >
                    <Download className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Case Brief Memo (.pdf)</span>
                  </button>
                  <button
                    onClick={() => alert("Simulation Mode: Creating deposition outline with 24 custom standard-of-care follow-up questions linked to specific record contradictions.")}
                    className="flex items-center justify-center gap-1.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 px-3 py-2 text-[10px] text-slate-200"
                  >
                    <FileText className="h-3.5 w-3.5 text-white" />
                    <span>Deposition Question Guide</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
