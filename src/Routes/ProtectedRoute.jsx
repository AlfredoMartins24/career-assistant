import { Navigate } from "react-router-dom";
import useAuth from "../Context/useAuth";
import Loader from "../Components/Loader";

function ProtectedRoute({ children }) {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <Loader message="Checking authentication..." />
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />
    }

    return children;
}

export default ProtectedRoute;