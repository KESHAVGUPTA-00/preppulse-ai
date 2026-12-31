import React from "react";
import {
    BrainCircuit,
    Mic,
    Code2,
    FileText,
    TrendingUp,
    Award,
    Sparkles,
    CheckCircle2,
    ShieldAlert,
} from "lucide-react";

export default function LandingAuth({
    authMode,
    setAuthMode,
    authForm,
    setAuthForm,
    authError,
    setAuthError,
    handleAuthSubmit,
}) {
    const features = [
        {
            icon: Mic,
            title: "AI Mock Interviews",
            desc: "Voice & webcam practice in English/Hindi with real-time scoring.",
            color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
        },
        {
            icon: Code2,
            title: "DSA Coding IDE",
            desc: "Full DSA Mix or topic-wise problems in C++, JS & Python.",
            color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
        },
        {
            icon: FileText,
            title: "ATS Resume Checker",
            desc: "Instant ATS score, missing keywords & clean template.",
            color: "text-violet-400 bg-violet-500/10 border-violet-500/20",
        },
        {
            icon: TrendingUp,
            title: "Analytics & Certificate",
            desc: "Track progress visually, export CSV & earn readiness badge.",
            color: "text-sky-400 bg-sky-500/10 border-sky-500/20",
        },
    ];

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500/30">
            {/* Background Glow */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
                <div className="absolute top-1/3 -right-40 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl" />
            </div>

            {/* Navbar */}
            <nav className="relative z-10 w-full max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                    <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-600/30">
                        <BrainCircuit className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xl font-bold tracking-tight">
                        PrepPulse <span className="text-indigo-400">AI</span>
                    </span>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 bg-slate-900/80 border border-slate-800 px-3 py-1.5 rounded-full">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>360° Campus Placement Platform</span>
                </div>
            </nav>

            {/* Hero + Auth Split Section */}
            <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-6 py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                {/* LEFT: Pitch & Features */}
                <div className="lg:col-span-7 space-y-6">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full bg-indigo-950/80 text-indigo-300 border border-indigo-700/60">
                        <Award className="w-3.5 h-3.5" /> Edition 2026 • Powered by Gemini AI
                    </div>

                    <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white">
                        Crack Your Dream Placement with{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400">
                            AI-Powered Prep
                        </span>
                    </h1>

                    <p className="text-base text-slate-400 max-w-xl leading-relaxed">
                        One unified platform for realistic AI mock interviews, DSA coding rounds, ATS resume optimization, Core CS & Aptitude tests, and visual readiness analytics.
                    </p>

                    {/* 4 Feature Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                        {features.map((f, i) => {
                            const Icon = f.icon;
                            return (
                                <div
                                    key={i}
                                    className="bg-slate-900/70 border border-slate-800/80 rounded-2xl p-4 flex items-start gap-3 hover:border-slate-700 transition"
                                >
                                    <div className={`p-2 rounded-xl border shrink-0 ${f.color}`}>
                                        <Icon className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-semibold text-white">{f.title}</h3>
                                        <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{f.desc}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Trust Bar */}
                    <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-slate-400">
                        <span className="flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> English & Hindi Voice
                        </span>
                        <span className="flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Instant Complexity Review
                        </span>
                        <span className="flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Downloadable PDF Certificate
                        </span>
                    </div>
                </div>

                {/* RIGHT: Login / Signup Card */}
                <div className="lg:col-span-5">
                    <div className="w-full max-w-md mx-auto bg-slate-900/90 backdrop-blur border border-slate-800 rounded-2xl p-8 shadow-2xl">
                        <h2 className="text-2xl font-bold text-white text-center mb-1">
                            {authMode === "login" ? "Welcome Back" : "Create Account"}
                        </h2>
                        <p className="text-slate-400 text-xs text-center mb-6">
                            {authMode === "login"
                                ? "Sign in to access your dashboard, IDE & analytics."
                                : "Sign up free to start your placement journey."}
                        </p>

                        {authError && (
                            <div className="mb-4 p-3 rounded-xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs">
                                {authError}
                            </div>
                        )}

                        <form onSubmit={handleAuthSubmit} className="space-y-4">
                            {authMode === "signup" && (
                                <div>
                                    <label className="block text-xs text-slate-300 mb-1.5">Full Name</label>
                                    <input
                                        type="text"
                                        value={authForm.name}
                                        onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                                        placeholder="Enter your full name"
                                        className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                                    />
                                </div>
                            )}
                            <div>
                                <label className="block text-xs text-slate-300 mb-1.5">Email Address</label>
                                <input
                                    type="email"
                                    value={authForm.email}
                                    onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                                    placeholder="you@example.com"
                                    required
                                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                                />
                            </div>
                            <div>
                                <label className="block text-xs text-slate-300 mb-1.5">Password</label>
                                <input
                                    type="password"
                                    value={authForm.password}
                                    onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                                    placeholder="Enter password"
                                    required
                                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-indigo-500"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-indigo-600 hover:bg-indigo-500 transition text-white font-semibold py-3 rounded-xl text-sm shadow-lg shadow-indigo-600/25 mt-2"
                            >
                                {authMode === "login" ? "Sign In" : "Create Free Account"}
                            </button>
                        </form>

                        <p className="text-center text-xs text-slate-400 mt-6">
                            {authMode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
                            <button
                                onClick={() => {
                                    setAuthMode(authMode === "login" ? "signup" : "login");
                                    setAuthError("");
                                }}
                                className="text-indigo-400 hover:underline font-medium"
                            >
                                {authMode === "login" ? "Sign Up" : "Sign In"}
                            </button>
                        </p>
                    </div>
                </div>
            </main>

            {/* Compact Upcoming Teaser */}
            <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-4 text-center">
                <p className="inline-flex items-center gap-2 text-xs text-slate-400 bg-slate-900/70 border border-slate-800 px-4 py-1.5 rounded-full">
                    <span className="text-amber-300 font-semibold">Coming in Phase 2:</span>
                    1v1 Live Mock Battles • Company Tracks • AI Bullet Enhancer • Campus Leaderboards —{" "}
                    <span className="text-indigo-300">Sign in to explore</span>
                </p>
            </div>


            {/* Footer with Copyright Notice */}
            <footer className="relative z-10 w-full max-w-6xl mx-auto px-6 py-5 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
                <p className="flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    © 2026 <strong className="text-slate-200">PrepPulse AI</strong>. All rights reserved. Developed by{" "}
                    <strong className="text-slate-200">Keshav Gupta</strong> (B.Tech Data Science, SKIT Jaipur).
                </p>
                <a href="mailto:keshav45600@gmail.com" className="hover:text-indigo-400 transition">
                    keshav45600@gmail.com
                </a>
            </footer>
        </div>
    );
}