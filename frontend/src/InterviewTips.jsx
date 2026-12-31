import React from "react";
import { ArrowLeft, UserCheck, Shirt, Armchair, Trophy, CheckCircle2, Sparkles } from "lucide-react";

export default function InterviewTips({ onBack }) {
  return (
    <div className="w-full max-w-5xl space-y-6 pb-12">
      <button
        onClick={onBack}
        className="text-xs px-3 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 flex items-center gap-1.5 transition"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
      </button>

      {/* HERO BANNER WITH inter5.jpg */}
      <div
        className="relative overflow-hidden rounded-3xl border border-indigo-700/50 p-8 sm:p-10 shadow-2xl bg-cover bg-center"
        style={{ backgroundImage: "url('/inter5.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/55" />
        <div className="relative z-10 space-y-2 max-w-2xl">
          <h2 className="text-3xl font-bold text-white flex items-center gap-2.5">
            <UserCheck className="w-7 h-7 text-indigo-400" />
            Placement Interview & Grooming Playbook
          </h2>
          <p className="text-sm text-slate-200 leading-relaxed">
            A-to-Z guide covering dress code (boys & girls), room entry, body language, posture, and topper strategies to crack placements.
          </p>
        </div>
      </div>

      {/* DRESS CODE SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Boys Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-lg font-bold text-sky-300 flex items-center gap-2">
            <Shirt className="w-5 h-5" /> Dress Code — Boys
          </h3>
          <div className="grid grid-cols-2 gap-2.5">
            <img
              src="/inter1.jpg"
              alt="Men formal suit interview look"
              className="w-full h-44 object-cover object-top rounded-xl border border-slate-700"
            />
            <img
              src="/inter7.jpg"
              alt="Formal blazer and tie detail"
              className="w-full h-44 object-cover object-top rounded-xl border border-slate-700"
            />
          </div>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              Crisp light-colored formal shirt (white, sky blue, pastel) neatly tucked in.
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              Dark formal trousers (black, navy blue, or charcoal grey).
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              Polished black/brown leather shoes with matching belt & dark socks.
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              Clean shave or neatly trimmed beard, combed hair, mild perfume (avoid strong deo).
            </li>
          </ul>
        </div>

        {/* Girls Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h3 className="text-lg font-bold text-pink-300 flex items-center gap-2">
            <Shirt className="w-5 h-5" /> Dress Code — Girls
          </h3>
          <div className="grid grid-cols-2 gap-2.5">
            <img
              src="/inter3.jpg"
              alt="Women formal black blazer look"
              className="w-full h-44 object-cover object-top rounded-xl border border-slate-700"
            />
            <img
              src="/inter4.jpg"
              alt="Women navy blazer and neat hair look"
              className="w-full h-44 object-cover object-top rounded-xl border border-slate-700"
            />
          </div>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              Formal shirt & dark trousers, blazer, or simple solid-color kurti/salwar suit.
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              Minimal accessories (small studs, watch) and neutral/closed-toe footwear.
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              Hair neatly tied or well-styled away from the face.
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              Light, natural grooming; carry a clean folder with 2–3 printed resume copies.
            </li>
          </ul>
        </div>
      </div>

      {/* ENTRY, HANDSHAKE & SITTING POSTURE (WITH inter2.jpg) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-amber-300 flex items-center gap-2">
          <Armchair className="w-5 h-5" /> Entry, Handshake & Sitting Posture
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-5">
            <img
              src="/inter2.jpg"
              alt="Ideal interview sitting posture and eye contact"
              className="w-full h-56 object-cover rounded-xl border border-slate-700"
            />
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
              <p className="font-semibold text-white">1. Entering the Room</p>
              <p className="text-slate-400">
                Knock gently, ask <em>"May I come in, Sir/Ma'am?"</em>, smile softly, and close the door quietly without turning your back abruptly.
              </p>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
              <p className="font-semibold text-white">2. Greeting & Sitting</p>
              <p className="text-slate-400">
                Greet politely (<em>Good Morning/Afternoon</em>). Offer a firm handshake only if initiated. Wait until asked to sit, then say <em>"Thank you."</em>
              </p>
            </div>
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
              <p className="font-semibold text-white">3. Body Language</p>
              <p className="text-slate-400">
                Sit upright (no slouching), keep hands relaxed on your lap or desk, maintain steady eye contact, and avoid shaking legs or tapping pens.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* OUTFIT GUIDE INFOGRAPHIC (inter6.jpg) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-indigo-300 flex items-center gap-2">
            <Sparkles className="w-5 h-5" /> Outfit Reference: Interview vs Casual
          </h3>
          <p className="text-xs text-slate-400">
            Always stick to the <strong className="text-white">Job Interview</strong> style (top-left) for campus placement drives, and avoid casual weekend attire.
          </p>
        </div>
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3 flex justify-center">
          <img
            src="/inter6.jpg"
            alt="The right outfit for every occasion guide"
            className="w-full max-w-2xl rounded-xl object-contain"
          />
        </div>
      </div>

      {/* TOPPER STRATEGIES */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
        <h3 className="text-lg font-bold text-emerald-300 flex items-center gap-2">
          <Trophy className="w-5 h-5" /> Topper Strategies to Crack Interviews
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
            <p className="font-semibold text-white">Service-Based (TCS, Infosys, Wipro)</p>
            <p className="text-slate-400">
              Focus on Aptitude, SQL basics, OOPs pillars, 1 strong project you can explain end-to-end, and clear communication with a positive attitude.
            </p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
            <p className="font-semibold text-white">Product-Based (Amazon, Microsoft, Google)</p>
            <p className="text-slate-400">
              Think out loud! Start with brute force, analyze Time/Space complexity, then optimize. Know your DSA patterns (Binary Search, DP, Graphs, Trees) cold.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}