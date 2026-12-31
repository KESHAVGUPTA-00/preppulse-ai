import React, { useState, useRef, useEffect } from "react";
import Booklet from "./Booklet";
import Profile from "./Profile";
import Certificate from "./Certificate";
import LandingAuth from "./LandingAuth";
import InterviewTips from "./InterviewTips";
import ProfileSettings from "./ProfileSettings";
import {
  Mic,
  MicOff,
  Send,
  Volume2,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Loader2,
  BrainCircuit,
  LogOut,
  User,
  Video,
  VideoOff,
  Code2,
  FileText,
  Lock,
  ArrowLeft,
  Play,
  Copy,
  Download,
  TrendingUp,
  RefreshCw,
  BookOpen,
  ShieldAlert,
  Mail,
} from "lucide-react";

const API_BASE = import.meta.env.VITE_API_URL || "https://preppulse-ai-wpn8.onrender.com/api";

const ATS_TEMPLATE = `FULL NAME
City, State | Phone: +91-XXXXXXXXXX | Email: you@example.com
LinkedIn: linkedin.com/in/yourprofile | GitHub: github.com/yourusername

SUMMARY
Motivated Computer Science undergraduate with hands-on experience in Data Structures & Algorithms (C++), Full Stack Web Development (MERN), and building AI-integrated applications.

EDUCATION
B.Tech in Computer Science & Engineering | Your College Name | 2024 – 2028
CGPA: X.XX / 10

TECHNICAL SKILLS
Languages: C++, JavaScript (ES6+), SQL, Python
Frontend: React.js, HTML5, CSS3, Tailwind CSS
Backend & DB: Node.js, Express.js, MongoDB, MySQL
Tools: Git, GitHub, VS Code, Postman, Render, Vercel

PROJECTS
PrepPulse AI – Placement 360° & Mock Interview Simulator | React, Node.js, Express, Gemini API
- Built an AI-powered platform with voice/camera mock interviews, coding round IDE, and ATS resume analyzer.
- Implemented multi-language (English/Hindi) speech recognition, dynamic feedback scoring, and session history tracking.

ACHIEVEMENTS & CERTIFICATIONS
- Solved XXX+ DSA problems on LeetCode / GeeksforGeeks.
- Participated in [Hackathon Name] and built [Short Description].`;

