import { Navigate, Outlet } from "react-router-dom";

import useAuth from "../hooks/useAuth";
import PageLoader from "../components/PageLoader";

function ProtectedRoute() {

    const {
        isAuthenticated,
        loading
    } = useAuth();

    if (loading) {

        return (
            <PageLoader
                message="Checking your session..."
            />
        );

    }

    if (!isAuthenticated) {

        return <Navigate to="/login" replace />;

    }

    return <Outlet />;

}

export default ProtectedRoute;