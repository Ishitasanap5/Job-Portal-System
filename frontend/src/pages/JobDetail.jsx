import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";

export default function JobDetail() {
    const { id } = useParams();
    const [job, setJob] = useState(null);
    const [resume, setResume] = useState(null);
    const [coverLetter, setCoverLetter] = useState("");
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const res = await API.get(`/jobs/${id}`);
                setJob(res.data);
            } catch (err) { console.error(err); }
        };
        fetchJob();
    }, [id]);

    const handleApply = async e => {
        e.preventDefault();
        if (!resume) return alert("Resume required");
        const formData = new FormData();
        formData.append("resume", resume);
        formData.append("coverLetter", coverLetter);

        try {
            const res = await API.post(`/apply/${id}`, formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });
            alert("Application submitted!");
        } catch (err) {
            alert(err.response?.data?.message || "Application failed");
        }
    };

    if (!job) return <div className="p-4">Loading...</div>;

    return (
        <div className="p-4 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold">{job.title}</h1>
            <p>{job.description}</p>
            <p className="mt-2">Company: {job.company}</p>
            <p>Location: {job.location}</p>
            <p>Salary: {job.salary}</p>
            <p>Skills: {job.skills?.join(", ")}</p>

            {user?.role === "candidate" && (
                <form onSubmit={handleApply} className="mt-4 border p-4 rounded">
                    <h2 className="font-bold mb-2">Apply Now</h2>
                    <input type="file" onChange={e => setResume(e.target.files[0])} className="mb-2"/>
                    <textarea placeholder="Cover Letter" value={coverLetter} onChange={e => setCoverLetter(e.target.value)} className="border p-2 w-full mb-2"/>
                    <button type="submit" className="bg-blue-500 text-white p-2 w-full">Submit Application</button>
                </form>
            )}
        </div>
    );
}
