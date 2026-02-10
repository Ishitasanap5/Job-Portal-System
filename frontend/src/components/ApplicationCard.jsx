export default function ApplicationCard({ application }) {
    return (
        <div className="border p-4 rounded shadow mb-4">
            <h3 className="text-lg font-bold">{application.job.title}</h3>
            <p className="text-sm text-gray-600">Status: <span className={
                application.status === "approved" ? "text-green-600" :
                application.status === "rejected" ? "text-red-600" : "text-yellow-600"
            }>{application.status}</span></p>
            {application.resume && <a href={application.resume} target="_blank" className="text-blue-500 underline">View Resume</a>}
            {application.coverLetter && <p className="mt-1 text-sm">Cover Letter: {application.coverLetter}</p>}
        </div>
    );
}
