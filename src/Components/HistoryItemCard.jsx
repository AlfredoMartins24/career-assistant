import { Link } from "react-router-dom";

function HistoryItemCard({
    item,
    onDelete,
    deleting
}) {
    const formattedDate = item.createdAt ? item.createdAt.toDate().toLocaleString("pt-PT") : "Date unavailable";

    return (
        <article className="history-card">
            <h2>{item.title}</h2>

            <p className="history-type">{item.analysisType}</p>

            <p className="history-date">Created: {formattedDate}</p>

            <div className="history-actions">
                <Link to={`/history/${item.id}`} className="history-view-button">View Details</Link>

                <button type="button" className="history-delete-button" onClick={() => onDelete(item.id)} disabled={deleting}>
                    {deleting ? "Deleting..." : "Delete"}
                </button>
            </div>
        </article>
    );
}

export default HistoryItemCard;