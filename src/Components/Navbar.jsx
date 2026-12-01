import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import useAuth from "../Context/useAuth.js";
import ErrorMessage from "./ErrorMessage.jsx";

function Navbar() {
    const { user, loading, logout } = useAuth();

    const navigate = useNavigate();

    const [error, setError] = useState("");
    const [loggingOut, setLoggingOut] = useState(false);

    async function handleLogout() {
        if (loggingOut) return;

        setError("");
        setLoggingOut(true);

        try {
            await logout();
            navigate("/login", { replace: true });
        } catch {
            setError("Unable to log out. Please try again.");
        } finally {
            setLoggingOut(false);
        }
    }

    return (
        <>
            <nav className="navbar">

                <Link to="/" className="navbar-brand">Career Assistant AI</Link>

                <div className="navbar-links">

                    <NavLink to="/" end>Home</NavLink>

                    {loading ? (
                        <span role="status" className="navbar-loading">Checking authentication...</span>
                    ) : user ? (
                        <>
                            <NavLink to="/analyze">Analyze Resume</NavLink>

                            <NavLink to="/history">History</NavLink>

                            <button
                                type="button"
                                className="logout-button"
                                onClick={handleLogout}
                                disabled={loggingOut}
                            >
                                {loggingOut
                                    ? "Logging out..."
                                    : "Logout"}
                            </button>
                        </>
                    ) : (
                        <>
                            <NavLink to="/login">Login</NavLink>

                            <NavLink to="/register">Register</NavLink>
                        </>
                    )}
                </div>
            </nav>

            <ErrorMessage message={error} />
        </>
    );
}

export default Navbar;