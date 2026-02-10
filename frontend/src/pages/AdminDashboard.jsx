import { useEffect, useState } from "react";
import API from "../api/api";

export default function AdminDashboard() {
    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);

    const fetchData = async () => {
        try {
            const jobsRes = await API.get("/jobs/all");
            setJobs(jobsRes.data);
            const appsRes = await API.get("/apply/my-applications"); // replace with all applications API
            setApplications(appsRes.data);
        } catch (err) { console.error(err); }
    };

    useEffect(() => { fetchData(); }, []);

    const approveJob = async (id) => {
        await API.put(`/admin/job/approve/${id}`);
        fetchData();
    };
    const rejectJob = async (id) => {
        await API.put(`/admin/job/reject/${id}`);
        fetchData();
    };

    return (
        <div className="p-4 max-w-6xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

            <h2 className="text-xl font-semibold mt-4">Jobs</h2>
            {jobs.map(job => (
                <div key={job._id} className="border p-4 rounded mb-2">
                    <p>{job.title} | Status: {job.status}</p>
                    {job.status === "pending" && (
                        <div className="space-x-2 mt-2">
                            <button onClick={() => approveJob(job._id)} className="bg-green-500 px-2 py-1 rounded text-white">Approve</button>
                            <button onClick={() => rejectJob(job._id)} className="bg-red-500 px-2 py-1 rounded text-white">Reject</button>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}
