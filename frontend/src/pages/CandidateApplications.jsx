import { useEffect, useState } from "react";
import API from "../api/api";
import ApplicationCard from "../components/ApplicationCard";

export default function CandidateApplications() {
    const [applications, setApplications] = useState([]);

    useEffect(() => {
        const fetchApps = async () => {
            try {
                const res = await API.get("/apply/my-applications");
                setApplications(res.data);
            } catch (err) { console.error(err); }
        };
        fetchApps();
    }, []);

    return (
        <div className="p-4 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">My Applications</h1>
            {applications.map(app => <ApplicationCard key={app._id} application={app} />)}
        </div>
    );
}
