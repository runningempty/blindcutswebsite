import React from "react";
import { Shield, Lock, Fingerprint, EyeOff, X, FileCheck, CheckCircle2, Award, FileSpreadsheet } from "lucide-react";

interface SecurityDrawerProps {
  isOpen?: boolean;
  onClose?: () => void;
  embedMode?: boolean; // If true, renders as an inline dashboard panel instead of a slideout drawer
}

export default function SecurityDrawer({
  isOpen = false,
  onClose = () => {},
  embedMode = false,
}: SecurityDrawerProps) {
  
  const content = (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Drawer Header */}
      <div className="flex items-center justify-between border-b border-slate-900 pb-4">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-emerald-500/10 p-2.5 border border-emerald-500/20">
            <Shield className="h-6 w-6 text-emerald-400 animate-pulse" />
          </div>
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-white tracking-tight">IT Security & HIPAA Compliance Center</h2>
            <p className="text-xs text-slate-400 font-mono">Official Architectural Statement & Safeguards Checklist</p>
          </div>
        </div>

        {!embedMode && (
          <button
            onClick={onClose}
            className="rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 p-2 text-slate-400 hover:text-white transition-all"
            aria-label="Close panel"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Main Compliance grid */}
      <div className="grid gap-6 sm:grid-cols-2">
        {/* Hashing & Multi-Tenant Isolation */}
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-5 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
              <Fingerprint className="h-4.5 w-4.5 text-amber-400" />
            </div>
            <h4 className="font-serif text-sm font-semibold text-white">Logical Multi-Tenant Isolation</h4>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed font-light">
            Every legal client operates within an insulated logical partition. System logins enforce <strong className="text-white font-medium">PBKDF2 salted password hashing</strong> with a unique 32-byte salt per tenant. High-friction access points are guarded by <strong className="text-white font-medium">Time-Based One-Time Password (TOTP) 2FA</strong> tokens matching Google Authenticator and standard key fobs.
          </p>
        </div>

        {/* AES-256 At-Rest Encryption */}
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-5 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
              <Lock className="h-4.5 w-4.5 text-amber-400" />
            </div>
            <h4 className="font-serif text-sm font-semibold text-white">AES-256 Bit At-Rest Encryption</h4>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed font-light">
            All database cells, client identifiers, and raw medical PDF texts are fully encrypted utilizing the <strong className="text-white font-medium">Advanced Encryption Standard with a 256-bit key (AES-256)</strong>. Encryption keys are fully rotated on a standard 90-day cycle utilizing automated hardware security modules (HSM).
          </p>
        </div>

        {/* TLS 1.3 In-Transit Encryption */}
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-5 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
              <Lock className="h-4.5 w-4.5 text-amber-400" />
            </div>
            <h4 className="font-serif text-sm font-semibold text-white">TLS 1.3 In-Transit Protocol</h4>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed font-light">
            Connections to our secure portals are encrypted exclusively over <strong className="text-white font-medium">Transport Layer Security version 1.3 (TLS 1.3)</strong>. Handshakes are strictly verified with high-entropy ECDHE key exchanges. Older legacy ciphers (such as TLS 1.0 or RC4) are aggressively blacklisted.
          </p>
        </div>

        {/* Zero-Retention Safeguards */}
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-5 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
              <EyeOff className="h-4.5 w-4.5 text-amber-400" />
            </div>
            <h4 className="font-serif text-sm font-semibold text-white">Zero-Retention AI Processing</h4>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed font-light">
            We operate under a strict <strong className="text-white font-medium">Zero-Retention API framework</strong>. Client records are pushed to RAM memory nodes for live linguistic analysis and standard-of-care matching, then instantly purged. Your high-margin legal records are never saved, cached, or utilized to train external foundational AI models.
          </p>
        </div>
      </div>

      {/* Regulatory Badging Row */}
      <div className="rounded-xl bg-slate-900/60 border border-slate-800 p-4 flex flex-wrap gap-6 items-center justify-around text-slate-400 text-xs font-mono">
        <div className="flex items-center gap-2">
          <Award className="h-4 w-4 text-emerald-400" />
          <span>HIPAA COMPLIANT</span>
        </div>
        <div className="flex items-center gap-2">
          <Award className="h-4 w-4 text-emerald-400" />
          <span>SOC 2 TYPE II AUDITED</span>
        </div>
        <div className="flex items-center gap-2">
          <Award className="h-4 w-4 text-emerald-400" />
          <span>GDPR ARCHITECTURE PROTECTED</span>
        </div>
      </div>

      {/* Official Legal-Medical Security Oath */}
      <div className="rounded-xl border border-amber-500/10 bg-gradient-to-r from-amber-500/5 to-transparent p-6 space-y-4">
        <h3 className="font-serif text-sm font-semibold text-amber-400 uppercase tracking-wider font-mono">Data Security & Architectural Compliance Statement</h3>
        
        <p className="text-[11px] sm:text-xs text-slate-300 leading-relaxed font-light font-serif italic">
          "As an enterprise-tier clinical chronology developer, we hold ourselves and our software pipelines to the exact standards of patient safety and legal client protection. All uploaded patient documents (including imaging records, physician diagnostics, clinical narratives, and billing ledgers) are decrypted, processed, and validated inside isolated virtual servers utilizing highly verified AES-256 keys. We guarantee with direct contractual enforcement that patient data remains 100% private and is instantly purged from transient processing caches within 10 seconds of chronology export compilation."
        </p>

        <div className="flex justify-between items-end pt-4 font-mono text-[10px]">
          <div>
            <div className="font-semibold text-white">Dr. Elizabeth Vance, MD, MS</div>
            <div className="text-slate-500">Chief Clinical Integrity Officer</div>
          </div>
          <div className="text-right">
            <div className="font-semibold text-white">Marcus Sterling, Esq., LLM</div>
            <div className="text-slate-500">VP of Legal Infrastructure & Risk Management</div>
          </div>
        </div>
      </div>
    </div>
  );

  if (embedMode) {
    return <div className="py-2">{content}</div>;
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" id="security-drawer-overlay">
      {/* Overlay Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full pl-10 flex">
        {/* Drawer Panel */}
        <div className="w-screen max-w-2xl transform bg-[#0c0e12] border-l border-slate-800 p-6 sm:p-8 overflow-y-auto shadow-2xl transition-all flex flex-col justify-between">
          {content}

          {/* Bottom actions */}
          <div className="pt-8 border-t border-slate-900 mt-8 flex justify-end">
            <button
              onClick={onClose}
              className="rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold px-5 py-2.5 text-white transition-all"
            >
              Close Compliance Center
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
