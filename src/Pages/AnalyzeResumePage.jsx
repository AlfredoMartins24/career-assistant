import { useState } from "react";
import { askDeepSeek } from "../Services/deepseekService";

function AnalyzeResumePage() {
    const [resumeText, setResumeText] = useState("");
    const [analysisType, setAnalysisType] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [result, setResult] = useState(null);

    async function handleAnalyze(event) {
        event.preventDefault();

        if (loading) return;

        setLoading(true);
        setError("");
        setResult(null);

        const input = {
            resumeText: resumeText.trim(),
            analysisType
        };

        try {
            const analysis = await askDeepSeek(
                input.resumeText,
                input.analysisType
            );

            setResult({
                ...input,
                analysis
            });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="analyze-page">
            <div className="analyze-card">
                <h1>Analyze Resume</h1>

                <p className="analyze-description">Get AI-powered feedback on your resume with Career Assistante AI.</p>
                <p className="analyze-notice">Use fictional resumes only. Do not submit personal information.</p>

                {error && (
                    <div className="analyze-error" role="alert">
                        {error}
                    </div>
                )}

                <form className="analyze-form" onSubmit={handleAnalyze} noValidate>
                    <div className="analyze-field">
                        <label htmlFor="resumeText">Resume Text</label>
                        <textarea
                            id="resumeText"
                            name="resumeText"
                            placeholder="Paste your fictional resume here..."
                            value={resumeText}
                            onChange={(event) => setResumeText(event.target.value)}
                            rows={10}
                            required
                        />
                        <small className="character-count">{resumeText.length} characters</small>
                    </div>

                    <div className="analyze-field">
                        <label htmlFor="analysisType">Analysis Type</label>
                        <select
                            id="analysisType"
                            name="analysisType"
                            value={analysisType}
                            onChange={(event) => setAnalysisType(event.target.value)}
                            required
                        >
                            <option value="">Select and analysis type</option>
                            <option value="Resume Review">Resume Review</option>
                            <option value="Strengths and Weaknesses">Strengths and Weaknesses</option>
                            <option value="Interview Preparation">Interview Preparation</option>
                        </select>
                    </div>

                    <button type="submit" className="analyze-button" disabled={loading}>{loading ? "Analyzing..." : "Analyze Resume"}</button>

                    {loading && (
                        <p className="analyze-loading" role="status">DeepSeek is analyzing your resume. Please wait...</p>
                    )}
                </form>
            </div>

            {result && (
                <div className="analysis-result">
                    <h2>Analysis Result</h2>

                    <p className="result-type">Analysis Type: {result.analysisType}</p>

                    <div className="analysis-content">{result.analysis}</div>

                    <button type="button" className="save-analysis-button" disabled>Save Analysis</button>

                    <small className="save-notice">Saving to history will be available after Firestore integration.</small>
                </div>
            )}
        </section>
    );
}

export default AnalyzeResumePage;