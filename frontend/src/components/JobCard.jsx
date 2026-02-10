import { Link } from "react-router-dom";

export default function JobCard({ job }) {
    return (
        <div className="border p-4 rounded shadow hover:shadow-md transition mb-4">
            <h3 className="text-lg font-bold">{job.title}</h3>
            <p className="text-sm text-gray-600">{job.company} | {job.location}</p>
            <p className="text-sm">Salary: {job.salary}</p>
            <p className="text-sm">Skills: {job.skills?.join(", ")}</p>
            <div className="mt-2">
                <Link to={`/job/${job._id}`} className="text-blue-500 font-semibold">View Details</Link>
            </div>
        </div>
    );
}
