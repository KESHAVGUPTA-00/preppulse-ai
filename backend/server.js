const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const nodemailer = require("nodemailer");
const mongoose = require("mongoose");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const User = require("./models/User");
const Session = require("./models/Session");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const BASE_URL = (process.env.BASE_URL || `http://localhost:${PORT}`).replace(/\/$/, "");

// --- MONGODB CONNECTION ---
if (process.env.MONGO_URI) {
    mongoose
        .connect(process.env.MONGO_URI)
        .then(() => console.log("✅ MongoDB connected: preppulse_ai"))
        .catch((err) => console.error("❌ MongoDB connection error:", err.message));
} else {
    console.warn("⚠️ MONGO_URI not found in .env — running without database.");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash-lite" });

function parseJSON(text) {
    const cleaned = text.replace(/```json/g, "").replace(/```/g, "").trim();
    return JSON.parse(cleaned);
}

app.get("/", (req, res) => {
    res.json({ status: "AI Mock Interviewer Backend is running!" });
});

// 1. Generate Next Interview Question
app.post("/api/interview/question", async (req, res) => {
    try {
        const { role, difficulty, type, history, language = "English" } = req.body;
        const questionNumber = (history ? history.length : 0) + 1;

        const historyText =
            history && history.length > 0
                ? history
                    .map(
                        (item, idx) =>
                            `Q${idx + 1}: ${item.question}\nCandidate Answer: ${item.answer}`
                    )
                    .join("\n\n")
                : "None yet. This is the first question.";

        const languageRule =
            language === "Hindi"
                ? "Write the entire question strictly in natural conversational Hindi using Devanagari script (technical terms like API, Database, Array can stay in English)."
                : "Write the entire question strictly in professional English.";

        const prompt = `
You are an experienced technical interviewer conducting a realistic mock interview.
Role: ${role}
Difficulty: ${difficulty}
Interview Type: ${type}
Interview Language: ${language}
Current Question Number: ${questionNumber} of 5

Previous Questions and Candidate Answers:
${historyText}

Instructions:
- Ask ONE clear, concise, realistic interview question (${questionNumber === 1 ? "start with a warm-up or core foundational question" : "ask a relevant follow-up or a new core topic without repeating previous questions"}).
- ${languageRule}
- Do NOT include greetings, numbering, or extra commentary—just return the exact question text.
`;

        const result = await model.generateContent(prompt);
        const question = result.response.text().trim();

        res.json({ question, questionNumber });
    } catch (error) {
        console.error("Question Error:", error);
        res.status(500).json({ error: error.message || "Failed to generate question" });
    }
});

// 2. Generate Final Interview Feedback Report
app.post("/api/interview/feedback", async (req, res) => {
    try {
        const { role, difficulty, type, history, language = "English" } = req.body;

        const transcript = history
            .map(
                (item, idx) =>
                    `Q${idx + 1}: ${item.question}\nCandidate Answer: ${item.answer}`
            )
            .join("\n\n");

        const languageRule =
            language === "Hindi"
                ? "Write all feedback text values (summary, strengths, improvements, feedback, betterAnswer) in clear Hindi (Devanagari script). Keep ALL JSON keys strictly in English."
                : "Write all feedback text values strictly in professional English.";

        const prompt = `
You are a senior hiring manager evaluating a mock interview.
Role: ${role}
Difficulty: ${difficulty}
Interview Type: ${type}
Language: ${language}

Interview Transcript:
${transcript}

${languageRule}

Evaluate the candidate strictly and fairly. Return ONLY valid JSON (no markdown, no extra text) in this exact format:
{
  "overallScore": 75,
  "technicalScore": 70,
  "communicationScore": 80,
  "summary": "2-3 sentence overall performance summary.",
  "strengths": ["strength 1", "strength 2", "strength 3"],
  "improvements": ["improvement 1", "improvement 2", "improvement 3"],
  "questionBreakdown": [
    {
      "question": "original question text",
      "userAnswer": "candidate answer",
      "score": 7,
      "feedback": "short specific feedback",
      "betterAnswer": "a concise, strong sample answer"
    }
  ]
}
`;

        const result = await model.generateContent(prompt);
        const feedback = parseJSON(result.response.text());

        res.json(feedback);
    } catch (error) {
        console.error("Feedback Error:", error);
        res.status(500).json({ error: error.message || "Failed to generate feedback report" });
    }
});

// 3. Coding Round: Generate High-Probability DSA Question (Mix or Topic-wise)
app.post("/api/coding/question", async (req, res) => {
    try {
        const { difficulty = "Easy", topic = "Full DSA (Mixed)" } = req.body;

        const topicInstruction =
            topic === "Full DSA (Mixed)"
                ? "Pick a random, high-probability placement DSA topic (such as Arrays, Strings, Binary Search, Two Pointers, Sliding Window, Linked List, Stack/Queue, Recursion/Backtracking, Trees, Graphs, Heaps, or Dynamic Programming)."
                : `Focus strictly on this topic: ${topic}.`;

        const prompt = `
You are a senior software engineer creating a coding round problem for campus placements.
Difficulty: ${difficulty}
Topic Requirement: ${topicInstruction}

Generate ONE realistic, high-probability placement coding question (similar to LeetCode / Striver SDE Sheet).
Return ONLY valid JSON (no markdown, no extra text) in this exact format:
{
  "title": "Short Problem Title",
  "difficulty": "${difficulty}",
  "topic": "${topic === "Full DSA (Mixed)" ? "Name of the specific DSA topic you picked" : topic}",
  "statement": "Clear problem description with constraints.",
  "examples": [
    { "input": "nums = [2,7,11,15], target = 9", "output": "[0,1]", "explanation": "Short explanation" }
  ],
  "constraints": ["1 <= nums.length <= 10^5", "Time Complexity target: O(n)"],
  "starterCode": {
    "cpp": "#include <bits/stdc++.h>\\nusing namespace std;\\n\\nclass Solution {\\npublic:\\n    void solve() {\\n        // Write your code here\\n    }\\n};",
    "javascript": "function solve() {\\n  // Write your code here\\n}",
    "python": "def solve():\\n    # Write your code here\\n    pass"
  }
}
`;

        const result = await model.generateContent(prompt);
        const questionData = parseJSON(result.response.text());
        res.json(questionData);
    } catch (error) {
        console.error("Coding Question Error:", error);
        res.status(500).json({ error: error.message || "Failed to generate coding question" });
    }
});

// 4. Coding Round: Evaluate User Code & Complexity
app.post("/api/coding/evaluate", async (req, res) => {
    try {
        const { question, language, code } = req.body;

        const prompt = `
You are a strict coding round evaluator for top tech company placements.
Problem Title: ${question.title}
Problem Statement: ${question.statement}
Language: ${language}

Candidate's Code:
${code}

Evaluate the code for correctness, edge cases, time complexity, and space complexity.
Return ONLY valid JSON (no markdown, no extra text) in this exact format:
{
  "score": 80,
  "verdict": "Accepted",
  "timeComplexity": "O(n)",
  "spaceComplexity": "O(1)",
  "passedTestCases": "4/5",
  "feedback": "2-3 sentences of crisp technical feedback.",
  "edgeCasesMissed": ["edge case 1"],
  "optimalApproach": "Brief explanation of the optimal approach."
}
`;

        const result = await model.generateContent(prompt);
        const evaluation = parseJSON(result.response.text());
        res.json(evaluation);
    } catch (error) {
        console.error("Coding Evaluate Error:", error);
        res.status(500).json({ error: error.message || "Failed to evaluate code" });
    }
});

// 5. ATS Resume Checker: Analyze Resume Text against Target Role
app.post("/api/resume/analyze", async (req, res) => {
    try {
        const { resumeText, targetRole = "SDE Intern" } = req.body;

        const prompt = `
You are an expert ATS (Applicant Tracking System) evaluator and senior tech recruiter.
Target Role: ${targetRole}

Candidate Resume Content:
${resumeText}

Analyze this resume strictly for ATS compatibility, keyword match, formatting clarity, and impact metrics.
Return ONLY valid JSON (no markdown, no extra text) in this exact format:
{
  "atsScore": 78,
  "verdict": "Strong Match",
  "summary": "2-3 sentence overall evaluation.",
  "matchedKeywords": ["JavaScript", "React", "DSA"],
  "missingKeywords": ["Docker", "Unit Testing", "REST API"],
  "strengths": ["Clear project descriptions", "Good technical stack"],
  "improvements": ["Add quantified metrics to projects", "Include a concise summary section"]
}
`;

        const result = await model.generateContent(prompt);
        const analysis = parseJSON(result.response.text());
        res.json(analysis);
    } catch (error) {
        console.error("Resume Analyze Error:", error);
        res.status(500).json({ error: error.message || "Failed to analyze resume" });
    }
});

// --- PHASE 3: PLACEMENT 360° PREMIUM APPROVAL & APTITUDE/CORE CS QUIZ ---

// In-memory store for premium approvals
const premiumUsers = new Map(); // key: email, value: "pending" | "approved" | "rejected"

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.ADMIN_EMAIL || "keshavgupta3354@gmail.com",
        pass: process.env.EMAIL_PASS || "",
    },
});

