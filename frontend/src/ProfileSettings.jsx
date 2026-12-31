import { useState, useEffect } from "react";
import { Lock, Send, CheckCircle2, Clock } from "lucide-react";

const API_BASE = import.meta.env.VITE_API_URL || "https://preppulse-ai-wpn8.onrender.com";

export default function ProfileSettings({ user }) {
  const [dbUser, setDbUser] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newCollege, setNewCollege] = useState("");
  const [newBranch, setNewBranch] = useState("");
  const [reason, setReason] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // Sync user with MongoDB to fetch locked PP-2026-XXXX ID
  useEffect(() => {
    if (!user?.email) return;
    fetch(`${API_BASE}/api/user/sync`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: user.name,
        email: user.email,
        college: user.college || "",
        branch: user.branch || "",
        targetRole: user.targetRole || "",
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        setDbUser(data);
        setNewName(data.name || "");
        setNewCollege(data.college || "");
        setNewBranch(data.branch || "");
      })
      .catch((err) => console.error("Profile sync error:", err));
  }, [user]);

  const handleRequestChange = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    try {
      const res = await fetch(`${API_BASE}/api/user/request-change`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: dbUser.email,
          newName,
          newCollege,
          newBranch,
          reason,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMsg(data.error || "Failed to send request.");
      } else {
        setMsg(data.message || "Request sent to admin email for approval!");
        setDbUser((prev) => ({
          ...prev,
          changeRequest: { ...prev.changeRequest, status: "pending" },
        }));
        setShowForm(false);
      }
    } catch {
      setMsg("Network error. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  if (!dbUser) {
    return (
      <div className="p-6 text-slate-400 text-sm">Loading profile from database...</div>
    );
  }

  const isPending = dbUser.changeRequest?.status === "pending";

  return (
    <div className="max-w-xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-100 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Profile & Identity</h2>
        {isPending ? (
          <span className="flex items-center gap-1.5 text-xs font-semibold text-amber-400 bg-amber-950/60 border border-amber-800/60 px-3 py-1 rounded-full">
            <Clock className="w-3.5 h-3.5" /> Change Pending Approval
          </span>
        ) : (
          <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-3 py-1 rounded-full">
            <CheckCircle2 className="w-3.5 h-3.5" /> Verified Account
          </span>
        )}
      </div>

      {/* Locked Unique ID */}
      <div className="space-y-1.5">
        <label className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5 text-indigo-400" />
          Unique Registration ID (Locked — Admin approval required to change)
        </label>
        <input
          type="text"
          value={dbUser.uniqueId || "Allocating..."}
          readOnly
          className="w-full font-mono text-indigo-300 bg-slate-950 border border-indigo-800/60 rounded-xl px-4 py-2.5 cursor-not-allowed opacity-90"
        />
      </div>

      {/* Read-only details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3">
          <p className="text-xs text-slate-400">Full Name</p>
          <p className="font-semibold mt-0.5">{dbUser.name}</p>
        </div>
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3">
          <p className="text-xs text-slate-400">College</p>
          <p className="font-semibold mt-0.5">{dbUser.college || "Not specified"}</p>
        </div>
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3 sm:col-span-2">
          <p className="text-xs text-slate-400">Branch</p>
          <p className="font-semibold mt-0.5">{dbUser.branch || "Not specified"}</p>
        </div>
      </div>

      {msg && (
        <p className="text-xs font-medium text-emerald-400 bg-emerald-950/40 border border-emerald-800/50 rounded-lg px-3 py-2">
          {msg}
        </p>
      )}

      {/* Request Change Button / Form */}
      {!showForm ? (
        <button
          onClick={() => setShowForm(true)}
          disabled={isPending}
          className="w-full py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 transition flex items-center justify-center gap-2"
        >
          <Send className="w-4 h-4" />
          {isPending ? "Change Request Already Pending" : "Request ID / Profile Change"}
        </button>
      ) : (
        <form onSubmit={handleRequestChange} className="space-y-3 pt-2 border-t border-slate-800">
          <input
            type="text"
            placeholder="New Full Name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="New College Name"
            value={newCollege}
            onChange={(e) => setNewCollege(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="New Branch"
            value={newBranch}
            onChange={(e) => setNewBranch(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-sm"
          />
          <textarea
            rows="2"
            placeholder="Reason for change (required for admin approval)"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            required
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-sm"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-2 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 transition"
            >
              {loading ? "Sending..." : "Submit Request"}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-slate-800 hover:bg-slate-700 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}