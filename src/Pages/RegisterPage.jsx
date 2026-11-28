import { useState } from "react";
import { Link } from "react-router-dom";
import { register } from "../Services/authService";

function RegisterPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");
        setSuccess("");

        const cleanEmail = email.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!cleanEmail || !password || !confirmPassword) {
            setError("Please fill in all fields.");
            return;
        }

        if (!emailRegex.test(cleanEmail)) {
            setError("Please enter a valid email address.");
            return;
        }

        if (password.length < 6) {
            setError("Password must contain at least 6 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            await register(cleanEmail, password);

            setSuccess("Account created successfully!");

            setEmail("");
            setPassword("");
            setConfirmPassword("");
        } catch (error) {
            switch (error.code) {
                case "auth/email-already-in-use":
                    setError("An account with this email already exists.");
                    break;

                case "auth/invalid-email":
                    setError("Please enter a valid email address.");
                    break;

                case "auth/weak-password":
                case "auth/password-does-not-meet-requirements":
                    setError("Password does not meet the security requirements.");
                    break;

                case "auth/network-request-failed":
                    setError("Network error. Please try again.");
                    break;

                case "auth/operation-not-allowed":
                    setError("Email registration is currently unavailable");
                    break;

                case "auth/too-many-requests":
                    setError("Too many attempts. Please try again later.");
                    break;

                default:
                    setError("Registration failed. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="page auth-page">
            <h1>Create an Account</h1>
            <p>Register to start using Career Assistant AI.</p>

            {error && (
                <div className="error-message" role="alert">{error}</div>
            )}

            {success && (
                <div className="success-message" role="status">
                    {success}
                    <p>You are now signed in.</p>
                    <Link to="/analyze">Continue to Analyze Resume</Link>
                </div>
            )}

            {!success && (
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
                            autoComplete="new-password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirmPassword">Confirm Password</label>

                        <input
                            id="confirmPassword"
                            type="password"
                            placeholder="Confirm your password"
                            autoComplete="new-password"
                            value={confirmPassword}
                            onChange={(event) => setConfirmPassword(event.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={loading}
                    >
                        {loading ? "Creating account..." : "Register"}
                    </button>

                    <p className="auth-footer">
                        Already have and account?{" "}
                        <Link to="/login">Login</Link>
                    </p>
                </form>
            )}
        </section>
    );
}

export default RegisterPage;