export default function App() {
  // Auth state
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("preppulse_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [authMode, setAuthMode] = useState("login"); // login | signup
  const [authForm, setAuthForm] = useState({ name: "", email: "", password: "" });
  const [authError, setAuthError] = useState("");

  // Navigation / Mode state
  const [view, setView] = useState("dashboard"); // dashboard | interview | coding | history | resume | premium

  // Saved History state (per user email)
  const [records, setRecords] = useState(() => {
    const saved = localStorage.getItem("preppulse_records");
    return saved ? JSON.parse(saved) : [];
  });

  // --- INTERVIEW STATE ---
  const [step, setStep] = useState("setup"); // setup | interview | feedback
  const [role, setRole] = useState("SDE Intern");
  const [difficulty, setDifficulty] = useState("Medium");
  const [type, setType] = useState("Technical");
  const [language, setLanguage] = useState("English");
  const [voiceGender, setVoiceGender] = useState("Female");
  const [availableVoices, setAvailableVoices] = useState([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState("");
  const [history, setHistory] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState("");
  const [questionNumber, setQuestionNumber] = useState(1);
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [cameraOn, setCameraOn] = useState(false);
  const recognitionRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  // --- CODING ROUND STATE ---
  const [codingDifficulty, setCodingDifficulty] = useState("Easy");
  const [codingTopic, setCodingTopic] = useState("Full DSA (Mixed)");
  const [codingLang, setCodingLang] = useState("cpp");
  const [codingQuestion, setCodingQuestion] = useState(null);
  const [code, setCode] = useState("");
  const [codingLoading, setCodingLoading] = useState(false);
  const [codingResult, setCodingResult] = useState(null);

  // --- RESUME ATS STATE ---
  const [resumeRole, setResumeRole] = useState("SDE Intern");
  const [resumeText, setResumeText] = useState("");
  const [resumeLoading, setResumeLoading] = useState(false);
  const [resumeResult, setResumeResult] = useState(null);
  const [copiedTemplate, setCopiedTemplate] = useState(false);

  // --- PLACEMENT 360° PREMIUM & QUIZ STATE ---
  const [premiumStatus, setPremiumStatus] = useState("none"); // none | pending | approved | rejected
  const [premiumForm, setPremiumForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    college: "",
    targetRole: "SDE Intern",
  });
  const [premiumLoading, setPremiumLoading] = useState(false);
  const [premiumMsg, setPremiumMsg] = useState("");

  const [quizSubject, setQuizSubject] = useState("Operating Systems");
  const [quizDifficulty, setQuizDifficulty] = useState("Medium");
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizLoading, setQuizLoading] = useState(false);

  const interviewer =
    voiceGender === "Female"
      ? {
        name: "Sarah Mitchell",
        title: "Senior Technical Interviewer",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
      }
      : {
        name: "Alex Carter",
        title: "Senior Technical Interviewer",
        avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
      };

  const saveRecord = (newRecord) => {
    const entry = {
      id: Date.now(),
      userEmail: user?.email,
      date: new Date().toLocaleString(),
      ...newRecord,
    };
    const updated = [entry, ...records];
    setRecords(updated);
    localStorage.setItem("preppulse_records", JSON.stringify(updated));
  };

  // Sync premium status when user logs in or opens premium view
  const checkPremiumStatus = async (emailToCheck = user?.email) => {
    if (!emailToCheck) return;
    try {
      const res = await fetch(
        `${API_BASE}/premium/status?email=${encodeURIComponent(emailToCheck)}`
      );
      const data = await res.json();
      setPremiumStatus(data.status || "none");
    } catch {
      // ignore silently if server offline
    }
  };

  useEffect(() => {
    if (user?.email) {
      setPremiumForm((prev) => ({
        ...prev,
        name: user.name || prev.name,
        email: user.email || prev.email,
      }));
      checkPremiumStatus(user.email);
    }
  }, [user]);

  // Load browser voices
  useEffect(() => {
    const loadVoices = () => {
      if ("speechSynthesis" in window) {
        setAvailableVoices(window.speechSynthesis.getVoices());
      }
    };
    loadVoices();
    if ("speechSynthesis" in window) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  useEffect(() => {
    setSelectedVoiceURI("");
  }, [language]);

  // Auth handlers
  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthError("");
    const users = JSON.parse(localStorage.getItem("preppulse_users") || "[]");

    if (authMode === "signup") {
      if (!authForm.name.trim() || !authForm.email.trim() || !authForm.password.trim()) {
        setAuthError("All fields are required.");
        return;
      }
      if (users.find((u) => u.email === authForm.email.trim().toLowerCase())) {
        setAuthError("An account with this email already exists.");
        return;
      }
      const newUser = {
        name: authForm.name.trim(),
        email: authForm.email.trim().toLowerCase(),
        password: authForm.password,
      };
      users.push(newUser);
      localStorage.setItem("preppulse_users", JSON.stringify(users));
      localStorage.setItem("preppulse_user", JSON.stringify(newUser));
      setUser(newUser);
    } else {
      const found = users.find(
        (u) =>
          u.email === authForm.email.trim().toLowerCase() &&
          u.password === authForm.password
      );
      if (!found) {
        setAuthError("Invalid email or password.");
        return;
      }
      localStorage.setItem("preppulse_user", JSON.stringify(found));
      setUser(found);
    }
  };

  const handleUpdateUser = (updatedUser) => {
    const users = JSON.parse(localStorage.getItem("preppulse_users") || "[]");
    const updatedList = users.map((u) =>
      u.email === updatedUser.email ? updatedUser : u
    );
    localStorage.setItem("preppulse_users", JSON.stringify(updatedList));
    localStorage.setItem("preppulse_user", JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  const handleLogout = () => {
    stopCamera();
    localStorage.removeItem("preppulse_user");
    setUser(null);
    setView("dashboard");
    setStep("setup");
    setHistory([]);
    setCurrentQuestion("");
    setFeedback(null);
  };

  // Camera controls
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCameraOn(true);
    } catch {
      setCameraOn(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraOn(false);
  };

  useEffect(() => {
    if (cameraOn && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [cameraOn, step, view]);

  useEffect(() => {
    if (view !== "interview" || step !== "interview") {
      stopCamera();
    }
  }, [view, step]);

  // Text-to-Speech
  const speakText = (text) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const isHindi = language === "Hindi";
    utterance.lang = isHindi ? "hi-IN" : "en-US";

    let selectedVoice = selectedVoiceURI
      ? voices.find((v) => v.voiceURI === selectedVoiceURI)
      : null;

    if (!selectedVoice) {
      const langVoices = voices.filter((v) =>
        isHindi ? v.lang.toLowerCase().includes("hi") : v.lang.toLowerCase().startsWith("en")
      );
      const femaleKeywords = ["zira", "heera", "swara", "kalpana", "samantha", "aria", "female", "google हिन्दी"];
      const maleKeywords = ["david", "mark", "ravi", "madhur", "hemant", "daniel", "male"];
      const keywords = voiceGender === "Female" ? femaleKeywords : maleKeywords;
      selectedVoice =
        langVoices.find((v) => keywords.some((kw) => v.name.toLowerCase().includes(kw))) ||
        (voiceGender === "Female" && langVoices.length > 1 ? langVoices[1] : langVoices[0]);
    }

    if (selectedVoice) utterance.voice = selectedVoice;
    utterance.pitch = voiceGender === "Female" ? 1.2 : 0.8;
    utterance.rate = 0.98;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  // Speech-to-Text
  const toggleListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech Recognition API is not supported in this browser. Please use Google Chrome.");
      return;
    }
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = language === "Hindi" ? "hi-IN" : "en-US";
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.onresult = (event) => {
      let transcript = "";
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      setAnswer(transcript);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  };

  // Interview API calls
  const fetchQuestion = async (updatedHistory) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/interview/question`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role, difficulty, type, language, history: updatedHistory }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to fetch interview question.");
      setCurrentQuestion(data.question);
      setQuestionNumber(data.questionNumber);
      speakText(data.question);
    } catch (err) {
      alert(`Connection Error: ${err.message}`);
    }
    setLoading(false);
  };

  const startInterview = async () => {
    setHistory([]);
    setFeedback(null);
    setAnswer("");
    setStep("interview");
    await startCamera();
    await fetchQuestion([]);
  };

  const handleSubmitAnswer = async () => {
    if (!answer.trim()) return;
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
    const updatedHistory = [...history, { question: currentQuestion, answer: answer.trim() }];
    setHistory(updatedHistory);
    setAnswer("");

    if (updatedHistory.length >= 5) {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE}/interview/feedback`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ role, difficulty, type, language, history: updatedHistory }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Unable to generate feedback report.");
        setFeedback(data);
        setStep("feedback");
        saveRecord({
          mode: "Mock Interview",
          title: `${role} (${difficulty})`,
          score: data.overallScore,
          verdict: data.overallScore >= 70 ? "Ready" : "Needs Practice",
        });
      } catch (err) {
        alert(`Error: ${err.message}`);
      }
      setLoading(false);
    } else {
      await fetchQuestion(updatedHistory);
    }
  };

  // Coding Round API calls
  const generateCodingQuestion = async () => {
    setCodingLoading(true);
    setCodingResult(null);
    try {
      const res = await fetch(`${API_BASE}/coding/question`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ difficulty: codingDifficulty, topic: codingTopic }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate coding question.");
      setCodingQuestion(data);
      setCode(data.starterCode?.[codingLang] || "// Write your solution here");
    } catch (err) {
      alert(`Coding Error: ${err.message}`);
    }
    setCodingLoading(false);
  };

  const evaluateCode = async () => {
    if (!codingQuestion || !code.trim()) return;
    setCodingLoading(true);
    try {
      const res = await fetch(`${API_BASE}/coding/evaluate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: codingQuestion, language: codingLang, code }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to evaluate code.");
      setCodingResult(data);
      saveRecord({
        mode: "Coding Round",
        title: `${codingQuestion.title} (${codingQuestion.difficulty})`,
        score: data.score,
        verdict: data.verdict,
      });
    } catch (err) {
      alert(`Evaluation Error: ${err.message}`);
    }
    setCodingLoading(false);
  };

  // Resume ATS API call
  const analyzeResume = async () => {
    if (!resumeText.trim()) return;
    setResumeLoading(true);
    setResumeResult(null);
    try {
      const res = await fetch(`${API_BASE}/resume/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText, targetRole: resumeRole }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to analyze resume.");
      setResumeResult(data);
      saveRecord({
        mode: "ATS Resume Check",
        title: `${resumeRole}`,
        score: data.atsScore,
        verdict: data.verdict,
      });
    } catch (err) {
      alert(`Resume Error: ${err.message}`);
    }
    setResumeLoading(false);
  };

  // Placement 360° Premium request
  const submitPremiumRequest = async (e) => {
    e.preventDefault();
    setPremiumLoading(true);
    setPremiumMsg("");
    try {
      const res = await fetch(`${API_BASE}/premium/request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(premiumForm),
      });
      const data = await res.json();
      if (res.status === 429) {
        setPremiumStatus("pending");
        setPremiumMsg(data.message);
        setPremiumLoading(false);
        return;
      }
      if (!res.ok) throw new Error(data.error || "Failed to submit request.");
      setPremiumStatus(data.status || "pending");
      setPremiumMsg(data.message);
    } catch (err) {
      alert(`Request Error: ${err.message}`);
    }
    setPremiumLoading(false);
  };

  // Aptitude & Core CS Quiz calls
  const generateQuiz = async () => {
    setQuizLoading(true);
    setQuizQuestions([]);
    setQuizAnswers({});
    setQuizSubmitted(false);
    try {
      const res = await fetch(`${API_BASE}/quiz/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject: quizSubject, difficulty: quizDifficulty }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate quiz.");
      setQuizQuestions(data.questions || []);
    } catch (err) {
      alert(`Quiz Error: ${err.message}`);
    }
    setQuizLoading(false);
  };

  const submitQuiz = () => {
    if (quizQuestions.length === 0) return;
    const correctCount = quizQuestions.reduce(
      (acc, q, idx) => (quizAnswers[idx] === q.answerIndex ? acc + 1 : acc),
      0
    );
    const score = Math.round((correctCount / quizQuestions.length) * 100);
    setQuizSubmitted(true);
    saveRecord({
      mode: "Core CS / Aptitude",
      title: `${quizSubject} (${quizDifficulty})`,
      score,
      verdict: `${correctCount}/${quizQuestions.length} Correct`,
    });
  };

  const copyTemplate = () => {
    navigator.clipboard.writeText(ATS_TEMPLATE);
    setCopiedTemplate(true);
    setTimeout(() => setCopiedTemplate(false), 2000);
  };

  const downloadTemplate = () => {
    const blob = new Blob([ATS_TEMPLATE], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ATS_Ready_Resume_Template.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadAnalysisCSV = () => {
    if (userRecords.length === 0) return;
    const headers = ["Date", "Mode", "Topic / Role", "Score", "Verdict"];
    const rows = userRecords.map((r) => [
      `"${r.date}"`,
      `"${r.mode}"`,
      `"${r.title}"`,
      r.score,
      `"${r.verdict}"`,
    ]);
    const csvContent = [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `PrepPulse_Analysis_${user?.name || "Report"}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Analytics calculations
  const userRecords = records.filter((r) => r.userEmail === user?.email);
  const avgScore =
    userRecords.length > 0
      ? Math.round(userRecords.reduce((sum, r) => sum + Number(r.score || 0), 0) / userRecords.length)
      : 0;
  const bestScore =
    userRecords.length > 0
      ? Math.max(...userRecords.map((r) => Number(r.score || 0)))
      : 0;
  const chartData = [...userRecords].reverse().slice(-10);

  const filteredVoices = availableVoices.filter((v) =>
    language === "Hindi" ? v.lang.toLowerCase().includes("hi") : v.lang.toLowerCase().startsWith("en")
  );

  // SCREEN 0: LANDING PAGE + AUTH GATE
  if (!user) {
    return (
      <LandingAuth
        authMode={authMode}
        setAuthMode={setAuthMode}
        authForm={authForm}
        setAuthForm={setAuthForm}
        authError={authError}
        setAuthError={setAuthError}
        handleAuthSubmit={handleAuthSubmit}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center p-6 font-sans">
      {/* Header */}
      <header className="w-full max-w-6xl flex items-center justify-between mb-8 border-b border-slate-800 pb-4">
        <div
          onClick={() => {
            setView("dashboard");
            setStep("setup");
          }}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="bg-indigo-600 p-2 rounded-xl">
            <BrainCircuit className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">
            PrepPulse <span className="text-indigo-400">AI</span>
          </h1>
        </div>
        <div className="flex items-center gap-3">
          {view !== "dashboard" && (
            <button
              onClick={() => {
                setView("dashboard");
                setStep("setup");
              }}
              className="text-xs px-3 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 flex items-center gap-1 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Dashboard
            </button>
          )}

          <button
            onClick={() => setView("profile")}
            className="text-xs px-3 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 flex items-center gap-1.5 transition"
            title="Edit Profile"
          >
            <User className="w-3.5 h-3.5 text-indigo-400" />
            {user.name}
          </button>

          <button
            onClick={() => setView("certificate")}
            className="text-xs px-3 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-amber-800/70 text-amber-300 flex items-center gap-1 transition"
          >
            Certificate
          </button>

          <button
            onClick={() => setView("tips")}
            className="text-xs px-3 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-emerald-800/70 text-emerald-300 transition"
          >
            Interview Tips
          </button>
          <button
            onClick={() => {
              setView("booklet");
              setStep("setup");
            }}
            className="text-xs px-3 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-indigo-300 flex items-center gap-1.5 transition"
          >
            <BookOpen className="w-3.5 h-3.5" /> User Guide
          </button>



          <button
            onClick={handleLogout}
            className="text-xs px-3 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-rose-400 flex items-center gap-1 transition"
          >
            <LogOut className="w-3.5 h-3.5" /> Logout
          </button>
        </div>
      </header>

      {/* DASHBOARD */}
      {view === "dashboard" && (
        <div className="w-full max-w-6xl space-y-6 pb-6">
          {/* HERO COMMAND BANNER */}
          <div
            className="relative overflow-hidden rounded-3xl border border-indigo-500/30 p-7 sm:p-9 shadow-2xl shadow-indigo-950/40 bg-cover bg-center"
            style={{ backgroundImage: "url('/ai-panel.jpg')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-slate-950/55" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-full bg-indigo-950/90 text-indigo-300 border border-indigo-500/40">
                    Welcome back, {user.name}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-3 py-1 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    AI Engine Online
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                  Your 360° Placement{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400">
                    Command Center
                  </span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                  Simulate real campus interviews, practice DSA coding rounds, optimize your resume for ATS filters, and track every milestone toward your verified readiness certificate.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 shrink-0">
                <button
                  onClick={() => {
                    setView("interview");
                    setStep("setup");
                  }}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition"
                >
                  Start Mock Interview
                </button>
                <button
                  onClick={() => setView("tips")}
                  className="px-4 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-xs sm:text-sm font-semibold text-slate-200 transition"
                >
                  Interview Tips
                </button>
                <button
                  onClick={() => setView("certificate")}
                  className="px-4 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-xs sm:text-sm font-semibold text-amber-300 transition"
                >
                  Certificate
                </button>
              </div>
            </div>
          </div>

          {/* LIVE KPI STATS ROW */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-1">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Sessions Completed
              </p>
              <p className="text-2xl sm:text-3xl font-extrabold text-white">
                {userRecords.length}
              </p>
              <p className="text-[11px] text-slate-500">Auto-saved to analytics</p>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-1">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Average Score
              </p>
              <p className="text-2xl sm:text-3xl font-extrabold text-indigo-300">
                {avgScore}
                <span className="text-sm font-semibold text-slate-500">/100</span>
              </p>
              <p className="text-[11px] text-slate-500">Target: 75+ for certificate</p>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-1">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                Readiness Status
              </p>
              <p className="text-lg sm:text-xl font-bold text-white pt-1">
                {userRecords.length >= 1 && avgScore >= 90
                  ? "Elite Distinction"
                  : userRecords.length >= 1 && avgScore >= 75
                    ? "Verified Ready"
                    : "In Progress"}
              </p>
              <p className="text-[11px] text-emerald-400/90">
                {userRecords.length >= 1 && avgScore >= 75
                  ? "Certificate unlocked"
                  : "Keep practicing to unlock"}
              </p>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-medium uppercase tracking-wider text-slate-400">
                  Certificate Goal
                </span>
                <span className="font-bold text-amber-300">
                  {Math.min(100, Math.round((avgScore / 75) * 100))}%
                </span>
              </div>
              <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 via-sky-400 to-amber-400 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, Math.round((avgScore / 75) * 100))}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-500">
                Reach 75 avg score with 1+ round
              </p>
            </div>
          </div>

          {/* SECTION HEADER */}
          <div className="flex flex-wrap items-end justify-between gap-2 pt-1">
            <div>
              <h3 className="text-lg font-bold text-white">Preparation Modules</h3>
              <p className="text-xs text-slate-400">
                Select any track below to launch a live AI-evaluated session.
              </p>
            </div>
            <span className="text-[11px] text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full">
              4 Core Modules Active
            </span>
          </div>

          {/* 4 CORE FEATURE CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div
              onClick={() => {
                setView("interview");
                setStep("setup");
              }}
              className="group bg-slate-900/90 border border-slate-800 hover:border-indigo-500/70 rounded-2xl p-6 cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-950/30 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/15 border border-indigo-500/25 text-indigo-400 flex items-center justify-center">
                    <Mic className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-indigo-950/80 text-indigo-300 border border-indigo-800/60">
                    Voice + Cam
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition">
                    AI Mock Interview
                  </h3>
                  <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                    Voice and camera-enabled technical and HR interviews in English or Hindi with detailed AI scoring and improved sample answers.
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-indigo-400">
                <span>Launch Interview Studio</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>

            <div
              onClick={() => setView("coding")}
              className="group bg-slate-900/90 border border-slate-800 hover:border-emerald-500/70 rounded-2xl p-6 cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-950/30 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 flex items-center justify-center">
                    <Code2 className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-800/60">
                    C++ • JS • Python
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition">
                    Coding Round Test
                  </h3>
                  <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                    Solve Full DSA (Mixed) or topic-wise placement problems with instant AI verdict, edge-case feedback, and complexity analysis.
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-emerald-400">
                <span>Open Coding IDE</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>

            <div
              onClick={() => setView("resume")}
              className="group bg-slate-900/90 border border-slate-800 hover:border-violet-500/70 rounded-2xl p-6 cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-950/30 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-12 h-12 rounded-xl bg-violet-500/15 border border-violet-500/25 text-violet-400 flex items-center justify-center">
                    <FileText className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-violet-950/80 text-violet-300 border border-violet-800/60">
                    ATS Optimizer
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-violet-300 transition">
                    ATS Resume Checker & Template
                  </h3>
                  <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                    Analyze your resume against target roles for ATS score, missing keywords, and export a clean ATS-friendly template.
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-violet-400">
                <span>Scan Resume</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>

            <div
              onClick={() => setView("history")}
              className="group bg-slate-900/90 border border-slate-800 hover:border-sky-500/70 rounded-2xl p-6 cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-sky-950/30 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-12 h-12 rounded-xl bg-sky-500/15 border border-sky-500/25 text-sky-400 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sky-950/80 text-sky-300 border border-sky-800/60">
                    {userRecords.length} Recorded
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-sky-300 transition">
                    Analytics Graph & History
                  </h3>
                  <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                    Visualize your score trend over time, review average performance across tracks, and export your full history as CSV.
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-sky-400">
                <span>View Analytics</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          </div>

          {/* COMPACT PHASE 2 ROADMAP STRIP */}
          <div className="w-full bg-gradient-to-r from-indigo-950/70 via-slate-900 to-slate-900 border border-indigo-800/50 rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-2.5 py-1 rounded-full bg-amber-950 text-amber-300 border border-amber-700/60 font-bold text-[10px] uppercase tracking-wider shrink-0">
                Phase 2 Coming Soon
              </span>
              <span className="text-slate-200 leading-relaxed">
                1v1 Live Mock Battles • Company-Specific Tracks • AI Resume Bullet Enhancer • Campus Leaderboards
              </span>
            </div>
            <span className="text-indigo-300 font-medium shrink-0">
              Early members get priority access
            </span>
          </div>

          {/* Placement 360° Premium Card */}
          <div
            onClick={() => {
              checkPremiumStatus();
              setView("premium");
            }}
            className="bg-slate-900 border border-amber-700/60 hover:border-amber-400 rounded-2xl p-6 cursor-pointer transition flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-600/20 text-amber-400 flex items-center justify-center shrink-0">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-amber-200">
                  Placement 360° Track (Premium)
                </h3>
                <p className="text-sm text-slate-400">
                  Aptitude + Core CS Fundamentals (OS, CN, DBMS, OOP) + Coding + Interview hub with admin approval.
                </p>
              </div>
            </div>
            <span
              className={`text-xs px-3 py-1.5 rounded-full border flex items-center gap-1 shrink-0 ${premiumStatus === "approved"
                ? "bg-emerald-950 text-emerald-300 border-emerald-800"
                : premiumStatus === "pending"
                  ? "bg-sky-950 text-sky-300 border-sky-800"
                  : "bg-amber-950 text-amber-300 border-amber-800"
                }`}
            >
              {premiumStatus === "approved" ? (
                <><CheckCircle2 className="w-3 h-3" /> Unlocked</>
              ) : premiumStatus === "pending" ? (
                "Pending Approval"
              ) : (
                <><Lock className="w-3 h-3" /> Request Access</>
              )}
            </span>
          </div>
        </div>
      )}

      {/* PLACEMENT 360° PREMIUM VIEW */}
      {view === "premium" && (
        <div className="w-full max-w-4xl space-y-6 pb-12">
          {premiumStatus !== "approved" ? (
            <div className="bg-slate-900 border border-amber-900/50 rounded-2xl p-8 max-w-xl mx-auto space-y-5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-600/20 text-amber-400">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-amber-200">Placement 360° Premium</h2>
                  <p className="text-xs text-slate-400">Admin approval required to unlock full track.</p>
                </div>
              </div>

              {premiumStatus === "pending" ? (
                <div className="bg-sky-950/50 border border-sky-800 rounded-xl p-5 space-y-3 text-center">
                  <p className="text-sky-200 font-medium">
                    Your access request has been sent to the Admin for approval!
                  </p>
                  <p className="text-xs text-slate-400">
                    {premiumMsg || "Once approved via email, click Refresh Status below."}
                  </p>
                  <button
                    onClick={() => checkPremiumStatus()}
                    className="mt-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-xs font-semibold inline-flex items-center gap-1.5 transition"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Refresh Status
                  </button>
                </div>
              ) : (
                <form onSubmit={submitPremiumRequest} className="space-y-4">
                  {premiumStatus === "rejected" && (
                    <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs">
                      Your previous request was rejected. You may submit a new request below.
                    </div>
                  )}
                  <div>
                    <label className="block text-sm text-slate-300 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={premiumForm.name}
                      onChange={(e) => setPremiumForm({ ...premiumForm, name: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={premiumForm.email}
                      onChange={(e) => setPremiumForm({ ...premiumForm, email: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-1">College / University</label>
                    <input
                      type="text"
                      required
                      value={premiumForm.college}
                      onChange={(e) => setPremiumForm({ ...premiumForm, college: e.target.value })}
                      placeholder="e.g., SKIT Jaipur"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-1">Target Role</label>
                    <select
                      value={premiumForm.targetRole}
                      onChange={(e) => setPremiumForm({ ...premiumForm, targetRole: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm"
                    >
                      <option>SDE Intern</option>
                      <option>Full Stack Developer</option>
                      <option>Backend Developer</option>
                      <option>Data Analyst</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    disabled={premiumLoading}
                    className="w-full bg-amber-600 hover:bg-amber-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition"
                  >
                    {premiumLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    Request Premium Access
                  </button>
                </form>
              )}
            </div>
          ) : (
            /* APPROVED: PLACEMENT 360° HUB */
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold text-amber-200 flex items-center gap-2">
                    <Sparkles className="w-6 h-6 text-amber-400" />
                    Placement 360° Hub (Unlocked)
                  </h2>
                  <p className="text-sm text-slate-400">
                    Practice Aptitude, Core CS Fundamentals (OS, CN, DBMS, OOP), Coding & Mock Interviews.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setView("coding")}
                    className="px-3 py-2 rounded-xl bg-emerald-600/20 border border-emerald-700 text-emerald-300 text-xs font-medium"
                  >
                    Launch Coding Round
                  </button>
                  <button
                    onClick={() => {
                      setView("interview");
                      setStep("setup");
                    }}
                    className="px-3 py-2 rounded-xl bg-indigo-600/20 border border-indigo-700 text-indigo-300 text-xs font-medium"
                  >
                    Launch Mock Interview
                  </button>
                </div>
              </div>

              {/* Aptitude & Core CS Quiz Controls */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <BookOpen className="w-5 h-5 text-amber-400" />
                  <select
                    value={quizSubject}
                    onChange={(e) => setQuizSubject(e.target.value)}
                    className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100"
                  >
                    <option>Operating Systems</option>
                    <option>Computer Networks</option>
                    <option>DBMS & SQL</option>
                    <option>Object-Oriented Programming (OOPs)</option>
                    <option>Quantitative Aptitude</option>
                    <option>Logical Reasoning</option>
                    <option>Verbal Ability</option>
                  </select>
                  <select
                    value={quizDifficulty}
                    onChange={(e) => setQuizDifficulty(e.target.value)}
                    className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100"
                  >
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                  </select>
                </div>
                <button
                  onClick={generateQuiz}
                  disabled={quizLoading}
                  className="px-5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 disabled:opacity-50 text-sm font-semibold flex items-center gap-2 transition"
                >
                  {quizLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  Start 5-MCQ Test
                </button>
              </div>

              {quizQuestions.length > 0 && (
                <div className="space-y-4">
                  {quizQuestions.map((q, qIdx) => (
                    <div key={qIdx} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
                      <p className="font-medium text-slate-100">
                        Q{qIdx + 1}: {q.question}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {q.options?.map((opt, oIdx) => {
                          const selected = quizAnswers[qIdx] === oIdx;
                          const isCorrect = q.answerIndex === oIdx;
                          let btnStyle = "bg-slate-950 border-slate-700 text-slate-300 hover:border-amber-500";
                          if (quizSubmitted) {
                            if (isCorrect) btnStyle = "bg-emerald-950/70 border-emerald-500 text-emerald-300";
                            else if (selected && !isCorrect) btnStyle = "bg-rose-950/70 border-rose-500 text-rose-300";
                          } else if (selected) {
                            btnStyle = "bg-amber-950/70 border-amber-400 text-amber-200";
                          }
                          return (
                            <button
                              key={oIdx}
                              type="button"
                              disabled={quizSubmitted}
                              onClick={() => setQuizAnswers({ ...quizAnswers, [qIdx]: oIdx })}
                              className={`text-left text-sm px-4 py-2.5 rounded-xl border transition ${btnStyle}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {quizSubmitted && (
                        <p className="text-xs text-sky-300 bg-slate-950 p-3 rounded-xl border border-slate-800">
                          <strong>Explanation:</strong> {q.explanation}
                        </p>
                      )}
                    </div>
                  ))}

                  {!quizSubmitted ? (
                    <button
                      onClick={submitQuiz}
                      className="w-full bg-emerald-600 hover:bg-emerald-500 font-semibold py-3 rounded-xl transition"
                    >
                      Submit Quiz & Save Score
                    </button>
                  ) : (
                    <div className="bg-slate-900 border border-emerald-700 rounded-2xl p-5 text-center space-y-2">
                      <p className="text-lg font-bold text-emerald-400">
                        Quiz Submitted! Score saved to your Analytics Graph & History.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* RESUME ATS CHECKER & TEMPLATE VIEW */}
      {view === "resume" && (
        <div className="w-full max-w-6xl space-y-6 pb-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold">ATS Resume Checker & Template</h2>
              <p className="text-sm text-slate-400">
                Paste your resume content to check ATS compatibility or copy our clean placement template.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={copyTemplate}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-medium flex items-center gap-1.5 transition"
              >
                <Copy className="w-3.5 h-3.5" />
                {copiedTemplate ? "Copied!" : "Copy Template"}
              </button>
              <button
                onClick={downloadTemplate}
                className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-semibold flex items-center gap-1.5 transition"
              >
                <Download className="w-3.5 h-3.5" />
                Download Template (.txt)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div>
                <label className="block text-sm text-slate-300 mb-2">Target Role</label>
                <select
                  value={resumeRole}
                  onChange={(e) => setResumeRole(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100"
                >
                  <option>SDE Intern</option>
                  <option>Frontend Developer</option>
                  <option>Backend Developer</option>
                  <option>Full Stack (MERN) Developer</option>
                  <option>Data Analyst</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-2">Paste Resume Content</label>
                <textarea
                  rows="12"
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  placeholder="Paste your resume text here (Education, Skills, Projects, Experience)..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 text-sm text-slate-200 focus:outline-none focus:border-violet-500 resize-none"
                />
              </div>
              <button
                onClick={analyzeResume}
                disabled={resumeLoading || !resumeText.trim()}
                className="w-full bg-violet-600 hover:bg-violet-500 disabled:opacity-50 font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition"
              >
                {resumeLoading ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Analyzing Resume...</>
                ) : (
                  <><Sparkles className="w-4 h-4" /> Analyze ATS Score</>
                )}
              </button>
            </div>

            <div className="space-y-4">
              {resumeResult ? (
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-400 uppercase">ATS Compatibility Score</p>
                      <p className="text-4xl font-bold text-violet-400 mt-1">{resumeResult.atsScore}/100</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-violet-950 text-violet-300 border border-violet-800 text-sm font-medium">
                      {resumeResult.verdict}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{resumeResult.summary}</p>
                  <div>
                    <h4 className="text-xs font-semibold uppercase text-emerald-400 mb-2">Matched Keywords</h4>
                    <div className="flex flex-wrap gap-2">
                      {resumeResult.matchedKeywords?.map((kw, i) => (
                        <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800">{kw}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase text-rose-400 mb-2">Missing Keywords</h4>
                    <div className="flex flex-wrap gap-2">
                      {resumeResult.missingKeywords?.map((kw, i) => (
                        <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-rose-950 text-rose-300 border border-rose-800">{kw}</span>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                      <p className="font-semibold text-emerald-400 mb-1.5">Strengths</p>
                      <ul className="list-disc list-inside text-slate-300 space-y-1">
                        {resumeResult.strengths?.map((s, i) => <li key={i}>{s}</li>)}
                      </ul>
                    </div>
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                      <p className="font-semibold text-amber-400 mb-1.5">Improvements</p>
                      <ul className="list-disc list-inside text-slate-300 space-y-1">
                        {resumeResult.improvements?.map((imp, i) => <li key={i}>{imp}</li>)}
                      </ul>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
                  <h3 className="font-semibold text-slate-200 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-violet-400" /> ATS-Ready Template Preview
                  </h3>
                  <pre className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs text-slate-300 whitespace-pre-wrap font-mono overflow-y-auto max-h-[420px]">
                    {ATS_TEMPLATE}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* CODING ROUND VIEW */}
      {view === "coding" && (
        <div className="w-full max-w-6xl space-y-5">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center gap-3 justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={codingDifficulty}
                onChange={(e) => setCodingDifficulty(e.target.value)}
                className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100"
              >
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
              <select
                value={codingTopic}
                onChange={(e) => setCodingTopic(e.target.value)}
                className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100"
              >
                <option value="Full DSA (Mixed)">Full DSA (Mixed)</option>
                <option value="Arrays">Arrays</option>
                <option value="Strings">Strings</option>
                <option value="Binary Search">Binary Search</option>
                <option value="Two Pointers & Sliding Window">Two Pointers & Sliding Window</option>
                <option value="Hashing & Maps">Hashing & Maps</option>
                <option value="Linked List">Linked List</option>
                <option value="Stack & Queue">Stack & Queue</option>
                <option value="Recursion & Backtracking">Recursion & Backtracking</option>
                <option value="Trees & BST">Trees & BST</option>
                <option value="Graphs">Graphs</option>
                <option value="Heaps & Greedy">Heaps & Greedy</option>
                <option value="Dynamic Programming">Dynamic Programming</option>
              </select>
              <select
                value={codingLang}
                onChange={(e) => {
                  setCodingLang(e.target.value);
                  if (codingQuestion?.starterCode?.[e.target.value]) {
                    setCode(codingQuestion.starterCode[e.target.value]);
                  }
                }}
                className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100"
              >
                <option value="cpp">C++</option>
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
              </select>
            </div>
            <button
              onClick={generateCodingQuestion}
              disabled={codingLoading}
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 font-semibold text-sm flex items-center gap-2 transition"
            >
              {codingLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              Generate Problem
            </button>
          </div>

          {!codingQuestion ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
              Select difficulty and topic above, then click <strong>Generate Problem</strong> to begin your coding round.
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 overflow-y-auto max-h-[600px]">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-xl font-bold text-slate-100">{codingQuestion.title}</h2>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs px-2.5 py-1 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800">{codingQuestion.topic}</span>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800">{codingQuestion.difficulty}</span>
                  </div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{codingQuestion.statement}</p>
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-200">Examples</h3>
                  {codingQuestion.examples?.map((ex, i) => (
                    <div key={i} className="bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs space-y-1 font-mono">
                      <p><span className="text-slate-400">Input:</span> {ex.input}</p>
                      <p><span className="text-slate-400">Output:</span> {ex.output}</p>
                      {ex.explanation && <p className="text-slate-400 font-sans pt-1">{ex.explanation}</p>}
                    </div>
                  ))}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-200 mb-2">Constraints</h3>
                  <ul className="list-disc list-inside text-xs text-slate-400 space-y-1">
                    {codingQuestion.constraints?.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400 uppercase font-mono">Editor • {codingLang}</span>
                    <button
                      onClick={evaluateCode}
                      disabled={codingLoading}
                      className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-xs font-semibold flex items-center gap-1.5 transition"
                    >
                      {codingLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
                      Submit & Evaluate
                    </button>
                  </div>
                  <textarea
                    rows="14"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    spellCheck="false"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 text-sm font-mono text-emerald-300 focus:outline-none focus:border-indigo-500 resize-none"
                  />
                </div>

                {codingResult && (
                  <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-lg text-slate-100">
                        Verdict: <span className="text-emerald-400">{codingResult.verdict}</span>
                      </span>
                      <span className="text-sm font-bold px-3 py-1 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800">
                        Score: {codingResult.score}/100
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs text-center">
                      <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">
                        <p className="text-slate-400">Test Cases</p>
                        <p className="font-semibold text-slate-100">{codingResult.passedTestCases}</p>
                      </div>
                      <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">
                        <p className="text-slate-400">Time</p>
                        <p className="font-semibold text-sky-400">{codingResult.timeComplexity}</p>
                      </div>
                      <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">
                        <p className="text-slate-400">Space</p>
                        <p className="font-semibold text-amber-400">{codingResult.spaceComplexity}</p>
                      </div>
                    </div>
                    <p className="text-sm text-slate-300">{codingResult.feedback}</p>
                    <p className="text-xs text-emerald-300 bg-slate-950 p-3 rounded-xl border border-slate-800">
                      <strong>Optimal Approach:</strong> {codingResult.optimalApproach}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* HISTORY & ANALYTICS GRAPH VIEW */}
      {view === "history" && (
        <div className="w-full max-w-5xl space-y-6 pb-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-sky-400" />
              Analytics Graph & Preparation History
            </h2>
            {userRecords.length > 0 && (
              <div className="flex items-center gap-3">
                <span
                  className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${avgScore >= 75
                    ? "bg-emerald-950 text-emerald-300 border-emerald-700"
                    : avgScore >= 50
                      ? "bg-amber-950 text-amber-300 border-amber-700"
                      : "bg-rose-950 text-rose-300 border-rose-700"
                    }`}
                >
                  {avgScore >= 75
                    ? "Placement Ready"
                    : avgScore >= 50
                      ? "Almost Ready"
                      : "Needs Practice"}
                </span>
                <button
                  onClick={downloadAnalysisCSV}
                  className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-xs font-semibold flex items-center gap-1.5 transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download Analysis Sheet (CSV)
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center">
              <p className="text-xs text-slate-400 uppercase">Total Completed Sessions</p>
              <p className="text-3xl font-bold text-slate-100 mt-1">{userRecords.length}</p>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center">
              <p className="text-xs text-slate-400 uppercase">Average Score</p>
              <p className="text-3xl font-bold text-sky-400 mt-1">{avgScore}/100</p>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center">
              <p className="text-xs text-slate-400 uppercase">Highest Score</p>
              <p className="text-3xl font-bold text-emerald-400 mt-1">{bestScore}/100</p>
            </div>
          </div>

          {chartData.length > 0 && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <h3 className="text-sm font-semibold text-slate-300">
                Score Trend (Last {chartData.length} Sessions)
              </h3>
              <div className="flex items-end gap-3 h-48 pt-6 border-b border-slate-800 pb-2 px-2">
                {chartData.map((rec, idx) => (
                  <div key={rec.id} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                    <span className="text-xs font-bold text-slate-200 opacity-80 group-hover:opacity-100">{rec.score}</span>
                    <div
                      className={`w-full max-w-[44px] rounded-t-lg transition-all duration-500 ${rec.mode === "Mock Interview"
                        ? "bg-indigo-500"
                        : rec.mode === "Coding Round"
                          ? "bg-emerald-500"
                          : rec.mode === "Core CS / Aptitude"
                            ? "bg-amber-500"
                            : "bg-violet-500"
                        }`}
                      style={{ height: `${Math.max(8, Number(rec.score))}%` }}
                      title={`${rec.mode}: ${rec.title} (${rec.score}/100)`}
                    />
                    <span className="text-[10px] text-slate-400 truncate max-w-[56px]">#{idx + 1}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-slate-400">
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-indigo-500 inline-block" /> Mock Interview</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-emerald-500 inline-block" /> Coding Round</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-amber-500 inline-block" /> Core CS / Aptitude</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-violet-500 inline-block" /> ATS Resume Check</span>
              </div>
            </div>
          )}

          {userRecords.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center text-slate-400">
              No sessions completed yet. Start a Mock Interview, Coding Round, Quiz, or Resume Check to see your graph!
            </div>
          ) : (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="p-4">Date</th>
                    <th className="p-4">Mode</th>
                    <th className="p-4">Topic / Role</th>
                    <th className="p-4">Score</th>
                    <th className="p-4">Verdict</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {userRecords.map((rec) => (
                    <tr key={rec.id} className="hover:bg-slate-800/40">
                      <td className="p-4 text-slate-400 text-xs">{rec.date}</td>
                      <td className="p-4 font-medium">{rec.mode}</td>
                      <td className="p-4">{rec.title}</td>
                      <td className="p-4 font-bold text-indigo-400">{rec.score}/100</td>
                      <td className="p-4">
                        <span className="text-xs px-2.5 py-1 rounded-full bg-slate-800 text-emerald-300 border border-slate-700">
                          {rec.verdict}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* USER PROFILE UPDATE VIEW */}
      {view === "profile" && (
        <div className="w-full max-w-4xl space-y-6 pb-12">
          <ProfileSettings user={user} />
        </div>
      )}

      {/* ACHIEVEMENT CERTIFICATE VIEW */}
      {view === "certificate" && (
        <Certificate
          user={user}
          avgScore={avgScore}
          totalSessions={userRecords.length}
          onBack={() => setView("dashboard")}
        />
      )}

      {/* INTERVIEW TIPS & GROOMING VIEW */}
      {view === "tips" && (
        <InterviewTips onBack={() => setView("dashboard")} />
      )}

      {/* COMPLETE 20-SECTION BOOKLET VIEW */}
      {view === "booklet" && (
        <Booklet onBack={() => setView("dashboard")} />
      )}

      {/* MOCK INTERVIEW VIEW */}
      {view === "interview" && (
        <>
          {step === "setup" && (
            <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold mb-2">Configure Your Interview</h2>
              <p className="text-slate-400 text-sm mb-6">
                Select your target role, language, and AI voice preferences.
              </p>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm text-slate-300 mb-2">Target Role</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-slate-100"
                  >
                    <option>SDE Intern</option>
                    <option>Frontend Developer</option>
                    <option>Backend Developer</option>
                    <option>Full Stack (MERN) Developer</option>
                    <option>Data Analyst</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-slate-300 mb-2">Difficulty</label>
                    <select
                      value={difficulty}
                      onChange={(e) => setDifficulty(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-slate-100"
                    >
                      <option>Easy</option>
                      <option>Medium</option>
                      <option>Hard</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-2">Interview Type</label>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-slate-100"
                    >
                      <option>Technical</option>
                      <option>HR / Behavioral</option>
                      <option>Mixed</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-slate-300 mb-2">Interview Language</label>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-slate-100"
                    >
                      <option value="English">English</option>
                      <option value="Hindi">Hindi</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-2">AI Voice Preference</label>
                    <select
                      value={voiceGender}
                      onChange={(e) => setVoiceGender(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-slate-100"
                    >
                      <option value="Female">Female Voice</option>
                      <option value="Male">Male Voice</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-slate-300 mb-2">
                    Available Browser Voices ({language})
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={selectedVoiceURI}
                      onChange={(e) => setSelectedVoiceURI(e.target.value)}
                      className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 text-sm"
                    >
                      <option value="">Auto Select ({voiceGender})</option>
                      {filteredVoices.map((v) => (
                        <option key={v.voiceURI} value={v.voiceURI}>{v.name} ({v.lang})</option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() =>
                        speakText(
                          language === "Hindi"
                            ? "नमस्ते, मैं आपका एआई इंटरव्यूअर हूँ।"
                            : "Hello, I am your AI interviewer."
                        )
                      }
                      className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-indigo-400 transition shrink-0"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <button
                  onClick={startInterview}
                  className="w-full mt-4 bg-indigo-600 hover:bg-indigo-500 transition text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-5 h-5" /> Start Mock Interview
                </button>
              </div>
            </div>
          )}

          {step === "interview" && (
            <div className="w-full max-w-3xl space-y-6">
              <div className="flex items-center justify-between text-sm text-slate-400">
                <span>{role} • {difficulty} • {language} ({voiceGender})</span>
                <span className="font-semibold text-indigo-400">Question {questionNumber} of 5</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-500 transition-all duration-500"
                  style={{ width: `${(questionNumber / 5) * 100}%` }}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center gap-4">
                  <div className="relative shrink-0">
                    <img
                      src={interviewer.avatar}
                      alt={interviewer.name}
                      className={`w-20 h-20 rounded-full object-cover border-2 transition-all duration-300 ${isSpeaking ? "border-indigo-400 ring-4 ring-indigo-500/40 animate-pulse" : "border-slate-700"
                        }`}
                    />
                    <span
                      className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-slate-900 ${isSpeaking ? "bg-emerald-400" : "bg-slate-500"
                        }`}
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-100">{interviewer.name}</h3>
                    <p className="text-xs text-slate-400">{interviewer.title}</p>
                    <span
                      className={`inline-block mt-2 text-xs px-2.5 py-0.5 rounded-full font-medium ${isSpeaking ? "bg-indigo-950 text-indigo-300 border border-indigo-700" : "bg-slate-800 text-slate-400"
                        }`}
                    >
                      {isSpeaking ? "Speaking..." : "Listening"}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 relative overflow-hidden flex items-center justify-center min-h-[120px]">
                  {cameraOn ? (
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-36 object-cover rounded-xl scale-x-[-1]"
                    />
                  ) : (
                    <div className="text-slate-500 text-sm flex items-center gap-2">
                      <VideoOff className="w-5 h-5" /> Camera is off
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={cameraOn ? stopCamera : startCamera}
                    className="absolute bottom-4 right-4 p-2 rounded-lg bg-slate-950/80 hover:bg-slate-800 border border-slate-700"
                  >
                    {cameraOn ? <Video className="w-4 h-4 text-emerald-400" /> : <VideoOff className="w-4 h-4 text-rose-400" />}
                  </button>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                {loading && !currentQuestion ? (
                  <div className="flex items-center gap-3 text-slate-400">
                    <Loader2 className="w-5 h-5 animate-spin" /> Generating your question...
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-lg font-medium leading-relaxed text-slate-100">{currentQuestion}</p>
                    <button
                      onClick={() => speakText(currentQuestion)}
                      className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-indigo-400 shrink-0"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                <textarea
                  rows="5"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Type your response here or use the microphone button to speak..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 text-slate-100 focus:outline-none focus:border-indigo-500 resize-none"
                />
                <div className="flex items-center justify-between">
                  <button
                    onClick={toggleListening}
                    className={`px-4 py-2.5 rounded-xl font-medium flex items-center gap-2 transition ${isListening ? "bg-rose-600 text-white animate-pulse" : "bg-slate-800 hover:bg-slate-700 text-slate-200"
                      }`}
                  >
                    {isListening ? <><MicOff className="w-4 h-4" /> Stop Recording</> : <><Mic className="w-4 h-4" /> Answer via Voice</>}
                  </button>
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={loading || !answer.trim()}
                    className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 font-semibold flex items-center gap-2"
                  >
                    {loading ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> {history.length === 4 ? "Generating Report..." : "Loading..."}</>
                    ) : (
                      <>{questionNumber === 5 ? "Finish & Get Report" : "Next Question"} <Send className="w-4 h-4" /></>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === "feedback" && feedback && (
            <div className="w-full max-w-4xl space-y-6 pb-12">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Interview Performance Report</h2>
                <button
                  onClick={() => setStep("setup")}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" /> New Interview
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">
                  <p className="text-slate-400 text-sm">Overall Score</p>
                  <p className="text-4xl font-bold text-indigo-400 mt-1">{feedback.overallScore}/100</p>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">
                  <p className="text-slate-400 text-sm">Technical Accuracy</p>
                  <p className="text-4xl font-bold text-emerald-400 mt-1">{feedback.technicalScore}/100</p>
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">
                  <p className="text-slate-400 text-sm">Communication</p>
                  <p className="text-4xl font-bold text-sky-400 mt-1">{feedback.communicationScore}/100</p>
                </div>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <h3 className="font-semibold text-lg mb-2">Executive Summary</h3>
                <p className="text-slate-300 leading-relaxed">{feedback.summary}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-900 border border-emerald-900/50 rounded-2xl p-6">
                  <h3 className="font-semibold text-emerald-400 flex items-center gap-2 mb-3">
                    <CheckCircle2 className="w-5 h-5" /> Key Strengths
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-300 list-disc list-inside">
                    {feedback.strengths?.map((s, idx) => <li key={idx}>{s}</li>)}
                  </ul>
                </div>
                <div className="bg-slate-900 border border-amber-900/50 rounded-2xl p-6">
                  <h3 className="font-semibold text-amber-400 flex items-center gap-2 mb-3">
                    <AlertCircle className="w-5 h-5" /> Areas to Improve
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-300 list-disc list-inside">
                    {feedback.improvements?.map((imp, idx) => <li key={idx}>{imp}</li>)}
                  </ul>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Question-by-Question Breakdown</h3>
                {feedback.questionBreakdown?.map((item, idx) => (
                  <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <p className="font-medium text-slate-100">Q{idx + 1}: {item.question}</p>
                      <span className="text-sm font-bold px-3 py-1 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800 shrink-0">
                        {item.score}/10
                      </span>
                    </div>
                    <p className="text-sm text-slate-400"><span className="text-slate-200 font-medium">Your Answer:</span> {item.userAnswer}</p>
                    <p className="text-sm text-amber-300"><span className="font-medium">Feedback:</span> {item.feedback}</p>
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-emerald-300">
                      <span className="font-medium text-emerald-400">Better Answer:</span> {item.betterAnswer}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
      {/* GLOBAL FOOTER */}
      <footer className="w-full max-w-6xl mt-auto pt-8 pb-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400 print:hidden">
        <p>
          © 2026 <strong className="text-slate-200">PrepPulse AI</strong>. All rights reserved. Developed by{" "}
          <strong className="text-slate-200">Keshav Gupta</strong> (B.Tech Data Science, SKIT Jaipur).
        </p>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setView("booklet")}
            className="hover:text-indigo-400 transition"
          >
            Handbook & Copyright
          </button>
          <a href="mailto:keshav45600@gmail.com" className="hover:text-indigo-400 transition">
            keshav45600@gmail.com
          </a>
        </div>
      </footer>
    </div>
  );
}