import { useState, useContext } from "react";
import API from "../api/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("candidate");
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async e => {
        e.preventDefault();
        try {
            const res = await API.post("/auth/register", { name, email, password, role });
            login(res.data.token, res.data.user);
            navigate("/");
        } catch (err) { alert(err.response?.data?.message || "Registration failed"); }
    };

    return (
        <div className="flex justify-center items-center h-screen">
            <form onSubmit={handleSubmit} className="p-6 bg-white rounded shadow-md w-96">
                <h2 className="text-xl font-bold mb-4">Register</h2>
                <input type="text" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} className="border p-2 w-full mb-2"/>
                <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="border p-2 w-full mb-2"/>
                <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="border p-2 w-full mb-2"/>
                <select value={role} onChange={e => setRole(e.target.value)} className="border p-2 w-full mb-4">
                    <option value="candidate">Candidate</option>
                    <option value="employer">Employer</option>
                </select>
                <button type="submit" className="bg-blue-500 text-white p-2 w-full">Register</button>
            </form>
        </div>
    );
}
