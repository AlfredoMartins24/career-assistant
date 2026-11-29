import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../Services/authService";

function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");

        const cleanEmail = email.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!cleanEmail || !password) {
            setError("Please fill in all fields.");
            return;
        }

        if (!emailRegex.test(cleanEmail)) {
            setError("Please enter a valid email address.");
            return;
        }

        try {
            setLoading(true);

            await login(cleanEmail, password);

            navigate("/analyze", { replace: true });
        } catch (error) {
            switch (error.code) {
                case "auth/invalid-credential":
                case "auth/wrong-password":
                case "auth/user-not-found":
                    setError("Invalid email or password.");
                    break;

                case "auth/invalid-email":
                    setError("Please enter a valid email address.");
                    break;

                case "auth/user-disabled":
                    setError("This account has been disabled.");
                    break;

                case "auth/too-many-requests":
                    setError("Too many attempts. Please try again later.");
                    break;

                case "auth/network-request-failed":
                    setError("Network error. Please try again.");
                    break;

                default:
                    setError("Login failed. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="page auth-page">
            <h1>Login</h1>

            <p>Sign in to your Career Assistant AI account.</p>

            {error && (
                <div className="error-message" role="alert">{error}</div>
            )}

            <form className="auth-form" onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                    <label htmlFor="email">Email</label>

                    <input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        autoComplete="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="password">Password</label>

                    <input
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />
                </div>

                <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? "Signing in..." : "Login"}</button>

                <p className="auth-footer">Don't have an account?{" "} <Link to="/register">Register</Link></p>
            </form>
        </section>
    );
}

export default LoginPage;