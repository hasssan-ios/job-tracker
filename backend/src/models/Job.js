import mongoose from "mongoose";

export const JOB_STATUSES = ["Applied", "Interview", "Rejected", "Offer"];

const jobSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    company: {
      type: String,
      required: [true, "Company is required"],
      trim: true
    },
    role: {
      type: String,
      required: [true, "Role is required"],
      trim: true
    },
    status: {
      type: String,
      enum: JOB_STATUSES,
      default: "Applied"
    },
    dateApplied: {
      type: Date,
      required: [true, "Application date is required"]
    },
    notes: {
      type: String,
      trim: true,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

jobSchema.index({ user: 1, createdAt: -1 });
jobSchema.index({ user: 1, status: 1 });
jobSchema.index({ user: 1, company: "text", role: "text", notes: "text" });

const Job = mongoose.model("Job", jobSchema);

export default Job;
