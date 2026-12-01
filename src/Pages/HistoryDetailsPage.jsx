
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
    getHistoryItemById,
    updateHistoryItem
} from "../services/historyService.js";

function HistoryDetailsPage() {
    const { id } = useParams();

    // Document states
    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Editing states
    const [title, setTitle] = useState("");
    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState("");
    const [success, setSuccess] = useState("");

    // Load analysis from Firestore
    useEffect(() => {
        let active = true;

        async function loadHistoryItem() {
            setLoading(true);
            setError("");
            setItem(null);
            setEditing(false);
            setSaving(false);
            setSaveError("");
            setSuccess("");

            try {
                const historyItem =
                    await getHistoryItemById(id);

                if (active) {
                    setItem(historyItem);
                    setTitle(historyItem.title);
                }

            } catch (err) {
                if (active) {
                    if (err.code === "permission-denied") {
                        setError(
                            "Analysis not found or access denied."
                        );
                    } else {
                        setError(
                            err.message || "Unable to load analysis."
                        );
                    }
                }

            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadHistoryItem();

        return () => {
            active = false;
        };

    }, [id]);

    // Start editing
    function handleEdit() {
        setTitle(item.title);
        setEditing(true);
        setSaveError("");
        setSuccess("");
    }

    // Cancel editing
    function handleCancel() {
        setTitle(item.title);
        setEditing(false);
        setSaveError("");
    }

    // Save updated title
    async function handleSave(event) {
        event.preventDefault();

        if (saving || !item) return;

        setSaveError("");
        setSuccess("");

        if (!title.trim()) {
            setSaveError("Please enter a title.");
            return;
        }

        if (title.trim().length > 100) {
            setSaveError(
                "The title cannot exceed 100 characters."
            );
            return;
        }

        setSaving(true);

        try {
            const updatedTitle =
                await updateHistoryItem(id, title);

            setItem((previousItem) => ({
                ...previousItem,
                title: updatedTitle
            }));

            setTitle(updatedTitle);
            setEditing(false);
            setSuccess("Title updated successfully!");

        } catch (err) {
            setSaveError(
                err.message || "Unable to update title."
            );

        } finally {
            setSaving(false);
        }
    }

    // Loading state
    if (loading) {
        return (
            <section className="details-page">
                <p className="details-loading" role="status">
                    Loading analysis...
                </p>
            </section>
        );
    }

    // Error state
    if (error || !item) {
        return (
            <section className="details-page">
                <div className="details-error" role="alert">
                    {error || "Analysis not found."}
                </div>

                <Link
                    to="/history"
                    className="details-back-link"
                >
                    Back to History
                </Link>
            </section>
        );
    }

    // Format creation date
    const formattedDate = item.createdAt
        ? item.createdAt.toDate().toLocaleString("pt-PT")
        : "Date unavailable";

    return (
        <section className="details-page">

            <Link
                to="/history"
                className="details-back-link"
            >
                &larr; Back to History
            </Link>

            <div className="details-card">

                <h1>Analysis Details</h1>

                <div className="details-title-section">

                    <h2>Title</h2>

                    {editing ? (
                        <form
                            className="details-edit-form"
                            onSubmit={handleSave}
                            noValidate
                        >
                            <label htmlFor="analysisTitle">
                                Analysis Title
                            </label>

                            <input
                                id="analysisTitle"
                                name="analysisTitle"
                                type="text"
                                value={title}
                                maxLength={100}
                                onChange={(event) =>
                                    setTitle(event.target.value)
                                }
                                disabled={saving}
                            />

                            <small className="details-character-count">
                                {title.length}/100 characters
                            </small>

                            {saveError && (
                                <div
                                    className="details-error"
                                    role="alert"
                                >
                                    {saveError}
                                </div>
                            )}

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
                        </form>
                    ) : (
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
                        <strong>Analysis Type: </strong>
                        {item.analysisType}
                    </p>

                    <p>
                        <strong>Created: </strong>
                        {formattedDate}
                    </p>

                </div>

                <div className="details-section">

                    <h2>Original Resume</h2>

                    <div className="details-content">
                        {item.resumeText}
                    </div>

                </div>

                <div className="details-section">

                    <h2>AI Analysis</h2>

                    <div className="details-content">
                        {item.analysis}
                    </div>

                </div>

            </div>

        </section>
    );
}

export default HistoryDetailsPage;