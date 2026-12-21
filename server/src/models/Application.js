import mongoose from "mongoose";
export const STATUSES = [
  "Wishlist",
  "Applied",
  "Interview",
  "Offer",
  "Rejected",
];
const schema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    company: { type: String, required: true, trim: true, maxlength: 100 },
    role: { type: String, required: true, trim: true, maxlength: 120 },
    status: { type: String, enum: STATUSES, default: "Wishlist" },
    location: { type: String, trim: true, maxlength: 100, default: "" },
    jobUrl: { type: String, trim: true, maxlength: 2000, default: "" },
    salary: { type: String, trim: true, maxlength: 80, default: "" },
    notes: { type: String, trim: true, maxlength: 2000, default: "" },
    appliedDate: { type: Date, default: null },
    nextAction: { type: String, trim: true, maxlength: 140, default: "" },
    nextActionDate: { type: Date, default: null },
  },
  { timestamps: true },
);
schema.index({ user: 1, createdAt: -1 });
export default mongoose.model("Application", schema);
