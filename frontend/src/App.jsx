import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, AuthContext } from "./context/AuthContext";

import Login from "./pages/Login";
import Register from "./pages/Register";
import JobList from "./pages/JobList";
import JobDetail from "./pages/JobDetail";
import EmployerDashboard from "./pages/EmployerDashboard";
import CandidateApplications from "./pages/CandidateApplications";
import AdminDashboard from "./pages/AdminDashboard";
import Profile from "./pages/Profile";
import Navbar from "./components/Navbar";

const PrivateRoute = ({ children, roles, user }) => {
    if (!user) return <Navigate to="/login" />;
    if (roles && !roles.includes(user.role)) return <Navigate to="/" />;
    return children;
};

function App() {
    return (
        <AuthProvider>
            <Router>
                <Navbar />
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/" element={<JobList />} />
                    <Route path="/job/:id" element={<JobDetail />} />

                    <Route path="/employer" element={
                        <AuthContext.Consumer>
                            {({ user }) => <PrivateRoute user={user} roles={["employer"]}><EmployerDashboard /></PrivateRoute>}
                        </AuthContext.Consumer>
                    }/>

                    <Route path="/applications" element={
                        <AuthContext.Consumer>
                            {({ user }) => <PrivateRoute user={user} roles={["candidate"]}><CandidateApplications /></PrivateRoute>}
                        </AuthContext.Consumer>
                    }/>

                    <Route path="/admin" element={
                        <AuthContext.Consumer>
                            {({ user }) => <PrivateRoute user={user} roles={["admin"]}><AdminDashboard /></PrivateRoute>}
                        </AuthContext.Consumer>
                    }/>

                    <Route path="/profile" element={
                        <AuthContext.Consumer>
                            {({ user }) => <PrivateRoute user={user}><Profile /></PrivateRoute>}
                        </AuthContext.Consumer>
                    }/>
                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;
