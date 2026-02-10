import Job from "../models/Job.js";

export const createJob = async (req, res) => {
    try {
        const job = await Job.create({ ...req.body, employer: req.user._id });
        res.status(201).json(job);
    } catch (err) { res.status(500).json({ message: err.message }); }
};

export const updateJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job) return res.status(404).json({ message: "Job not found" });
        if (job.employer.toString() !== req.user._id.toString()) return res.status(403).json({ message: "Unauthorized" });

        Object.assign(job, req.body);
        await job.save();
        res.json(job);
    } catch (err) { res.status(500).json({ message: err.message }); }
};

export const deleteJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job) return res.status(404).json({ message: "Job not found" });
        if (job.employer.toString() !== req.user._id.toString()) return res.status(403).json({ message: "Unauthorized" });

        await job.remove();
        res.json({ message: "Job deleted" });
    } catch (err) { res.status(500).json({ message: err.message }); }
};

export const getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ status: "approved" }).populate("employer", "name email");
        res.json(jobs);
    } catch (err) { res.status(500).json({ message: err.message }); }
};

export const getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id).populate("employer", "name email");
        if (!job) return res.status(404).json({ message: "Job not found" });
        res.json(job);
    } catch (err) { res.status(500).json({ message: err.message }); }
};
