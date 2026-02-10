import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
    title: String,
    description: String,
    company: String,
    salary: String,
    category: String,
    location: String,
    skills: [String],
    experienceLevel: String,
    status: { type: String, enum: ["pending","approved","rejected"], default: "pending" },
    employer: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

export default mongoose.model("Job", jobSchema);
