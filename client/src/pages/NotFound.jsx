import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4">

            <h1 className="text-7xl font-bold text-blue-600">
                404
            </h1>

            <h2 className="text-2xl font-semibold text-slate-900 mt-4">
                Page Not Found
            </h2>

            <p className="text-slate-500 mt-2 mb-6 text-center">
                The page you are looking for does not exist.
            </p>

            <Link
                to="/login"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
            >
                Back to Login
            </Link>

        </div>
    );
}

export default NotFound;