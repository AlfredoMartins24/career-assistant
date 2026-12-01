
import { useEffect, useState } from "react";
import useAuth from "../Context/useAuth.js";
import HistoryList from "../Components/HistoryList";

import { getHistoryItemsByUser, deleteHistoryItem } from "../Services/historyService";

function HistoryPage() {
    const { user } = useAuth();
    const uid = user?.uid;

    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState(null);

    useEffect(() => {
        let active = true;

        async function loadHistory() {
            if (!uid) {
                if (active) {
                    setItems([]);
                    setLoading(false);
                }
                return;
            }

            setLoading(true);
            setError("");
            setItems([]);

            try {
                const history = await getHistoryItemsByUser(uid);

                if (active) {
                    setItems(history);
                }

            } catch (err) {
                if (active) {
                    setError(err.message);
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

    }, [uid]);

    async function handleDelete(id) {
        if (deletingId !== null) return;

        const confirmed = window.confirm(
            "Are you sure you want to delete this analysis?"
        );

        if (!confirmed) return;

        setDeletingId(id);
        setError("");

        try {
            await deleteHistoryItem(id);

            setItems((previousItems) =>
                previousItems.filter((item) => item.id !== id)
            );

        } catch (err) {
            setError(err.message);

        } finally {
            setDeletingId(null);
        }
    }

    return (
        <section className="history-page">
            <h1>Analysis History</h1>

            <p className="history-description">
                View and manage your saved analyses.
            </p>

            {error && (
                <div className="history-error" role="alert">
                    {error}
                </div>
            )}

            {loading ? (
                <p className="history-loading" role="status">
                    Loading history...
                </p>
            ) : (
                <HistoryList
                    items={items}
                    onDelete={handleDelete}
                    deletingId={deletingId}
                />
            )}
        </section>
    );
}

export default HistoryPage;