// 6. Check if a user has Placement 360° access
app.get("/api/premium/status", (req, res) => {
    const email = (req.query.email || "").trim().toLowerCase();
    res.json({ status: premiumUsers.get(email) || "none" });
});

// 7. Submit Placement 360° Premium Access Request (Sends Email in Background)
app.post("/api/premium/request", async (req, res) => {
    try {
        const { name, email, college, targetRole } = req.body;
        const cleanEmail = (email || "").trim().toLowerCase();
        if (!name || !cleanEmail) {
            return res.status(400).json({ error: "Name and Email are required." });
        }

        const currentStatus = premiumUsers.get(cleanEmail);

        if (currentStatus === "pending") {
            return res.status(429).json({
                status: "pending",
                message: "A request for this email is already pending approval. Please wait for the admin.",
            });
        }

        if (currentStatus === "approved") {
            return res.json({
                status: "approved",
                message: "Your email is already approved! Please refresh your status.",
            });
        }

        premiumUsers.set(cleanEmail, "pending");

        const approveUrl = `${BASE_URL}/api/premium/decide?email=${encodeURIComponent(cleanEmail)}&decision=approved`;
        const rejectUrl = `${BASE_URL}/api/premium/decide?email=${encodeURIComponent(cleanEmail)}&decision=rejected`;

        console.log(`\n[PREMIUM REQUEST] ${name} (${cleanEmail}) - ${college || "N/A"} | Role: ${targetRole || "N/A"}`);
        console.log(`-> APPROVE: ${approveUrl}`);
        console.log(`-> REJECT:  ${rejectUrl}\n`);

        if (process.env.EMAIL_PASS) {
            transporter
                .sendMail({
                    from: `"PrepPulse AI" <${process.env.ADMIN_EMAIL || "keshavgupta3354@gmail.com"}>`,
                    to: process.env.ADMIN_EMAIL || "keshavgupta3354@gmail.com",
                    subject: `Placement 360° Access Request: ${name}`,
                    html: `
                        <h2>New Placement 360° Premium Request</h2>
                        <p><strong>Name:</strong> ${name}</p>
                        <p><strong>Email:</strong> ${cleanEmail}</p>
                        <p><strong>College:</strong> ${college || "Not specified"}</p>
                        <p><strong>Target Role:</strong> ${targetRole || "Not specified"}</p>
                        <br/>
                        <a href="${approveUrl}" style="padding:10px 18px;background:#10b981;color:#fff;text-decoration:none;border-radius:6px;margin-right:10px;">Approve Access</a>
                        <a href="${rejectUrl}" style="padding:10px 18px;background:#ef4444;color:#fff;text-decoration:none;border-radius:6px;">Reject Request</a>
                    `,
                })
                .catch((err) => console.error("Email send error (background):", err.message));
        }

        res.json({
            status: "pending",
            message: "Request submitted! Admin has been notified (check email or Render Logs for Approve/Reject link).",
        });
    } catch (error) {
        console.error("Premium Request Error:", error);
        res.status(500).json({ error: error.message || "Failed to send request" });
    }
});

