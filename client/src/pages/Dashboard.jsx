import {
    Users,
    UserCheck,
    UserPlus,
    UserX
} from "lucide-react";

import StatCard from "../components/StatCard";
import RecentCustomers from "../components/RecentCustomers";

function Dashboard() {

    // Temporary statistics data
    const stats = [
        {
            title: "Total Customers",
            value: 24,
            icon: Users,
            color: "blue",
            description: "All registered customers"
        },
        {
            title: "Active Customers",
            value: 15,
            icon: UserCheck,
            color: "green",
            description: "Currently active customers"
        },
        {
            title: "Leads",
            value: 6,
            icon: UserPlus,
            color: "amber",
            description: "Potential customers"
        },
        {
            title: "Inactive Customers",
            value: 3,
            icon: UserX,
            color: "slate",
            description: "Currently inactive customers"
        }
    ];

    // Temporary recent customers
    const recentCustomers = [
        {
            _id: "1",
            name: "Arjun Kumar",
            email: "arjun@example.com",
            company: "ABC Technologies",
            status: "Lead"
        },
        {
            _id: "2",
            name: "Priya Nair",
            email: "priya@example.com",
            company: "Tech Solutions",
            status: "Active"
        },
        {
            _id: "3",
            name: "Rahul Menon",
            email: "rahul@example.com",
            company: "Creative Solutions",
            status: "Inactive"
        },
        {
            _id: "4",
            name: "Anjali Thomas",
            email: "anjali@example.com",
            company: "Digital Hub",
            status: "Active"
        }
    ];

    return (
        <div className="space-y-6">

            {/* Welcome Section */}
            <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                    Welcome back, Test User!
                </h2>

                <p className="text-slate-500 mt-2">
                    Here's what's happening with your customers.
                </p>

                <p className="text-xs text-slate-500 mt-2">
                    Demo data — API integration pending
                </p>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">

                {stats.map((stat) => (
                    <StatCard
                        key={stat.title}
                        title={stat.title}
                        value={stat.value}
                        icon={stat.icon}
                        color={stat.color}
                        description={stat.description}
                    />
                ))}

            </div>

            {/* Recent Customers */}
            <RecentCustomers
                customers={recentCustomers}
            />

        </div>
    );
}

export default Dashboard;