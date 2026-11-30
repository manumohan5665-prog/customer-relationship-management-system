import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

function DashboardLayout() {

    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (

        <div className="min-h-screen bg-slate-100">

            {/* Accessibility Skip Link */}
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:bg-blue-600 focus:text-white focus:px-4 focus:py-3 focus:rounded-lg"
            >
                Skip to main content
            </a>

            {/* Sidebar */}
            <Sidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            {/* Main Layout */}
            <div className="lg:ml-64 min-w-0">

                <Header
                    onMenuClick={() => setSidebarOpen(true)}
                    isSidebarOpen={sidebarOpen}
                />

                {/* Main Page Content */}
                <main
                    id="main-content"
                    tabIndex={-1}
                    className="p-4 sm:p-6"
                >

                    <Outlet />

                </main>

            </div>

        </div>

    );

}

export default DashboardLayout;