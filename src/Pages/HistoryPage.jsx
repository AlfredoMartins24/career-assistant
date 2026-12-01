import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import useAuth from "../Context/useAuth.js";

import {
    getHistoryItemsByUser,
    deleteHistoryItem
} from "../Services/historyService.js";

import HistoryList from "../Components/HistoryList.jsx";
import Loader from "../Components/Loader.jsx";
import ErrorMessage from "../Components/ErrorMessage.jsx";

function HistoryPage() {
    const { user } = useAuth();

    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [deletingId, setDeletingId] = useState(null);
    const [deleteError, setDeleteError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        let active = true;

        async function loadHistory() {
            setHistory([]);
            setError("");
            setDeleteError("");
            setSuccess("");

            if (!user) {
                setLoading(false);
                return;
            }

            try {
                setLoading(true);

                const items = await getHistoryItemsByUser(
                    user.uid
                );

                if (active) {
                    setHistory(items);
                }

            } catch {
                if (active) {
                    setError(
                        "Unable to load your history. Please try again."
                    );
                }

            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadHistory();

        return () => {
            active = false;
        };

    }, [user]);

    async function handleDelete(id) {
        if (deletingId || !user) return;

        const confirmed = window.confirm(
            "Are you sure you want to delete this analysis?"
        );

        if (!confirmed) return;

        setDeleteError("");
        setSuccess("");

        try {
            setDeletingId(id);

            await deleteHistoryItem(id);

            setHistory((previousHistory) =>
                previousHistory.filter(
                    (item) => item.id !== id
                )
            );

            setSuccess("Analysis deleted successfully!");

        } catch {
            setDeleteError(
                "Unable to delete this analysis. Please try again."
            );

        } finally {
            setDeletingId(null);
        }
    }

    return (
        <section className="history-page">

            <h1>Analysis History</h1>

            <p className="history-description">
                View and manage your saved resume analyses.
            </p>

            <ErrorMessage message={error} />

            <ErrorMessage message={deleteError} />

            {success && (
                <div
                    className="success-message"
                    role="status"
                >
                    {success}
                </div>
            )}

            {loading && (
                <Loader message="Loading your history..." />
            )}

            {!loading && !error && !user && (
                <p>
                    You must be logged in.{" "}
                    <Link to="/login">Login</Link>
                </p>
            )}

            {!loading && !error && user &&
                history.length === 0 && (

                <div className="history-empty">

                    <h2>No analyses yet</h2>

                    <p>
                        You have not saved any resume analyses.
                    </p>

                    <Link
                        to="/analyze"
                        className="btn btn-primary"
                    >
                        Analyze Resume
                    </Link>

                </div>

            )}

            {!loading && !error && user &&
                history.length > 0 && (

                <HistoryList
                    items={history}
                    onDelete={handleDelete}
                    deletingId={deletingId}
                />

            )}

            {deletingId && (
                <Loader message="Deleting analysis..." />
            )}

        </section>
    );
}

export default HistoryPage;