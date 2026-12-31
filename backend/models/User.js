const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, default: "oauth-or-local" },
    college: { type: String, default: "" },
    branch: { type: String, default: "B.Tech (CSE / Data Science)" },
    targetRole: { type: String, default: "SDE Intern" },
    uniqueId: { type: String, unique: true, required: true },
    isPremium: { type: Boolean, default: false },
    changeRequest: {
      status: { type: String, enum: ["none", "pending", "approved", "rejected"], default: "none" },
      newName: { type: String, default: "" },
      newCollege: { type: String, default: "" },
      newBranch: { type: String, default: "" },
      reason: { type: String, default: "" },
      requestedAt: { type: Date },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);