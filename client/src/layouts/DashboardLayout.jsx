import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

function DashboardLayout() {

    // Mobile sidebar state
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-100">

            {/* Sidebar */}
            <Sidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            {/* Main Content Area */}
            <div className="lg:ml-64 min-w-0">

                {/* Header */}
                <Header
                    onMenuClick={() => setSidebarOpen(true)}
                />

                {/* Dynamic Page Content */}
                <main className="p-4 sm:p-6">
                    <Outlet />
                </main>

            </div>

        </div>
    );
}

export default DashboardLayout;