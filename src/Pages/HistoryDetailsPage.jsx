import { useParams, Link } from "react-router-dom";

function HistoryDetailsPage() {
    const { id } = useParams();

    return (
        <section className="page">
            <h1>Analysis Details</h1>

            <p>Analysis ID: {id}</p>

            <Link to="/history">Back to History</Link>
        </section>
    );
}

export default HistoryDetailsPage;