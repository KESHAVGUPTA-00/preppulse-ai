import React, { useMemo } from "react";
import {
  Award,
  Printer,
  ArrowLeft,
  Lock,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Calendar,
  TrendingUp,
  Layers,
  ExternalLink,
} from "lucide-react";

export default function Certificate({ user, avgScore, totalSessions, onBack }) {
  const isEligible = totalSessions >= 1 && avgScore >= 75;

  const certId = useMemo(() => {
    if (user?.uniqueId) return user.uniqueId;
    const base = (user?.email || "USER")
      .split("")
      .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    return `PP-2026-${String(1000 + (base % 9000))}`;
  }, [user]);

  const tier = useMemo(() => {
    if (avgScore >= 90) return { label: "ELITE DISTINCTION", color: "text-amber-300 border-amber-500/60 bg-amber-950/60" };
    if (avgScore >= 82) return { label: "HIGH DISTINCTION", color: "text-indigo-300 border-indigo-500/60 bg-indigo-950/60" };
    return { label: "VERIFIED READY", color: "text-emerald-300 border-emerald-500/60 bg-emerald-950/60" };
  }, [avgScore]);

  const issueDate = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const verifyUrl = `https://preppulse-ai.vercel.app/verify?id=${encodeURIComponent(
    certId
  )}&name=${encodeURIComponent(user?.name || "")}&score=${avgScore}`;

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(
    verifyUrl
  )}`;

  return (
    <div className="w-full max-w-5xl space-y-6 pb-12">
      {/* Top Action Bar (Hidden on Print) */}
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <button
          onClick={onBack}
          className="text-xs px-3.5 py-2 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 flex items-center gap-1.5 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
        </button>

        {isEligible && (
          <div className="flex items-center gap-2.5">
            <a
              href={verifyUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200 flex items-center gap-1.5 transition"
            >
              <ExternalLink className="w-3.5 h-3.5 text-indigo-400" /> Preview Verify Link
            </a>
            <button
              onClick={() => window.print()}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-sm font-bold text-slate-950 flex items-center gap-2 shadow-lg shadow-amber-500/20 transition"
            >
              <Printer className="w-4 h-4" /> Print / Save as PDF
            </button>
          </div>
        )}
      </div>

      {/* LOCKED STATE */}
      {!isEligible ? (
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-10 text-center space-y-4 shadow-xl">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-400">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-white">Certificate Locked</h2>
          <p className="text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
            Complete at least <strong className="text-slate-200">1 evaluated session</strong> with an{" "}
            <strong className="text-slate-200">Average Score of 75/100 or higher</strong> to unlock your official high-resolution Certificate of Placement Readiness.
          </p>
          <div className="inline-flex items-center gap-4 px-5 py-2.5 rounded-full bg-slate-950 border border-slate-800 text-xs text-indigo-300">
            <span>Sessions: <strong>{totalSessions}</strong></span>
            <span className="text-slate-700">|</span>
            <span>Average Score: <strong>{avgScore}/100</strong></span>
            <span className="text-slate-700">|</span>
            <span>Target: <strong>75+</strong></span>
          </div>
        </div>
      ) : (
        /* HIGH-END CERTIFICATE CANVAS */
        <div className="relative overflow-hidden rounded-[2rem] p-[3px] bg-gradient-to-br from-amber-300 via-amber-600/60 to-indigo-500 shadow-2xl shadow-indigo-950/60 print:shadow-none print:rounded-none">
          <div className="relative bg-slate-950 rounded-[1.85rem] p-8 sm:p-12 overflow-hidden">
            {/* Ambient Glow Effects */}
            <div className="absolute -top-24 -left-24 w-72 h-72 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

            {/* Subtle Corner Brackets */}
            <div className="absolute top-5 left-5 w-10 h-10 border-t-2 border-l-2 border-amber-400/70 rounded-tl-xl" />
            <div className="absolute top-5 right-5 w-10 h-10 border-t-2 border-r-2 border-amber-400/70 rounded-tr-xl" />
            <div className="absolute bottom-5 left-5 w-10 h-10 border-b-2 border-l-2 border-amber-400/70 rounded-bl-xl" />
            <div className="absolute bottom-5 right-5 w-10 h-10 border-b-2 border-r-2 border-amber-400/70 rounded-br-xl" />

            {/* Inner Content */}
            <div className="relative z-10 flex flex-col items-center text-center space-y-6">
              {/* Top Brand Row */}
              <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 border-b border-slate-800/80 pb-5">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shadow-lg shadow-indigo-600/30">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-base font-extrabold tracking-tight text-white leading-none">
                      PrepPulse <span className="text-indigo-400">AI</span>
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400 mt-1">
                      Placement Excellence Program
                    </p>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-bold tracking-wider border ${tier.color}`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {tier.label}
                </span>
              </div>

              {/* Award Seal + Title */}
              <div className="space-y-2 pt-2">
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-amber-300 via-amber-500 to-yellow-600 p-[2px] shadow-lg shadow-amber-500/30">
                  <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center">
                    <Award className="w-8 h-8 text-amber-400" />
                  </div>
                </div>
                <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-amber-400">
                  Certificate of Achievement
                </p>
                <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                  Placement Readiness
                </h1>
              </div>

              {/* Recipient Section */}
              <div className="space-y-1.5 py-2">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  This credential is proudly awarded to
                </p>
                <p className="text-3xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-amber-200 pb-2 border-b border-amber-500/40 inline-block px-6 sm:px-10">
                  {user?.name}
                </p>
                {(user?.college || user?.branch) && (
                  <p className="text-xs sm:text-sm text-slate-300 font-medium pt-1">
                    {[user?.college, user?.branch].filter(Boolean).join(" • ")}
                  </p>
                )}
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                For successfully demonstrating strong technical competence, problem-solving consistency, and interview preparedness across AI Mock Interviews, DSA Coding Rounds, ATS Resume Analysis, and Core CS assessments on PrepPulse AI.
              </p>

              {/* Performance Metrics Strip */}
              <div className="w-full max-w-2xl grid grid-cols-3 gap-3 pt-1">
                <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5">
                  <p className="text-[10px] uppercase tracking-wider text-slate-400 flex items-center justify-center gap-1">
                    <TrendingUp className="w-3 h-3 text-emerald-400" /> Avg Score
                  </p>
                  <p className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                    {avgScore}<span className="text-xs text-slate-400 font-medium">/100</span>
                  </p>
                </div>
                <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5">
                  <p className="text-[10px] uppercase tracking-wider text-slate-400 flex items-center justify-center gap-1">
                    <Layers className="w-3 h-3 text-indigo-400" /> Sessions
                  </p>
                  <p className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                    {totalSessions}
                  </p>
                </div>
                <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5">
                  <p className="text-[10px] uppercase tracking-wider text-slate-400 flex items-center justify-center gap-1">
                    <Calendar className="w-3 h-3 text-amber-400" /> Issued On
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-white mt-2">
                    {issueDate}
                  </p>
                </div>
              </div>

              {/* Footer: Signature + QR Verification + ID */}
              <div className="w-full pt-6 mt-2 border-t border-slate-800/90 flex flex-col sm:flex-row items-center justify-between gap-6">
                {/* Signature */}
                <div className="text-center sm:text-left space-y-1">
                  <p className="font-serif italic text-xl text-amber-200 tracking-wide">
                    Keshav Gupta
                  </p>
                  <div className="w-40 h-px bg-slate-700 mx-auto sm:mx-0" />
                  <p className="text-xs font-bold text-white">Keshav Gupta</p>
                  <p className="text-[10px] text-slate-400">
                    Creator & Lead Developer, PrepPulse AI
                  </p>
                </div>

                {/* Verified QR Box with Unique ID below QR */}
                <div className="flex flex-col items-center gap-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-3">
                  <div className="bg-white p-1.5 rounded-xl shrink-0">
                    <img
                      src={qrUrl}
                      alt="Verify Certificate QR Code"
                      className="w-16 h-16 sm:w-20 sm:h-20"
                    />
                  </div>
                  <p className="font-mono text-[11px] font-bold text-indigo-300 bg-indigo-950/70 border border-indigo-800/60 px-2.5 py-0.5 rounded-md">
                    ID: {certId}
                  </p>
                  <p className="text-[10px] font-semibold text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Digitally Verified
                  </p>
                </div>

                {/* Certificate ID */}
                <div className="text-center sm:text-right space-y-1">
                  <p className="text-[10px] uppercase tracking-widest text-slate-500">
                    Credential ID
                  </p>
                  <p className="font-mono text-sm font-bold text-indigo-300 bg-indigo-950/60 border border-indigo-800/60 px-3 py-1 rounded-lg">
                    {certId}
                  </p>
                  <p className="text-[10px] text-slate-500">
                    preppulse-ai.vercel.app
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}