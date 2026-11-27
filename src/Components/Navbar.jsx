import { Link, NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">Career Assistant AI</Link>

            <div className="navbar-links">
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/login">Login</NavLink>
                <NavLink to="/register">Register</NavLink>
                <NavLink to="/analyze">Analyze Resume</NavLink>
                <NavLink to="/history">History</NavLink>
            </div>
        </nav>
    );
}

export default Navbar;