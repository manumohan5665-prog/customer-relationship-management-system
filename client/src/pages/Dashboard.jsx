import { useState, useEffect } from "react";

import {
    Users,
    UserCheck,
    UserPlus,
    UserX,
    LoaderCircle,
    AlertCircle,
    RefreshCw
} from "lucide-react";

import StatCard from "../components/StatCard";
import RecentCustomers from "../components/RecentCustomers";

import useAuth from "../hooks/useAuth";
import { getCustomers } from "../api/customerApi";
import { getApiErrorMessage } from "../utils/errorUtils";

function Dashboard() {

    const { user } = useAuth();

    const userId = user?.id;

    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [retryCount, setRetryCount] = useState(0);

    // Fetch customers from backend

    useEffect(() => {

        let cancelled = false;

        const fetchCustomers = async () => {

            try {

                setLoading(true);
                setError("");
                setCustomers([]);

                const response = await getCustomers();

                if (!cancelled) {
                    setCustomers(response.customers);
                }

            } catch (error) {

                if (!cancelled) {

                    setError(
                        getApiErrorMessage(
                            error,
                            "Unable to load dashboard. Please try again."
                        )
                    );

                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }

            }

        };

        if (userId) {
            fetchCustomers();
        }

        return () => {
            cancelled = true;
        };

    }, [userId, retryCount]);

    // Calculate dynamic statistics

    const totalCustomers = customers.length;

    const activeCustomers = customers.filter(
        (customer) => customer.status === "Active"
    ).length;

    const leads = customers.filter(
        (customer) => customer.status === "Lead"
    ).length;

    const inactiveCustomers = customers.filter(
        (customer) => customer.status === "Inactive"
    ).length;

    // Get five most recent customers

    const recentCustomers = [...customers]
        .sort(
            (a, b) =>
                new Date(b.createdAt) -
                new Date(a.createdAt)
        )
        .slice(0, 5);

    // Loading state

    if (loading) {

        return (

            <div
                role="status"
                className="flex flex-col items-center justify-center min-h-[60vh] gap-4"
            >

                <LoaderCircle
                    size={40}
                    className="animate-spin text-blue-600"
                    aria-hidden="true"
                />

                <p className="text-sm text-slate-500">
                    Loading dashboard...
                </p>

            </div>

        );

    }

    // Error state

    if (error) {

        return (

            <div className="flex items-center justify-center min-h-[60vh]">

                <div
                    role="alert"
                    className="bg-white border border-slate-200 rounded-xl p-8 text-center max-w-md w-full"
                >

                    <AlertCircle
                        size={44}
                        className="text-red-500 mx-auto mb-4"
                    />

                    <h2 className="text-lg font-semibold text-slate-900">
                        Unable to load dashboard
                    </h2>

                    <p className="text-sm text-slate-500 mt-2">
                        {error}
                    </p>

                    <button
                        type="button"
                        onClick={() =>
                            setRetryCount(
                                (previous) => previous + 1
                            )
                        }
                        className="inline-flex items-center gap-2 mt-6 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm"
                    >

                        <RefreshCw size={16} />

                        Try Again

                    </button>

                </div>

            </div>

        );

    }

    // Dashboard UI

    return (

        <div className="space-y-6">

            {/* Welcome Section */}

            <div>

                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">

                    Welcome back, {user?.name || "User"}!

                </h1>

                <p className="text-sm text-slate-500 mt-2">

                    Here's what's happening with your
                    customers today.

                </p>

            </div>

            {/* Statistics Cards */}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

                <StatCard
                    title="Total Customers"
                    value={totalCustomers}
                    icon={Users}
                    color="blue"
                    description="All registered customers"
                />

                <StatCard
                    title="Active Customers"
                    value={activeCustomers}
                    icon={UserCheck}
                    color="green"
                    description="Currently active customers"
                />

                <StatCard
                    title="Leads"
                    value={leads}
                    icon={UserPlus}
                    color="amber"
                    description="Potential customers"
                />

                <StatCard
                    title="Inactive Customers"
                    value={inactiveCustomers}
                    icon={UserX}
                    color="slate"
                    description="Currently inactive customers"
                />

            </div>

            {/* Recent Customers */}

            <RecentCustomers
                customers={recentCustomers}
            />

        </div>

    );

}

export default Dashboard;