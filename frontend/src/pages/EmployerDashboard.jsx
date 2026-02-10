import { useEffect, useState } from "react";
import API from "../api/api";
import JobCard from "../components/JobCard";

export default function EmployerDashboard() {
    const [jobs, setJobs] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const fetchJobs = async () => {
        try {
            const res = await API.get("/jobs/all");
            setJobs(res.data);
        } catch (err) { console.error(err); }
    };

    const createJob = async e => {
        e.preventDefault();
        try {
            await API.post("/jobs/create", { title, description });
            setTitle(""); setDescription("");
            fetchJobs();
        } catch (err) { alert(err.response?.data?.message || "Failed to create"); }
    };

    useEffect(() => { fetchJobs(); }, []);

    return (
        <div className="p-4 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">Employer Dashboard</h1>

            <form onSubmit={createJob} className="border p-4 rounded mb-4">
                <input type="text" placeholder="Job Title" value={title} onChange={e => setTitle(e.target.value)} className="border p-2 w-full mb-2"/>
                <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} className="border p-2 w-full mb-2"/>
                <button type="submit" className="bg-blue-500 text-white p-2 w-full">Create Job</button>
            </form>

            <h2 className="text-xl font-semibold mb-2">Your Jobs</h2>
            {jobs.map(job => <JobCard key={job._id} job={job} />)}
        </div>
    );
}
