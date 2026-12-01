import { Link } from "react-router-dom";
import HistoryItemCard from "./HistoryItemCard";

function HistoryList ({items, onDelete, deletingId}) {
    if (items.length === 0) {
        return (
            <div className="history-empty">
                <h2>No saved analyses yet</h2>

                <p>Analyze a resume and save the result to start building your history.</p>

                <Link to="/analyze" className="history-view-button">Analyze Resume</Link>
            </div>
        );
    }

    return (
        <div className="history-list">
            {items.map((item) => (
                <HistoryItemCard
                    key={item.id}
                    item={item}
                    onDelete={onDelete}
                    deleting={deletingId !== null}
                />
            ))}
        </div>
    );
}

export default HistoryList;