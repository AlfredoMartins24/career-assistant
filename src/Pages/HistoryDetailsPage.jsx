import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

import useAuth from "../Context/useAuth.js";

import {
    getHistoryItemById,
    updateHistoryItem
} from "../Services/historyService.js";

import Loader from "../Components/Loader.jsx";
import ErrorMessage from "../Components/ErrorMessage.jsx";
import AnalysisResultBox from "../Components/AnalysisResultBox.jsx";

function HistoryDetailsPage() {
    const { id } = useParams();
    const { user } = useAuth();

    const [item, setItem] = useState(null);
    const [title, setTitle] = useState("");
    const [editing, setEditing] = useState(false);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        let active = true;

        async function loadAnalysis() {
            setItem(null);
            setTitle("");
            setEditing(false);
            setError("");
            setSaveError("");
            setSuccess("");

            if (!user) {
                setError("You must be logged in.");
                setLoading(false);
                return;
            }

            try {
                setLoading(true);

                const data = await getHistoryItemById(id);

                if (!active) return;

                if (data.uid !== user.uid) {
                    setError(
                        "You do not have permission to view this analysis."
                    );
                    return;
                }

                setItem(data);
                setTitle(data.title || "");

            } catch (err) {
                if (active) {
                    if (err.code === "permission-denied") {
                        setError(
                            "You do not have permission to view this analysis."
                        );
                    } else if (
                        err.message === "Analysis not found."
                    ) {
                        setError("Analysis not found.");
                    } else {
                        setError(
                            "Unable to load this analysis. Please try again."
                        );
                    }
                }

            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadAnalysis();

        return () => {
            active = false;
        };

    }, [id, user]);

    function handleEdit() {
        if (!item || saving) return;

        setTitle(item.title || "");
        setSaveError("");
        setSuccess("");
        setEditing(true);
    }

    function handleCancel() {
        if (saving) return;

        setTitle(item.title || "");
        setSaveError("");
        setEditing(false);
    }

    async function handleUpdate(event) {
        event.preventDefault();

        if (saving || !item || !user) return;

        setSaveError("");
        setSuccess("");

        if (item.uid !== user.uid) {
            setSaveError("Permission denied.");
            return;
        }

        const cleanTitle = title.trim();

        if (!cleanTitle) {
            setSaveError("Please enter a title.");
            return;
        }

        if (cleanTitle.length > 100) {
            setSaveError(
                "The title cannot exceed 100 characters."
            );
            return;
        }

        if (cleanTitle === item.title) {
            setSaveError("No changes to save.");
            return;
        }

        try {
            setSaving(true);

            const updatedTitle = await updateHistoryItem(
                id,
                cleanTitle
            );

            setItem((previousItem) => ({
                ...previousItem,
                title: updatedTitle
            }));

            setTitle(updatedTitle);
            setEditing(false);
            setSuccess("Analysis updated successfully!");

        } catch {
            setSaveError(
                "Unable to update this analysis. Please try again."
            );

        } finally {
            setSaving(false);
        }
    }

    return (
        <section className="details-page">

            <Link
                to="/history"
                className="details-back-link"
            >
                Back to History
            </Link>

            <div className="details-card">

                <h1>Analysis Details</h1>

                <ErrorMessage message={error} />

                {loading && (
                    <Loader message="Loading analysis details..." />
                )}

                {!loading && !error && item &&
                    user && item.uid === user.uid && (

                        <>

                            <div className="details-title-section">

                                <h2>Title</h2>

                                {!editing ? (

                                    <div className="details-title-row">

                                        <h3>{item.title}</h3>

                                        <button
                                            type="button"
                                            className="details-edit-button"
                                            onClick={handleEdit}
                                        >
                                            Edit Title
                                        </button>

                                    </div>

                                ) : (

                                    <form
                                        className="details-edit-form"
                                        onSubmit={handleUpdate}
                                        noValidate
                                    >

                                        <label htmlFor="title">
                                            Edit Title
                                        </label>

                                        <input
                                            type="text"
                                            id="title"
                                            name="title"
                                            value={title}
                                            onChange={(event) =>
                                                setTitle(event.target.value)
                                            }
                                            maxLength={100}
                                            disabled={saving}
                                            required
                                        />

                                        <p className="details-character-count">
                                            {title.length}/100 characters
                                        </p>

                                        <ErrorMessage message={saveError} />

                                        <div className="details-actions">

                                            <button
                                                type="submit"
                                                className="details-save-button"
                                                disabled={saving}
                                            >
                                                {saving
                                                    ? "Saving..."
                                                    : "Save Changes"}
                                            </button>

                                            <button
                                                type="button"
                                                className="details-cancel-button"
                                                onClick={handleCancel}
                                                disabled={saving}
                                            >
                                                Cancel
                                            </button>

                                        </div>

                                        {saving && (
                                            <Loader message="Saving your changes..." />
                                        )}

                                    </form>

                                )}

                                {success && (
                                    <div
                                        className="details-success"
                                        role="status"
                                    >
                                        {success}
                                    </div>
                                )}

                            </div>

                            <div className="details-metadata">

                                <p>
                                    <strong>Analysis Type:</strong>{" "}
                                    {item.analysisType}
                                </p>

                                <p>
                                    <strong>Created at:</strong>{" "}
                                    {item.createdAt?.toDate
                                        ? item.createdAt
                                            .toDate()
                                            .toLocaleString()
                                        : "Not available"}
                                </p>

                            </div>

                            <div className="details-section">

                                <h2>Original Resume</h2>

                                <div className="details-content">
                                    {item.resumeText}
                                </div>

                            </div>

                            <div className="details-section">

                                <h2>Analysis Result</h2>

                                <AnalysisResultBox analysis={item.analysis} />

                            </div>

                        </>

                    )}

            </div>

        </section>
    );
}

export default HistoryDetailsPage;