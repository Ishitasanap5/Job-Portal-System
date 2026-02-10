import Job from "../models/Job.js";
import Application from "../models/Application.js";

export const approveJob = async (req, res) => {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    job.status = "approved";
    await job.save();
    res.json({ message: "Job approved" });
};

export const rejectJob = async (req, res) => {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    job.status = "rejected";
    await job.save();
    res.json({ message: "Job rejected" });
};

export const approveApplication = async (req, res) => {
    const application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ message: "Application not found" });
    application.status = "approved";
    await application.save();
    res.json({ message: "Application approved" });
};

export const rejectApplication = async (req, res) => {
    const application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ message: "Application not found" });
    application.status = "rejected";
    await application.save();
    res.json({ message: "Application rejected" });
};