// 8. Admin clicks Approve / Reject from Email
app.get("/api/premium/decide", async (req, res) => {
    const email = (req.query.email || "").trim().toLowerCase();
    const decision = req.query.decision === "approved" ? "approved" : "rejected";
    premiumUsers.set(email, decision);

    // Sync with MongoDB if connected
    try {
        if (mongoose.connection.readyState === 1) {
            await User.findOneAndUpdate({ email }, { isPremium: decision === "approved" });
        }
    } catch (err) {
        console.error("MongoDB premium sync error:", err.message);
    }

    res.send(`
        <div style="font-family:sans-serif;text-align:center;padding:60px;background:#0f172a;color:#f8fafc;min-height:100vh;">
            <h1 style="color:${decision === "approved" ? "#34d399" : "#f87171"};">
                Request ${decision.toUpperCase()}
            </h1>
            <p>Placement 360° access for <strong>${email}</strong> has been marked as <strong>${decision}</strong>.</p>
            <p style="color:#94a3b8;font-size:14px;">You can close this tab now. The user can click "Refresh Status" on their dashboard.</p>
        </div>
    `);
});

// 9. Generate Aptitude & Core CS Fundamentals Quiz (OS, CN, DBMS, OOP, Quant, Reasoning)
app.post("/api/quiz/generate", async (req, res) => {
    try {
        const { subject = "Operating Systems", difficulty = "Medium" } = req.body;

        const prompt = `
You are a campus placement test creator.
Subject: ${subject}
Difficulty: ${difficulty}

Generate 5 high-probability multiple-choice questions (MCQs) commonly asked in campus placements.
Return ONLY valid JSON (no markdown, no extra text) in this exact format:
{
  "questions": [
    {
      "question": "Clear question text",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "answerIndex": 0,
      "explanation": "Short 1-sentence explanation of the correct answer."
    }
  ]
}
`;

        const result = await model.generateContent(prompt);
        const quizData = parseJSON(result.response.text());
        res.json(quizData);
    } catch (error) {
        console.error("Quiz Error:", error);
        res.status(500).json({ error: error.message || "Failed to generate quiz" });
    }
});

