import Application from "../models/Application.js";
import Job from "../models/Job.js";

export const applyToJob = async (req, res) => {
    try {
        const { coverLetter } = req.body;
        const resume = req.file?.path;
        const job = await Job.findById(req.params.jobId);
        if (!job) return res.status(404).json({ message: "Job not found" });

        const existing = await Application.findOne({ job: job._id, candidate: req.user._id });
        if (existing) return res.status(409).json({ message: "Already applied" });

        const application = await Application.create({
            job: job._id,
            candidate: req.user._id,
            resume,
            coverLetter
        });
        res.status(201).json(application);
    } catch (err) { res.status(500).json({ message: err.message }); }
};

export const getMyApplications = async (req, res) => {
    try {
        const applications = await Application.find({ candidate: req.user._id }).populate("job");
        res.json(applications);
    } catch (err) { res.status(500).json({ message: err.message }); }
};

export const getApplicantsByJob = async (req, res) => {
    try {
        const applications = await Application.find({ job: req.params.jobId }).populate("candidate", "name email");
        res.json(applications);
    } catch (err) { res.status(500).json({ message: err.message }); }
};
