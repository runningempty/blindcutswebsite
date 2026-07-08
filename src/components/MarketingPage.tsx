import React, { useState } from "react";
import { FileText, ChevronRight, CheckCircle2, TrendingUp, HelpCircle, ArrowRight, ShieldAlert, Sparkles, Scale, FileSpreadsheet, ExternalLink } from "lucide-react";
import { AdminSettings } from "../types";

interface MarketingPageProps {
  onNavigateToPortal: () => void;
  onNavigateToSandbox: () => void;
  onNavigateToBooking: () => void;
  settings?: AdminSettings;
}

export default function MarketingPage({
  onNavigateToPortal,
  onNavigateToSandbox,
  onNavigateToBooking,
  settings,
}: MarketingPageProps) {
  const [caseVolume, setCaseVolume] = useState<number>(8);
  const [activeBeforeAfterTab, setActiveBeforeAfterTab] = useState<"before" | "after">("before");

  // Dynamic pricing values from settings
  const rawFlatRate = settings?.flatRate || "1,995";
  const numericFlatRate = parseFloat(rawFlatRate.replace(/,/g, "")) || 1995;

  // ROI Calculations
  const averageReviewHoursPerCase = 28; // manual review time for a 2,000-page PDF
  const nurseConsultantHourlyRate = 175; // average cost of a qualified legal nurse consultant
  const manualReviewCost = averageReviewHoursPerCase * nurseConsultantHourlyRate; // $4,900
  const totalFirmCostManual = manualReviewCost * caseVolume;
  const totalDisbursementRecovered = numericFlatRate * caseVolume;
  
  return (
    <div className="space-y-16 py-4">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden rounded-2xl border border-emerald-500/20 bg-slate-950 px-6 py-16 sm:px-12 md:py-24 text-center">
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/4 h-72 w-72 rounded-full bg-emerald-500/5 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-teal-500/5 blur-[120px]" />

        <div className="relative mx-auto max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-1.5 text-xs font-medium tracking-wide text-emerald-400">
            <Scale className="h-3.5 w-3.5 text-emerald-500 animate-pulse" />
            <span>INSTITUTIONAL LITIGATION INFRASTRUCTURE</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight text-white whitespace-pre-line">
            {settings?.heroTitle || "Automated Clinical Case\nValidation & Master Chronology"}
          </h1>

          <p className="mx-auto max-w-2xl text-base text-slate-300 md:text-lg font-light leading-relaxed">
            {settings?.heroSub || "The exclusive medical intelligence platform engineered for Personal Injury, Medical Malpractice, and Mass Tort managing partners. Instantly transform chaotic medical chart dumps into hyper-indexed, trial-ready clinical master binders."}
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-6">
            <button
              onClick={onNavigateToSandbox}
              id="hero-btn-sandbox"
              className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-2 overflow-hidden rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-3.5 text-sm font-semibold text-slate-950 transition-all hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] active:scale-95"
            >
              <span>Launch Live AI Chronology Sandbox</span>
              <Sparkles className="h-4 w-4 transition-transform group-hover:rotate-12" />
            </button>
            <button
              onClick={onNavigateToPortal}
              id="hero-btn-portal"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-slate-800 hover:border-slate-600"
            >
              <span>Connect Streamlit Portal</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-2 pt-8 text-xs text-slate-400 font-mono">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              100% HIPAA SECURE
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              SOC-2 COMPLIANT HOSTING
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              ZERO RETENTION PROMISE
            </span>
          </div>
        </div>
      </section>

      {/* 2. Dynamic Per-Case Pricing & ROI Math Realities */}
      <section className="grid gap-8 lg:grid-cols-12 items-stretch" id="pricing-roi-section">
        <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-800/80 bg-slate-950 p-6 sm:p-8 space-y-6">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-emerald-500/10 px-3 py-1 text-xs font-medium tracking-wider text-emerald-400 font-mono border border-emerald-500/20">
              DISBURSEMENT REALITY
            </div>
            <h2 className="font-serif text-3xl font-semibold text-white">
              The Flat ${rawFlatRate} Disbursement: <br />
              <span className="text-amber-400">Zero Operating Cost to Your Firm</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              Unlike monthly software subscriptions that eat into your firm’s operating overhead, the fee for our Engine is structured explicitly as a <strong className="text-white font-medium">direct, reimbursable litigation disbursement (case cost)</strong>.
            </p>
            <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              It is billed directly to the individual client’s file ledger. When the case settles or goes to trial, this ${rawFlatRate} expense is recovered 100% out of the gross settlement or award.
            </p>
          </div>

          {/* Pricing workflow infographic */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-lg bg-slate-900/60 p-4 border border-emerald-500/10 font-mono text-xs">
            <div className="space-y-1">
              <div className="text-emerald-400 font-semibold">STEP 1</div>
              <div className="text-white font-medium">File Uploaded</div>
              <p className="text-slate-400 text-[10px] leading-tight">Engine processes 2,000+ page medical records. ${rawFlatRate} flat invoice generated.</p>
            </div>
            <div className="space-y-1 border-t sm:border-t-0 sm:border-l border-slate-800 pt-3 sm:pt-0 sm:pl-4">
              <div className="text-emerald-400 font-semibold">STEP 2</div>
              <div className="text-white font-medium">Billed to Case</div>
              <p className="text-slate-400 text-[10px] leading-tight">${rawFlatRate} flat fee entered straight to client file ledger as an essential litigation cost.</p>
            </div>
            <div className="space-y-1 border-t sm:border-t-0 sm:border-l border-slate-800 pt-3 sm:pt-0 sm:pl-4">
              <div className="text-emerald-400 font-semibold">STEP 3</div>
              <div className="text-white font-medium">100% Reimbursed</div>
              <p className="text-slate-400 text-[10px] leading-tight">Fee is recovered out of the final settlement or trial award. Net firm overhead is $0.</p>
            </div>
          </div>
        </div>

        {/* Dynamic ROI Widget */}
        <div className="lg:col-span-5 rounded-xl border border-emerald-500/10 bg-slate-950/80 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-white flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-emerald-400" />
              Firm Overhead ROI Calculator
            </h3>
            <p className="text-xs text-slate-400">
              Drag the slider to input your typical medical malpractice or complex injury case volume per month:
            </p>

            {/* Slider */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-400">Active Cases / Month:</span>
                <span className="text-emerald-400 font-semibold text-sm">{caseVolume} cases</span>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                value={caseVolume}
                onChange={(e) => setCaseVolume(parseInt(e.target.value))}
                className="w-full accent-emerald-400 bg-slate-800 h-1.5 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          {/* ROI Outputs */}
          <div className="space-y-3.5 pt-2">
            <div className="flex justify-between items-center py-2 border-b border-slate-900 text-xs">
              <span className="text-slate-400">Est. Manual Nurse Consultant Cost:</span>
              <span className="text-white font-medium">${totalFirmCostManual.toLocaleString()} / mo</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-900 text-xs">
              <span className="text-slate-400">Chronology Engine Disbursements:</span>
              <span className="text-white font-medium">${totalDisbursementRecovered.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-900 text-xs">
              <span className="text-emerald-400 font-medium">Reimbursable From Settlement Ledger:</span>
              <span className="text-emerald-400 font-semibold">100% (-${totalDisbursementRecovered.toLocaleString()})</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded bg-slate-900/80 border border-slate-800 text-xs font-mono">
              <span className="text-emerald-400 font-semibold">Net Operating Overhead Cost:</span>
              <span className="text-emerald-400 font-bold text-sm">$0.00</span>
            </div>
          </div>

          <button
            onClick={onNavigateToBooking}
            id="roi-btn-trial"
            className="w-full rounded-lg border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 py-2.5 text-center text-xs font-semibold text-emerald-400 transition-all"
          >
            Request Trial Run & Audit Our Ledger Model
          </button>
        </div>
      </section>

      {/* 3. Before vs. After Transforming Demo */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="font-serif text-3xl font-semibold text-white">Before vs. After Workflow</h2>
          <p className="mx-auto max-w-xl text-xs sm:text-sm text-slate-400">
            Witness how a chaotic, unsearchable 2,000-page medical chart PDF stack is instantly structured, cited, and summarized into an airtight trial chronology.
          </p>
        </div>

        {/* Tab Controls for Mobile/Simplicity */}
        <div className="flex justify-center">
          <div className="inline-flex rounded-lg bg-slate-900 p-1 border border-slate-800">
            <button
              onClick={() => setActiveBeforeAfterTab("before")}
              id="before-tab-trigger"
              className={`rounded-md px-4 py-1.5 text-xs font-medium transition-all ${
                activeBeforeAfterTab === "before"
                  ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Before: 2,000-Page Hospital Dump
            </button>
            <button
              onClick={() => setActiveBeforeAfterTab("after")}
              id="after-tab-trigger"
              className={`rounded-md px-4 py-1.5 text-xs font-medium transition-all ${
                activeBeforeAfterTab === "after"
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              After: Structured AI Trial Binder
            </button>
          </div>
        </div>

        {/* Display comparison panel */}
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 sm:p-6">
          {activeBeforeAfterTab === "before" ? (
            <div className="grid gap-6 md:grid-cols-3 font-mono text-xs">
              {/* Box 1 */}
              <div className="rounded-lg border border-red-500/10 bg-slate-900/40 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-red-400 font-semibold flex items-center gap-1">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    UNSTRUCTURED RAW DATA
                  </span>
                  <span className="rounded bg-red-500/10 px-1.5 py-0.5 text-[10px] text-red-400 border border-red-500/20">FILE DUMP</span>
                </div>
                <div className="space-y-1.5 font-sans">
                  <p className="text-slate-300 font-semibold text-xs">"HOSP_CHART_VOL_3_CONFIDENTIAL_SCAN_PART_B.pdf"</p>
                  <p className="text-slate-400 text-[11px] leading-relaxed italic">
                    "...patient back at 18:22, complaining of persistent ache but was ambulatory. BP stable at 112/70. Patient is hyperventilating. Discharged at 19:15 with orders for physical therapy and outpatient prescription of ibuprofen..."
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-800 text-[10px] text-red-400">
                  ⚠️ Critical diagnostic details and fever metrics buried inside 3,000 pages of redundant fax cover sheets and blank forms.
                </div>
              </div>

              {/* Box 2 */}
              <div className="rounded-lg border border-slate-800 bg-slate-900/20 p-4 space-y-3 opacity-60">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-slate-400">HANDWRITTEN PROGRESS SCANS</span>
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 text-slate-400">ILLEGIBLE</span>
                </div>
                <div className="h-24 flex items-center justify-center border border-dashed border-slate-800 rounded bg-slate-950">
                  <span className="text-[10px] text-slate-500 italic">Messy pen cursive scanning - No OCR match</span>
                </div>
                <div className="text-[10px] text-slate-500">
                  Manual reviews often overlook handwritten nurse observations indicating severe motor regression.
                </div>
              </div>

              {/* Box 3 */}
              <div className="rounded-lg border border-slate-800 bg-slate-900/20 p-4 space-y-3 opacity-60">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-slate-400">MEDICATION ACCORDANCE</span>
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 text-slate-400">UNLINKED</span>
                </div>
                <div className="space-y-1 font-sans text-slate-400">
                  <div className="h-2 w-24 bg-slate-800 rounded" />
                  <div className="h-2 w-32 bg-slate-800 rounded" />
                  <div className="h-2 w-20 bg-slate-800 rounded" />
                </div>
                <div className="text-[10px] text-slate-500">
                  Pharmaceutical contraindications remain completely unflagged for primary legal councils.
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Header inside After Panel */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-800 font-mono text-xs">
                <div className="flex items-center gap-2">
                  <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-white font-semibold uppercase">Trial-ready Chronology Output</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-slate-400">Export Options:</span>
                  <button className="flex items-center gap-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 px-2 py-1 text-slate-300">
                    <FileSpreadsheet className="h-3 w-3 text-emerald-500" /> Excel Binder
                  </button>
                  <button className="flex items-center gap-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 px-2 py-1 text-slate-300">
                    <FileText className="h-3 w-3 text-amber-500" /> Litigation Brief
                  </button>
                </div>
              </div>

              {/* Itemized timeline representation */}
              <div className="space-y-4 font-sans">
                {/* Event Alert item */}
                <div className="relative pl-6 border-l-2 border-emerald-500 space-y-1">
                  <div className="absolute -left-[5px] top-1 h-2 w-2 rounded-full bg-emerald-500" />
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-xs">
                    <span className="font-mono text-emerald-400 font-semibold bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/10">ALERT: LACK OF DOCUMENTATION</span>
                    <span className="text-slate-400 font-mono">2026-03-12 | 19:15 PM</span>
                    <span className="text-slate-400 font-mono bg-slate-900 px-2 rounded">Page 19, Vol 1</span>
                  </div>
                  <h4 className="text-sm font-semibold text-white">Discharge in Unstable State Without Spine MRI</h4>
                  <p className="text-xs text-slate-300 leading-relaxed max-w-4xl">
                    Patient Dr. Vance discharged patient with simple Lumbar Strain diagnosis despite objective record of persistent fever (101.4°F) and elevated white count (14,800). Critical failure to rule out spinal epidural infection.
                  </p>
                  <div className="flex items-center gap-2 pt-1 font-mono text-[10px] text-emerald-400">
                    <ExternalLink className="h-3 w-3" />
                    <span>Cross-Referenced PubMed Litigation standard:</span>
                    <a href="https://pubmed.ncbi.nlm.nih.gov/15474720/" target="_blank" rel="noreferrer" className="underline hover:text-white">Davis et al. SEA Clinical Guidelines</a>
                  </div>
                </div>

                {/* Event regular item */}
                <div className="relative pl-6 border-l-2 border-slate-800 space-y-1">
                  <div className="absolute -left-[5px] top-1 h-2 w-2 rounded-full bg-slate-800" />
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-xs">
                    <span className="font-mono text-slate-400 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">CLINICAL OBSERVATION</span>
                    <span className="text-slate-400 font-mono">2026-03-12 | 11:45 AM</span>
                    <span className="text-slate-400 font-mono bg-slate-900 px-2 rounded">Page 45, Vol 1</span>
                  </div>
                  <h4 className="text-sm font-medium text-slate-200">Laboratory Assay Returned Marker Elevations</h4>
                  <p className="text-xs text-slate-400 leading-relaxed max-w-4xl">
                    Laboratory results confirm WBC: 14,800/µL and CRP: 82 mg/L. Objective confirmation of severe systemic infectious reaction.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. Elite Sub-features Grid */}
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-800/80 bg-slate-950 p-6 space-y-3">
          <div className="h-10 w-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
            <Scale className="h-5 w-5 text-amber-400" />
          </div>
          <h3 className="font-serif text-lg font-semibold text-white">PI & MedMal Specialized</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Engineered exclusively around clinical standard-of-care guidelines. Tracks omissions, diagnostic failures, nursing oversights, and physician charting contradictions.
          </p>
        </div>

        <div className="rounded-xl border border-slate-800/80 bg-slate-950 p-6 space-y-3">
          <div className="h-10 w-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
          </div>
          <h3 className="font-serif text-lg font-semibold text-white">PubMed Standard Validation</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Automatically anchors standard-of-care deviations to peer-reviewed clinical studies and official guideline publications, providing ready-made ammunition for depositions.
          </p>
        </div>

        <div className="rounded-xl border border-slate-800/80 bg-slate-950 p-6 space-y-3">
          <div className="h-10 w-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center">
            <FileSpreadsheet className="h-5 w-5 text-white" />
          </div>
          <h3 className="font-serif text-lg font-semibold text-white">Full Excel Binder Exports</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Export outputs straight to standardized litigation indexes. Integrates direct hyperlink shortcuts linking back to exact page numbers in the master medical PDF dump.
          </p>
        </div>
      </section>

      {/* CTA section */}
      <section className="text-center bg-slate-900/40 rounded-xl border border-slate-800/60 p-8 space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-white">Ready to Audit Your First Case File?</h2>
        <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto font-light">
          Experience the power of rapid, medical chronologies risk-free. Request a complimentary trial case run and let our specialists build your first trial binder.
        </p>
        <div className="pt-2 flex justify-center gap-4">
          <button
            onClick={onNavigateToSandbox}
            className="rounded-lg bg-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 hover:bg-amber-400 transition-all"
          >
            Launch Live Demo Sandbox
          </button>
          <button
            onClick={onNavigateToBooking}
            className="rounded-lg border border-slate-700 bg-slate-950 hover:bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white transition-all"
          >
            Request Trial Run
          </button>
        </div>
      </section>
    </div>
  );
}