// --- MONGODB AUTH & SESSIONS ROUTES ---

// 10. Save a completed session to MongoDB
app.post("/api/sessions", async (req, res) => {
    try {
        const { userId, type, title, score, feedback } = req.body;
        if (!userId || !type || !title || score === undefined) {
            return res.status(400).json({ error: "userId, type, title, and score are required." });
        }
        const session = await Session.create({ userId, type, title, score, feedback });
        res.status(201).json(session);
    } catch (error) {
        console.error("Save Session Error:", error);
        res.status(500).json({ error: error.message || "Failed to save session" });
    }
});

// 11. Fetch all sessions for a user
app.get("/api/sessions/:userId", async (req, res) => {
    try {
        const sessions = await Session.find({ userId: req.params.userId }).sort({ createdAt: -1 });
        res.json(sessions);
    } catch (error) {
        console.error("Get Sessions Error:", error);
        res.status(500).json({ error: error.message || "Failed to fetch sessions" });
    }
});

// Helper: Generate unique PrepPulse Registration ID (e.g., PP-2026-4821)
async function generateUniqueId() {
    let id;
    let exists = true;
    while (exists) {
        const rand = Math.floor(1000 + Math.random() * 9000);
        id = `PP-2026-${rand}`;
        exists = await User.exists({ uniqueId: id });
    }
    return id;
}

// 12. Get or Create User & Allocate Locked Unique ID
app.post("/api/user/sync", async (req, res) => {
    try {
        const { name, email, college = "", branch = "", targetRole = "" } = req.body;
        const cleanEmail = (email || "").trim().toLowerCase();
        if (!cleanEmail) return res.status(400).json({ error: "Email is required." });

        let user = await User.findOne({ email: cleanEmail });
        if (!user) {
            const uniqueId = await generateUniqueId();
            user = await User.create({
                name: name || "Student",
                email: cleanEmail,
                college,
                branch: branch || "B.Tech (CSE / Data Science)",
                targetRole: targetRole || "SDE Intern",
                uniqueId,
            });
        }
        res.json(user);
    } catch (error) {
        console.error("User Sync Error:", error);
        res.status(500).json({ error: error.message || "Failed to sync user" });
    }
});

