import { Link, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import useAuth from "../hooks/useAuth";
import { getInitials } from "../utils/userUtils";

function Header({ onMenuClick, isSidebarOpen = false }) {

    // Get current route
    const location = useLocation();

    // Page titles
    const pageTitles = {
        "/dashboard": "Dashboard",
        "/customers": "Customers",
        "/profile": "My Profile"
    };

    // Get page title based on current route
    const pageTitle =
        pageTitles[location.pathname] || "CRM Workspace";

    // Get user from auth context
    const { user } = useAuth();

    // Generate initials
    const initials = getInitials(user?.name);

    return (
        <header className="sticky top-0 z-30 bg-white border-b border-slate-200">

            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-4">

                {/* Left Section */}
                <div className="flex items-center gap-3 min-w-0">

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        onClick={onMenuClick}
                        aria-label="Open navigation menu"
                        aria-expanded={isSidebarOpen}
                        aria-controls="crm-sidebar"
                        className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
                    >
                        <Menu size={24} />
                    </button>

                    {/* Page Title */}
                    <div className="min-w-0">

                        <h1 className="text-lg sm:text-xl font-bold text-slate-900 truncate">
                            {pageTitle}
                        </h1>

                        <p className="hidden sm:block text-xs text-slate-500 mt-1">
                            Manage your CRM workspace
                        </p>

                    </div>

                </div>

                {/* Right Section */}
                <Link
                    to="/profile"
                    aria-label="Open my profile"
                    className="flex items-center gap-3 shrink-0 hover:bg-slate-100 rounded-lg p-2 transition-colors"
                >

                    {/* User Avatar */}
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold text-sm">
                        {initials}
                    </div>

                    {/* User Details */}
                    <div className="hidden sm:block">

                        <p className="text-sm font-semibold text-slate-800">
                            {user.name}
                        </p>

                        <p className="text-xs text-slate-500">
                            My account
                        </p>

                    </div>

                </Link>

            </div>

        </header>
    );
}

export default Header;