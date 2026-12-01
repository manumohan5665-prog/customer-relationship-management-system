import { NavLink } from "react-router-dom";
import {
    Users,
    LayoutDashboard,
    UserRound,
    LogOut,
    X
} from "lucide-react";
import toast from "react-hot-toast";
import { useEffect } from "react";
import useAuth from "../hooks/useAuth";

function Sidebar({ isOpen = false, onClose = () => { } }) {

    // Auth context
    const { logout } = useAuth();

    // Navigation menu items
    const menuItems = [
        {
            name: "Dashboard",
            path: "/dashboard",
            icon: LayoutDashboard
        },
        {
            name: "Customers",
            path: "/customers",
            icon: Users
        },
        {
            name: "My Profile",
            path: "/profile",
            icon: UserRound
        }
    ];

    // Handle logout
    const handleLogout = () => {

        logout();

        onClose();

        toast.success("Logged out successfully!");

    };

    // Close mobile sidebar using Escape
    useEffect(() => {

        if (!isOpen) return;

        const handleEscape = (event) => {

            if (event.key === "Escape") {
                onClose();
            }

        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };

    }, [isOpen, onClose]);

    return (
        <>

            {/* Mobile overlay */}
            {isOpen && (
                <div
                    onClick={onClose}
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    aria-hidden="true"
                />
            )}

            {/* Sidebar */}
            <aside id="crm-sidebar"
                className={`fixed top-0 left-0 z-50
                h-dvh w-64 bg-slate-900 text-white
                flex flex-col transition-transform duration-300
                ${isOpen ? "translate-x-0" : "-translate-x-full"}
                lg:translate-x-0`}

            >

                {/* Logo */}
                <div className="flex items-center justify-between px-6 py-6 border-b border-slate-800">

                    <div className="flex items-center gap-3">

                        <div className="w-11 h-11 bg-blue-600 rounded-xl flex items-center justify-center">
                            <Users size={24} />
                        </div>

                        <div>
                            <h1 className="text-xl font-bold">
                                CRM
                            </h1>

                            <p className="text-xs text-slate-400">
                                Workspace
                            </p>
                        </div>

                    </div>

                    {/* Mobile close button */}
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close navigation menu"
                        className="lg:hidden text-slate-400 hover:text-white cursor-pointer"
                    >
                        <X size={24} />
                    </button>

                </div>

                {/* Navigation */}
                <nav
                    aria-label="Main navigation"
                    className="flex-1 px-4 py-6 overflow-y-auto"
                >

                    <p className="px-3 mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Workspace
                    </p>

                    <div className="space-y-2">

                        {menuItems.map((item) => {

                            const Icon = item.icon;

                            return (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    onClick={onClose}
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 px-4 py-3 rounded-lg
                                        text-sm font-medium transition-colors
                                        ${isActive
                                            ? "bg-blue-600 text-white"
                                            : "text-slate-300 hover:bg-slate-800 hover:text-white"
                                        }`
                                    }
                                >
                                    <Icon size={20} />

                                    <span>{item.name}</span>
                                </NavLink>
                            );
                        })}

                    </div>

                </nav>

                {/* Logout */}
                <div className="p-4 border-t border-slate-800">


                    <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors cursor-pointer"
                    >
                        <LogOut size={20} aria-hidden="true" />

                        <span>Logout</span>

                    </button>


                </div>

            </aside>

        </>
    );
}

export default Sidebar;