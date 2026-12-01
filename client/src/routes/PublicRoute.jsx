import { Navigate, Outlet } from "react-router-dom";

import useAuth from "../hooks/useAuth";
import PageLoader from "../components/PageLoader";

function PublicRoute() {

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

    if (isAuthenticated) {

        return <Navigate to="/dashboard" replace />;

    }

    return <Outlet />;

}

export default PublicRoute;