// 13. Request Profile / Unique ID Change (Sends Approval Email in Background)
app.post("/api/user/request-change", async (req, res) => {
    try {
        const { email, newName, newCollege, newBranch, reason } = req.body;
        const cleanEmail = (email || "").trim().toLowerCase();
        const user = await User.findOne({ email: cleanEmail });
        if (!user) return res.status(404).json({ error: "User not found." });

        if (user.changeRequest?.status === "pending") {
            return res.status(429).json({
                error: "A change request is already pending admin approval.",
            });
        }

        user.changeRequest = {
            status: "pending",
            newName: (newName || "").trim(),
            newCollege: (newCollege || "").trim(),
            newBranch: (newBranch || "").trim(),
            reason: (reason || "Profile correction requested").trim(),
            requestedAt: new Date(),
        };
        await user.save();

        const approveUrl = `${BASE_URL}/api/user/decide-change?email=${encodeURIComponent(cleanEmail)}&decision=approved`;
        const rejectUrl = `${BASE_URL}/api/user/decide-change?email=${encodeURIComponent(cleanEmail)}&decision=rejected`;

        console.log(`\n[PROFILE CHANGE REQUEST] ${user.uniqueId} (${cleanEmail})`);
        console.log(`-> APPROVE: ${approveUrl}`);
        console.log(`-> REJECT:  ${rejectUrl}\n`);

        if (process.env.EMAIL_PASS) {
            transporter
                .sendMail({
                    from: `"PrepPulse AI" <${process.env.ADMIN_EMAIL || "keshavgupta3354@gmail.com"}>`,
                    to: process.env.ADMIN_EMAIL || "keshavgupta3354@gmail.com",
                    subject: `Profile / ID Change Request: ${user.uniqueId} (${user.name})`,
                    html: `
          <h2>Profile / Registration ID Change Request</h2>
          <p><strong>Current ID:</strong> ${user.uniqueId} (Will be regenerated on approval)</p>
          <p><strong>Email:</strong> ${cleanEmail}</p>
          <p><strong>Name:</strong> ${user.name} → <strong>${newName || user.name}</strong></p>
          <p><strong>College:</strong> ${user.college || "N/A"} → <strong>${newCollege || user.college || "N/A"}</strong></p>
          <p><strong>Branch:</strong> ${user.branch || "N/A"} → <strong>${newBranch || user.branch || "N/A"}</strong></p>
          <p><strong>Reason:</strong> ${user.changeRequest.reason}</p>
          <br/>
          <a href="${approveUrl}" style="padding:10px 18px;background:#10b981;color:#fff;text-decoration:none;border-radius:6px;margin-right:10px;">Approve & Update</a>
          <a href="${rejectUrl}" style="padding:10px 18px;background:#ef4444;color:#fff;text-decoration:none;border-radius:6px;">Reject Request</a>
        `,
                })
                .catch((err) => console.error("Profile change email error (background):", err.message));
        }

        res.json({
            status: "pending",
            message: "Change request sent to admin email for approval.",
        });
    } catch (error) {
        console.error("Request Change Error:", error);
        res.status(500).json({ error: error.message || "Failed to send request" });
    }
});

// 14. Admin clicks Approve / Reject from Email
app.get("/api/user/decide-change", async (req, res) => {
    try {
        const email = (req.query.email || "").trim().toLowerCase();
        const decision = req.query.decision === "approved" ? "approved" : "rejected";

        const user = await User.findOne({ email });
        if (!user) return res.status(404).send("<h2>User not found.</h2>");

        if (decision === "approved" && user.changeRequest?.status === "pending") {
            if (user.changeRequest.newName) user.name = user.changeRequest.newName;
            if (user.changeRequest.newCollege) user.college = user.changeRequest.newCollege;
            if (user.changeRequest.newBranch) user.branch = user.changeRequest.newBranch;
            user.uniqueId = await generateUniqueId(); // Re-issue new locked ID
            user.changeRequest.status = "approved";
        } else {
            user.changeRequest.status = "rejected";
        }

        await user.save();

        res.send(`
      <div style="font-family:sans-serif;text-align:center;padding:60px;background:#0f172a;color:#f8fafc;min-height:100vh;">
        <h1 style="color:${decision === "approved" ? "#34d399" : "#f87171"};">
          Change Request ${decision.toUpperCase()}
        </h1>
        <p>User: <strong>${user.email}</strong></p>
        ${decision === "approved" ? `<p>New Unique ID Assigned: <strong style="color:#a5b4fc;">${user.uniqueId}</strong></p>` : ""}
        <p style="color:#94a3b8;font-size:14px;">The user can refresh their profile to see the updated details.</p>
      </div>
    `);
    } catch (error) {
        console.error("Decide Change Error:", error);
        res.status(500).send("<h2>Something went wrong.</h2>");
    }
});

app.listen(PORT, () => {
    console.log(`Server running on ${BASE_URL}`);
});