import React, { useState, useEffect } from "react";
import { BookingDetails } from "../types";
import { Scale, Mail, Building, User, Layers, ShieldCheck, Ticket, Calendar, CheckCircle, RefreshCw, FileText, FileCheck } from "lucide-react";

export default function BookingPanel() {
  const [practitionerName, setPractitionerName] = useState<string>("");
  const [firmName, setFirmName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [volume, setVolume] = useState<string>("5-10");
  const [agreeToHIPAA, setAgreeToHIPAA] = useState<boolean>(false);

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [successBooking, setSuccessBooking] = useState<BookingDetails | null>(null);
  const [adminBookings, setAdminBookings] = useState<BookingDetails[]>([]);

  // Fetch registered trial bookings (admin dashboard view)
  const fetchBookings = async () => {
    try {
      const res = await fetch("/api/admin/bookings");
      if (res.ok) {
        const data = await res.json();
        setAdminBookings(data.bookings || []);
      }
    } catch (err) {
      console.error("Error fetching trial logs:", err);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [successBooking]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!practitionerName.trim() || !firmName.trim() || !email.trim() || !agreeToHIPAA) {
      setError("Please fill out all required fields and consent to the HIPAA Addendum.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/book-trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          practitionerName,
          firmName,
          email,
          volume,
          agreeToHIPAA,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Submission failed.");
      }

      const data = await res.json();
      setSuccessBooking(data.bookingDetails);
      
      // Clear form on success
      setPractitionerName("");
      setFirmName("");
      setEmail("");
      setAgreeToHIPAA(false);
    } catch (err: any) {
      setError(err.message || "An unexpected network error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-12 py-4">
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {/* Left Side Info Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-emerald-500/10 px-3 py-1 text-xs font-medium tracking-wider text-emerald-400 font-mono border border-emerald-500/20">
              WHITE-GLOVE INITIATION
            </div>
            <h2 className="font-serif text-3xl font-semibold text-white">
              Request Your Complimentary <br />
              <span className="text-emerald-400">Concierge Trial Case Run</span>
            </h2>
            <p className="text-slate-300 text-sm font-light leading-relaxed">
              We stand fully behind the clinical accuracy and hyper-indexing capabilities of our Master Chronology Engine. Let us prove the ledger model with zero risk to your operating budget.
            </p>
          </div>

          <div className="space-y-4 text-xs">
            <div className="flex items-start gap-3 rounded bg-slate-950 p-3 border border-slate-900">
              <ShieldCheck className="h-5 w-5 text-emerald-400 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-white">Encrypted Client Data Protection</h4>
                <p className="text-slate-400 text-[11px] leading-relaxed">Upload documents with absolute security. All documents are processed through isolated, temporary memory channels and instantly purged.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded bg-slate-950 p-3 border border-slate-900">
              <Calendar className="h-5 w-5 text-emerald-400 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-white">2-Hour Contact Window</h4>
                <p className="text-slate-400 text-[11px] leading-relaxed">Our Lead Medical Investigator will reach out to schedule a screen-share and walk you through the custom case setup parameters.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side Form Column */}
        <div className="lg:col-span-7">
          {!successBooking ? (
            <form onSubmit={handleSubmit} id="booking-form" className="rounded-xl border border-slate-800 bg-slate-950 p-6 sm:p-8 space-y-6">
              <h3 className="font-serif text-lg font-semibold text-white border-b border-slate-900 pb-3">
                Concierge Request Protocol
              </h3>

              {error && (
                <div className="rounded bg-red-500/10 border border-red-500/20 p-3 text-xs text-red-400 font-mono">
                  ⚠️ {error}
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label htmlFor="pname" className="text-[11px] font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5" />
                    Practitioner Full Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="pname"
                    required
                    value={practitionerName}
                    onChange={(e) => setPractitionerName(e.target.value)}
                    placeholder="Marcus Sterling, Esq."
                    className="w-full bg-slate-900/80 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-400 font-sans"
                  />
                </div>

                {/* Firm Name */}
                <div className="space-y-1.5">
                  <label htmlFor="firm" className="text-[11px] font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Building className="h-3.5 w-3.5" />
                    Law Firm Practice Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="firm"
                    required
                    value={firmName}
                    onChange={(e) => setFirmName(e.target.value)}
                    placeholder="Sterling & Associates LLP"
                    className="w-full bg-slate-900/80 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-400 font-sans"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {/* Email Address */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-[11px] font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5" />
                    Corporate Email Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="m.sterling@sterlinglaw.com"
                    className="w-full bg-slate-900/80 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                  />
                </div>

                {/* Litigation Volume */}
                <div className="space-y-1.5">
                  <label htmlFor="vol" className="text-[11px] font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5" />
                    Litigation Volume <span className="text-slate-500">(Cases/Month)</span>
                  </label>
                  <select
                    id="vol"
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                    className="w-full bg-slate-900/80 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-400 font-sans"
                  >
                    <option value="1-4">1 - 4 cases / month</option>
                    <option value="5-10">5 - 10 cases / month</option>
                    <option value="11-20">11 - 20 cases / month</option>
                    <option value="20+">20+ cases / month</option>
                  </select>
                </div>
              </div>

              {/* Checkbox HIPAA */}
              <div className="flex items-start gap-3 rounded bg-slate-900/40 p-4 border border-slate-900">
                <input
                  type="checkbox"
                  id="hipaa-agree"
                  checked={agreeToHIPAA}
                  onChange={(e) => setAgreeToHIPAA(e.target.checked)}
                  className="h-4 w-4 accent-amber-400 text-slate-950 border-slate-800 bg-slate-900 rounded focus:ring-0 mt-0.5 cursor-pointer"
                />
                <label htmlFor="hipaa-agree" className="text-[11px] text-slate-300 leading-normal cursor-pointer select-none">
                  I agree to the secure <strong className="text-white font-medium">HIPAA-Compliant Data Processing Addendum (DPA)</strong>. I verify that any medical records uploaded under this concierge trial run are protected in transit under TLS 1.3 protocol standards.
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                id="submit-booking-btn"
                disabled={isSubmitting}
                className="w-full rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-xs py-3.5 transition-all shadow-md active:scale-95 flex items-center justify-center gap-1.5 shadow-emerald-500/20 hover:shadow-lg"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Transmitting Encrypted Payload...</span>
                  </>
                ) : (
                  <>
                    <Scale className="h-4 w-4" />
                    <span>Request Trial Case Validation</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            /* Successful Booking State - Majestic Glowing Emerald Ticket */
            <div className="rounded-xl border border-emerald-400/40 bg-gradient-to-br from-slate-950 to-emerald-950/20 p-6 sm:p-8 space-y-6 text-center relative overflow-hidden animate-fade-in">
              <div className="absolute top-0 right-0 h-24 w-24 rounded-full bg-emerald-500/5 blur-2xl" />

              <div className="mx-auto h-12 w-12 rounded-full bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center">
                <Ticket className="h-6 w-6 text-emerald-400" />
              </div>

              <div className="space-y-2">
                <span className="font-mono text-[10px] uppercase text-emerald-400 tracking-widest font-semibold">TRIAL INSTANCE AUTHORIZED</span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">White-Glove Ticket Activated</h3>
                <p className="font-mono text-xs text-emerald-400 font-semibold">{successBooking.id}</p>
              </div>

              <div className="rounded bg-slate-900/80 p-4 border border-slate-800 text-left space-y-2 text-xs">
                <div className="flex justify-between border-b border-slate-950 pb-2">
                  <span className="text-slate-400 font-mono">Practitioner:</span>
                  <span className="text-white font-medium">{successBooking.practitionerName}</span>
                </div>
                <div className="flex justify-between border-b border-slate-950 pb-2">
                  <span className="text-slate-400 font-mono">Firm / Organization:</span>
                  <span className="text-white font-medium">{successBooking.firmName}</span>
                </div>
                <div className="flex justify-between border-b border-slate-950 pb-2">
                  <span className="text-slate-400 font-mono">Registered Email:</span>
                  <span className="text-white font-mono">{successBooking.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-mono">Volume Tier:</span>
                  <span className="text-white font-medium">{successBooking.volume} cases / mo</span>
                </div>
              </div>

              <div className="text-xs text-slate-300 leading-relaxed font-light">
                🎉 <strong className="text-white font-semibold">Success!</strong> Our Lead Litigation Concierge has received your request. An email containing your custom secure end-to-end encrypted upload portal link will be dispatched shortly to <span className="font-mono text-emerald-400">{successBooking.email}</span>.
              </div>

              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => setSuccessBooking(null)}
                  className="rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 px-4 py-2 text-xs font-semibold text-slate-300 transition-all"
                >
                  Book Another Trial Case
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Database Booking logs (Simulated Ledger) */}
      {adminBookings.length > 0 && (
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-6 space-y-3 font-mono text-xs">
          <div className="flex justify-between items-center">
            <span className="text-white font-bold flex items-center gap-1.5 uppercase">
              <FileCheck className="h-4 w-4 text-emerald-400" />
              Active Ledger Transactions (Database Log)
            </span>
            <button
              onClick={fetchBookings}
              className="text-slate-500 hover:text-white"
              title="Refresh ledger state"
            >
              <RefreshCw className="h-3 w-3" />
            </button>
          </div>
          <div className="overflow-x-auto rounded border border-slate-900 bg-[#0c0e12]/60">
            <table className="w-full text-left text-[10px]">
              <thead>
                <tr className="bg-slate-900 text-slate-400 border-b border-slate-900">
                  <th className="p-2.5">Ticket ID</th>
                  <th className="p-2.5">Practitioner</th>
                  <th className="p-2.5">Firm</th>
                  <th className="p-2.5">Email</th>
                  <th className="p-2.5">Volume Tier</th>
                  <th className="p-2.5">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900 text-slate-300">
                {adminBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-900/40">
                    <td className="p-2.5 font-bold text-emerald-400">{b.id}</td>
                    <td className="p-2.5">{b.practitionerName}</td>
                    <td className="p-2.5">{b.firmName}</td>
                    <td className="p-2.5 font-mono">{b.email}</td>
                    <td className="p-2.5">{b.volume} cases/mo</td>
                    <td className="p-2.5 text-slate-500">{new Date(b.timestamp).toLocaleTimeString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
