import { Link } from "react-router-dom";

function HomePage() {
    return (
        <section className="hero">
            <h1>Career Assistant AI</h1>

            <p>Improve your resume, discover your strengths and prepare for your next career opportunity with Artificial Intelligence.</p>

            <div className="hero-buttons">
                <Link to="/register" className="btn btn-primary">Get Started</Link>

                <Link to="/login" className="btn btn-secondary">Login</Link>
            </div>
        </section>
    );
}

export default HomePage;