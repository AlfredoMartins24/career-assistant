import { useState } from "react";
import { Link } from "react-router-dom";

import useAuth from "../Context/useAuth.js";
import { askDeepSeek } from "../Services/deepseekService.js";
import { addHistoryItem } from "../Services/historyService.js";

import Loader from "../Components/Loader.jsx";
import ErrorMessage from "../Components/ErrorMessage.jsx";
import AnalysisResultBox from "../Components/AnalysisResultBox.jsx";

function AnalyzeResumePage() {
    const { user } = useAuth();

    const [resumeText, setResumeText] = useState("");
    const [analysisType, setAnalysisType] = useState("");
    const [result, setResult] = useState(null);

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState("");
    const [saveSuccess, setSaveSuccess] = useState("");
    const [saved, setSaved] = useState(false);

    async function handleAnalyze(event) {
        event.preventDefault();

        if (loading || saving) return;

        setError("");

        if (!user) {
            setError("You must be logged in.");
            return;
        }

        if (!resumeText.trim()) {
            setError("Please enter your resume text.");
            return;
        }

        if (!analysisType) {
            setError("Choose a type of analysis.");
            return;
        }

        setLoading(true);
        setResult(null);
        setSaved(false);
        setSaveError("");
        setSaveSuccess("");

        try {
            const response = await askDeepSeek(
                resumeText.trim(),
                analysisType
            );

            setResult({
                resumeText: resumeText.trim(),
                analysisType: analysisType,
                analysis: response
            });

        } catch (err) {
            setError(
                err.message ||
                "Unable to analyze your resume. Please try again."
            );

        } finally {
            setLoading(false);
        }
    }

    async function handleSaveAnalysis() {
        if (saving || saved || !result || loading) return;

        setSaveError("");
        setSaveSuccess("");

        if (!user) {
            setSaveError("You must be logged in.");
            return;
        }

        try {
            setSaving(true);

            await addHistoryItem(user.uid, result);

            setSaved(true);
            setSaveSuccess("Analysis saved successfully!");

        } catch {
            setSaveError(
                "Unable to save your analysis. Please try again."
            );

        } finally {
            setSaving(false);
        }
    }

    return (
        <section className="analyze-page">

            <div className="analyze-card">

                <h1>Analyze Resume</h1>

                <p className="analyze-description">
                    Get AI-powered feedback on your resume
                    with Career Assistant AI.
                </p>

                <p className="analyze-notice">
                    Use fictional resumes only.
                    Do not submit personal information.
                </p>

                <ErrorMessage message={error} />

                <form
                    className="analyze-form"
                    onSubmit={handleAnalyze}
                    noValidate
                >

                    <div className="analyze-field">

                        <label htmlFor="resumeText">
                            Resume Text
                        </label>

                        <textarea
                            id="resumeText"
                            name="resumeText"
                            placeholder="Paste your fictional resume here..."
                            value={resumeText}
                            onChange={(event) =>
                                setResumeText(event.target.value)
                            }
                            disabled={loading || saving}
                            required
                        />

                        <p className="character-count">
                            {resumeText.length} characters
                        </p>

                    </div>

                    <div className="analyze-field">

                        <label htmlFor="analysisType">
                            Analysis Type
                        </label>

                        <select
                            id="analysisType"
                            name="analysisType"
                            value={analysisType}
                            onChange={(event) =>
                                setAnalysisType(event.target.value)
                            }
                            disabled={loading || saving}
                            required
                        >

                            <option value="">
                                Choose a type of analysis
                            </option>

                            <option value="Resume Review">
                                Resume Review
                            </option>

                            <option value="Strengths and Weaknesses">
                                Strengths and Weaknesses
                            </option>

                            <option value="Interview Preparation">
                                Interview Preparation
                            </option>

                        </select>

                    </div>

                    <button
                        type="submit"
                        className="analyze-button"
                        disabled={loading || saving}
                    >
                        {loading
                            ? "Analyzing..."
                            : "Analyze Resume"}
                    </button>

                </form>

                {loading && (
                    <Loader message="Analyzing your resume..." />
                )}

            </div>

            {result && (

                <div className="analysis-result">

                    <h2>Analysis Result</h2>

                    <p className="result-type">
                        <strong>Analysis Type:</strong>{" "}
                        {result.analysisType}
                    </p>

                    <AnalysisResultBox analysis={result.analysis} />

                    <ErrorMessage message={saveError} />

                    <button
                        type="button"
                        className="save-analysis-button"
                        onClick={handleSaveAnalysis}
                        disabled={saving || saved || loading}
                    >
                        {saving
                            ? "Saving..."
                            : saved
                                ? "Analysis Saved"
                                : "Save Analysis"}
                    </button>

                    {!saved && (
                        <small className="save-notice">
                            Your analysis will only be saved
                            when you click Save Analysis.
                        </small>
                    )}

                    {saving && (
                        <Loader message="Saving your analysis..." />
                    )}

                    {saveSuccess && (
                        <div
                            className="save-success"
                            role="status"
                        >
                            <p>{saveSuccess}</p>

                            <Link to="/history">
                                View History
                            </Link>
                        </div>
                    )}

                </div>

            )}

        </section>
    );
}

export default AnalyzeResumePage;