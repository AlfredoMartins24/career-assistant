import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import useAuth from "../Context/useAuth.js";
import Loader from "../Components/Loader.jsx";
import ErrorMessage from "../Components/ErrorMessage.jsx";

function LoginPage() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleLogin(event) {
        event.preventDefault();

        if (loading) return;

        setError("");

        if (!email.trim() || !password) {
            setError("Please fill in all fields.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email.trim())) {
            setError("Please enter a valid email address.");
            return;
        }

        try {
            setLoading(true);

            await login(email.trim(), password);

            navigate("/analyze", { replace: true });

        } catch (err) {
            switch (err.code) {
                case "auth/invalid-credential":
                case "auth/user-not-found":
                case "auth/wrong-password":
                    setError("Invalid email or password.");
                    break;

                case "auth/invalid-email":
                    setError("Please enter a valid email address.");
                    break;

                case "auth/too-many-requests":
                    setError("Too many attempts. Please try again later.");
                    break;

                case "auth/network-request-failed":
                    setError("Network error. Please check your connection.");
                    break;

                default:
                    setError("Unable to log in. Please try again.");
            }

        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="page auth-page">

            <h1>Login</h1>

            <p>
                Sign in to your Career Assistant AI account.
            </p>

            <ErrorMessage message={error} />

            <form
                className="auth-form"
                onSubmit={handleLogin}
                noValidate
            >

                <div className="form-group">

                    <label htmlFor="email">
                        Email
                    </label>

                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(event) =>
                            setEmail(event.target.value)
                        }
                        autoComplete="email"
                        disabled={loading}
                        required
                    />

                </div>

                <div className="form-group">

                    <label htmlFor="password">
                        Password
                    </label>

                    <input
                        type="password"
                        id="password"
                        name="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(event) =>
                            setPassword(event.target.value)
                        }
                        autoComplete="current-password"
                        disabled={loading}
                        required
                    />

                </div>

                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                >
                    {loading ? "Signing in..." : "Login"}
                </button>

                {loading && (
                    <Loader message="Signing in..." />
                )}

                <p className="auth-footer">
                    Don't have an account?{" "}
                    <Link to="/register">
                        Register
                    </Link>
                </p>

            </form>

        </section>
    );
}

export default LoginPage;