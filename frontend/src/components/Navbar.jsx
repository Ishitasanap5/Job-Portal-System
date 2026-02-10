import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
    const { user, logout } = useContext(AuthContext);

    return (
        <nav className="bg-blue-500 text-white p-4 flex justify-between items-center">
            <div className="font-bold text-xl">
                <Link to="/">Job Portal</Link>
            </div>
            <div className="space-x-4">
                <Link to="/">Jobs</Link>
                {user && user.role === "employer" && <Link to="/employer">Dashboard</Link>}
                {user && user.role === "candidate" && <Link to="/applications">My Applications</Link>}
                {user && user.role === "admin" && <Link to="/admin">Admin</Link>}
                {user ? (
                    <>
                        <Link to="/profile">{user.name}</Link>
                        <button onClick={logout} className="bg-red-500 px-2 py-1 rounded">Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
}
