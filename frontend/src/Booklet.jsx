import React from "react";
import {
  BookOpen,
  Printer,
  ShieldAlert,
  Cpu,
  Mic,
  Code2,
  FileText,
  TrendingUp,
  Sparkles,
  Lock,
  CheckCircle2,
  HelpCircle,
  Mail,
  ArrowLeft,
  ArrowRight,
  Layers,
} from "lucide-react";

export default function Booklet({ onBack }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full max-w-5xl space-y-8 pb-16">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <button
          onClick={onBack}
          className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-sm text-slate-300 flex items-center gap-2 transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </button>
        <button
          onClick={handlePrint}
          className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-sm font-semibold text-white flex items-center gap-2 transition shadow-lg shadow-indigo-900/30"
        >
          <Printer className="w-4 h-4" /> Print / Save as PDF Booklet
        </button>
      </div>

{/* COVER PAGE (Section 1) */}
      <div
        className="relative overflow-hidden border border-indigo-700/50 rounded-3xl p-10 text-center space-y-5 shadow-2xl bg-cover bg-center"
        style={{ backgroundImage: "url('/ai-panel.jpg')" }}
      >
        {/* Dark Overlay taaki text crisp aur readable rahe */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/80 to-slate-950/90" />

        <div className="relative z-10 space-y-5">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase px-4 py-1.5 rounded-full bg-indigo-950/90 text-indigo-300 border border-indigo-700">
            <BookOpen className="w-4 h-4" /> Official Platform Handbook • Edition 2026
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            PrepPulse <span className="text-indigo-400">AI</span>
          </h1>
          <p className="text-lg text-slate-200 max-w-2xl mx-auto">
            The Complete 360° Campus Placement Preparation Manual — Architecture, Workflows, AI Evaluation Rubrics, User Guide & Legal Framework.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2 text-xs text-slate-200">
            <span className="px-3 py-1 rounded-full bg-slate-900/80 border border-slate-700">AI Mock Interviews</span>
            <span className="px-3 py-1 rounded-full bg-slate-900/80 border border-slate-700">DSA Coding IDE</span>
            <span className="px-3 py-1 rounded-full bg-slate-900/80 border border-slate-700">ATS Resume Analyzer</span>
            <span className="px-3 py-1 rounded-full bg-slate-900/80 border border-slate-700">Core CS & Aptitude</span>
            <span className="px-3 py-1 rounded-full bg-slate-900/80 border border-slate-700">Analytics & Certification</span>
          </div>
        </div>
      </div>

      {/* TABLE OF CONTENTS (Section 2) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h2 className="text-xl font-bold text-indigo-300 flex items-center gap-2">
          <Layers className="w-5 h-5" /> Table of Contents
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs text-slate-300">
          {[
            "1. Platform Cover & Overview",
            "2. Vision & Mission",
            "3. Who Should Use PrepPulse AI",
            "4. System Architecture Diagram",
            "5. End-to-End User Workflow",
            "6. Authentication & Profile Setup",
            "7. AI Mock Interview Guide",
            "8. Voice & Webcam Engine",
            "9. Coding Round IDE Guide",
            "10. Full DSA vs Topic-wise Mode",
            "11. AI Code Evaluation Rubric",
            "12. ATS Resume Checker & Tips",
            "13. Built-in ATS Resume Template",
            "14. Placement 360° Premium Track",
            "15. Admin Approval Workflow Diagram",
            "16. Aptitude & Core CS Quiz Hub",
            "17. Analytics Graph & CSV Export",
            "18. Achievement Certificate Criteria",
            "19. FAQs & Troubleshooting",
            "20. Copyright, Legal & Creator",
          ].map((item, i) => (
            <div key={i} className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2">
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* SECTIONS 2–3: VISION & AUDIENCE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
          <h3 className="text-lg font-bold text-white">2. Vision & Mission</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Campus placements often fail not due to lack of talent, but due to lack of structured practice across interviews, coding rounds, aptitude, and ATS-friendly resumes. <strong>PrepPulse AI</strong> unifies every stage of technical hiring inside a single intelligent workspace so students can practice realistically, measure weak areas visually, and build real interview confidence.
          </p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
          <h3 className="text-lg font-bold text-white">3. Who Should Use This Platform</h3>
          <ul className="list-disc list-inside text-sm text-slate-300 space-y-1.5">
            <li>B.Tech / BCA / MCA / CS students preparing for internships & placements.</li>
            <li>Candidates targeting SDE, Frontend, Backend, Full Stack, or Data Analyst roles.</li>
            <li>Self-learners who want instant AI feedback on DSA code and communication.</li>
            <li>Job seekers looking to optimize resumes for Applicant Tracking Systems (ATS).</li>
          </ul>
        </div>
      </div>

      {/* SECTION 4: SYSTEM ARCHITECTURE DIAGRAM */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h3 className="text-xl font-bold text-emerald-300 flex items-center gap-2">
          <Cpu className="w-5 h-5" /> 4. System Architecture Diagram
        </h3>
        <p className="text-xs text-slate-400">
          High-level data flow between the candidate browser, React frontend, Node.js/Express backend, Gemini AI engine, and Nodemailer approval service.
        </p>
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col lg:flex-row items-center justify-between gap-4 text-center text-xs">
          <div className="bg-slate-900 border border-indigo-700 rounded-xl p-4 w-full lg:w-44 space-y-1">
            <p className="font-bold text-indigo-300">Frontend (React)</p>
            <p className="text-slate-400">Vite + Tailwind UI</p>
            <p className="text-slate-500">Web Speech & Webcam API</p>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-500 rotate-90 lg:rotate-0 shrink-0" />
          <div className="bg-slate-900 border border-emerald-700 rounded-xl p-4 w-full lg:w-48 space-y-1">
            <p className="font-bold text-emerald-300">Backend (Node + Express)</p>
            <p className="text-slate-400">REST APIs & JSON Parser</p>
            <p className="text-slate-500">Rate Limiting & Auth State</p>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-500 rotate-90 lg:rotate-0 shrink-0" />
          <div className="flex flex-col gap-3 w-full lg:w-48">
            <div className="bg-slate-900 border border-violet-700 rounded-xl p-3">
              <p className="font-bold text-violet-300">Google Gemini AI</p>
              <p className="text-slate-400">Questions, Code & ATS Review</p>
            </div>
            <div className="bg-slate-900 border border-amber-700 rounded-xl p-3">
              <p className="font-bold text-amber-300">Nodemailer (SMTP)</p>
              <p className="text-slate-400">Admin Email Approval Links</p>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 5: END-TO-END WORKFLOW DIAGRAM */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h3 className="text-xl font-bold text-sky-300">5. End-to-End Preparation Workflow</h3>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-center text-xs">
          {[
            { step: "Step 1", title: "Sign Up / Login", desc: "Create profile & set target role." },
            { step: "Step 2", title: "Pick Track", desc: "Interview, Coding, ATS or 360°." },
            { step: "Step 3", title: "AI Simulation", desc: "Live voice, code editor or quiz." },
            { step: "Step 4", title: "Instant Report", desc: "Scores, edge cases & analytics." },
            { step: "Step 5", title: "Get Certified", desc: "Export CSV & earn certificate." },
          ].map((s, i) => (
            <div key={i} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1">
              <span className="text-[10px] font-bold uppercase text-sky-400">{s.step}</span>
              <p className="font-semibold text-white">{s.title}</p>
              <p className="text-slate-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* SECTIONS 6–8: AUTH, INTERVIEW, VOICE */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
        <h3 className="text-xl font-bold text-indigo-300 flex items-center gap-2">
          <Mic className="w-5 h-5" /> 6–8. Authentication, AI Mock Interview & Voice Engine
        </h3>
        <img
          src="/ai-interview.jpg"
          alt="AI Mock Interview"
          className="w-full h-56 object-cover rounded-xl border border-slate-800"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-300 leading-relaxed">
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1.5">
            <p className="font-bold text-white text-sm">6. Auth & Profile</p>
            <p>All platform features are locked behind the authentication gate. Once logged in, candidates can update their Full Name, College, Branch, Target Role, and Password anytime from the Profile page.</p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1.5">
            <p className="font-bold text-white text-sm">7. Mock Interview Flow</p>
            <p>Each session runs 5 adaptive questions tailored to role, difficulty (Easy/Medium/Hard), and type (Technical/HR/Mixed). Afterward, the AI generates an Overall Score, Technical Score, Communication Score, and better sample answers.</p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-1.5">
            <p className="font-bold text-white text-sm">8. Voice & Webcam Privacy</p>
            <p>Supports English & Hindi via Web Speech API (Speech-to-Text & Text-to-Speech) with Male/Female interviewer personas. Webcam preview runs strictly inside your browser; zero video data is uploaded to any server.</p>
          </div>
        </div>
      </div>

      {/* SECTIONS 9–11: CODING ROUND */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
        <h3 className="text-xl font-bold text-emerald-300 flex items-center gap-2">
          <Code2 className="w-5 h-5" /> 9–11. Coding Round IDE, DSA Modes & Evaluation Rubric
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
            <p className="font-bold text-white text-sm">Full DSA (Mixed) vs Topic-wise</p>
            <p><strong>Full DSA (Mixed):</strong> Picks a random high-probability placement problem across all major patterns (similar to real online assessments).</p>
            <p><strong>Topic-wise Mode:</strong> Focus exclusively on Arrays, Strings, Binary Search, Two Pointers, Sliding Window, Hashing, Linked List, Stack/Queue, Recursion, Trees, Graphs, Heaps, or DP.</p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
            <p className="font-bold text-white text-sm">AI Code Evaluation Rubric</p>
            <ul className="list-disc list-inside space-y-1 text-slate-400">
              <li><strong className="text-slate-200">Correctness & Logic:</strong> Checks algorithm validity on standard cases.</li>
              <li><strong className="text-slate-200">Edge Cases:</strong> Empty inputs, duplicates, overflows, and boundaries.</li>
              <li><strong className="text-slate-200">Complexity:</strong> Big-O Time and Space complexity estimation.</li>
              <li><strong className="text-slate-200">Optimal Approach:</strong> Suggests the best-known placement pattern.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* SECTIONS 12–13: RESUME ATS */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h3 className="text-xl font-bold text-violet-300 flex items-center gap-2">
          <FileText className="w-5 h-5" /> 12–13. ATS Resume Checker & Ready Template
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed">
          Modern companies screen resumes using Applicant Tracking Systems (ATS) before a human recruiter reads them. Paste your resume text and pick your target role to receive an <strong>ATS Compatibility Score (0–100)</strong>, matched keywords, missing keywords, and specific formatting suggestions. You can also copy or download the built-in single-column, ATS-safe resume template.
        </p>
      </div>

      {/* SECTIONS 14–16: PREMIUM TRACK & APPROVAL DIAGRAM */}
      <div className="bg-slate-900 border border-amber-800/50 rounded-2xl p-6 space-y-5">
        <h3 className="text-xl font-bold text-amber-300 flex items-center gap-2">
          <Sparkles className="w-5 h-5" /> 14–16. Placement 360° Premium Track & Approval Flow
        </h3>
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-center text-xs">
          <div className="bg-slate-900 border border-slate-700 rounded-lg p-3 w-full sm:w-40">
            <p className="font-bold text-white">1. User Submits</p>
            <p className="text-slate-400">Name, Email, College</p>
          </div>
          <ArrowRight className="w-4 h-4 text-amber-400 rotate-90 sm:rotate-0 shrink-0" />
          <div className="bg-slate-900 border border-amber-700 rounded-lg p-3 w-full sm:w-44">
            <p className="font-bold text-amber-300">2. Rate-Limit Guard</p>
            <p className="text-slate-400">1 Pending Request / Email</p>
          </div>
          <ArrowRight className="w-4 h-4 text-amber-400 rotate-90 sm:rotate-0 shrink-0" />
          <div className="bg-slate-900 border border-sky-700 rounded-lg p-3 w-full sm:w-44">
            <p className="font-bold text-sky-300">3. Admin Email</p>
            <p className="text-slate-400">Approve / Reject Action</p>
          </div>
          <ArrowRight className="w-4 h-4 text-emerald-400 rotate-90 sm:rotate-0 shrink-0" />
          <div className="bg-slate-900 border border-emerald-700 rounded-lg p-3 w-full sm:w-40">
            <p className="font-bold text-emerald-300">4. Hub Unlocked</p>
            <p className="text-slate-400">OS, CN, DBMS, OOP & Apti</p>
          </div>
        </div>
      </div>

      {/* SECTIONS 17–18: ANALYTICS & CERTIFICATE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-2">
          <h3 className="text-lg font-bold text-sky-300 flex items-center gap-2">
            <TrendingUp className="w-5 h-5" /> 17. Analytics Graph & CSV Sheet
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Every completed Mock Interview, Coding Round, ATS Check, and Core CS Quiz is automatically recorded with timestamp and verdict. View your last 10 sessions as a color-coded bar chart and export the complete analysis sheet as a CSV file for Excel or Google Sheets.
          </p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-2">
          <h3 className="text-lg font-bold text-amber-300 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" /> 18. Achievement Certificate
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Candidates who achieve an <strong>Average Score ≥ 75/100</strong> unlock a printable <strong>Certificate of Placement Readiness</strong> featuring their name, cumulative score, date of achievement, and official PrepPulse AI verification badge.
          </p>
        </div>
      </div>

      {/* SECTION 19: FAQ & TROUBLESHOOTING */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-indigo-400" /> 19. Frequently Asked Questions
        </h3>
        <div className="space-y-2.5 text-xs text-slate-300">
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
            <p className="font-semibold text-white">Q: Why does "Failed to fetch" appear?</p>
            <p className="text-slate-400 mt-0.5">Ensure the Node.js backend server is running on port 5000 (`npx nodemon server.js` inside `/backend`).</p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
            <p className="font-semibold text-white">Q: Which browser works best for voice interviews?</p>
            <p className="text-slate-400 mt-0.5">Google Chrome or Microsoft Edge provide the most reliable SpeechRecognition and SpeechSynthesis support.</p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
            <p className="font-semibold text-white">Q: Why can't I submit another premium request?</p>
            <p className="text-slate-400 mt-0.5">To prevent spam, only one pending request is permitted per email address until approved or rejected by the admin.</p>
          </div>
        </div>
      </div>

      {/* SECTION 20: COPYRIGHT, LEGAL WARNING & BRIEF CREATOR */}
      <div className="bg-rose-950/30 border border-rose-800/70 rounded-2xl p-6 space-y-4">
        <h3 className="text-lg font-bold text-rose-400 flex items-center gap-2">
          <ShieldAlert className="w-5 h-5" /> 20. Copyright Notice, Legal Warning & Creator
        </h3>
        <p className="text-xs text-rose-100/90 leading-relaxed">
          © 2026 <strong>PrepPulse AI</strong>. All source code, UI/UX layouts, architecture, AI prompt systems, diagrams, documentation, and branding are protected intellectual property.
        </p>
        <p className="text-xs text-rose-200/80 leading-relaxed">
          <strong>Strict Legal Warning:</strong> Unauthorized copying, cloning, redistribution, resale, or commercial misuse of this application—in whole or in part—without prior written permission is strictly prohibited. Any infringement may result in legal action, DMCA takedowns, and civil or criminal penalties under applicable intellectual property laws, including the <strong>Indian Copyright Act, 1957</strong>.
        </p>
        <div className="pt-3 border-t border-rose-900/60 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
          <p>
            Developed by <strong className="text-white">Keshav Gupta</strong> • B.Tech (Data Science), SKIT Jaipur
          </p>
          <a
            href="mailto:keshav45600@gmail.com"
            className="inline-flex items-center gap-1.5 text-sky-400 hover:underline"
          >
            <Mail className="w-3.5 h-3.5" /> keshav45600@gmail.com
          </a>
        </div>
      </div>
    </div>
  );
}