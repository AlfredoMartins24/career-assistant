import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { logout } from "../Services/authService";

function Navbar() {
    const navigate = useNavigate();

    const [logoutLoading, setLogoutLoading] = useState(false);
    const [logoutError, setLogoutError] = useState("");

    async function handleLogout() {
        setLogoutError("");

        try {
            setLogoutLoading(true);

            await logout();

            navigate("/login", { replace: true});
        } catch {
            setLogoutError("Logout failed. Please try again.");
        } finally {
            setLogoutLoading(false);
        }
    }

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">Career Assistant AI</Link>

            <div className="navbar-links">
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/login">Login</NavLink>
                <NavLink to="/register">Register</NavLink>
                <NavLink to="/analyze">Analyze Resume</NavLink>
                <NavLink to="/history">History</NavLink>

                <button
                    type="button"
                    className="logout-button"
                    onClick={handleLogout}
                    disabled={logoutLoading}
                >{logoutLoading ? "Signing out..." : "Logout"}</button>
            </div>

            {logoutError && (
                <p className="logout-error" role="alert">{logoutError}</p>
            )}
        </nav>
    );
}

export default Navbar;