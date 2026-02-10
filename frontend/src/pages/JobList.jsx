import { useEffect, useState } from "react";
import API from "../api/api";
import JobCard from "../components/JobCard";

export default function JobList() {
    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const res = await API.get("/jobs/all");
                setJobs(res.data);
            } catch (err) { console.error(err); }
        };
        fetchJobs();
    }, []);

    return (
        <div className="p-4 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">Available Jobs</h1>
            {jobs.map(job => <JobCard key={job._id} job={job} />)}
        </div>
    );
}
