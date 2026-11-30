import { Link } from "react-router-dom";
import { ArrowRight, Users } from "lucide-react";

import StatusBadge from "./StatusBadge";

function RecentCustomers({ customers = [] }) {

    // Generate customer initials
    const getInitials = (name) => {
        return name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((word) => word.charAt(0))
            .join("")
            .toUpperCase();
    };

    return (
        <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">

            {/* Section Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">

                <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                        Recent Customers
                    </h3>

                    <p className="text-sm text-slate-500 mt-1">
                        Your recently added customers
                    </p>
                </div>

                <Link
                    to="/customers"
                    className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                    View All
                    <ArrowRight size={16} />
                </Link>

            </div>

            {/* Customer Table */}
            {customers.length > 0 ? (

                <div className="overflow-x-auto">

                    <table className="w-full min-w-[600px] text-left">

                        <thead className="bg-slate-50 border-y border-slate-200">

                            <tr className="text-sm text-slate-500">
                                <th scope="col" className="px-6 py-4 font-medium">
                                    Customer
                                </th>

                                <th scope="col" className="px-6 py-4 font-medium">
                                    Company
                                </th>

                                <th scope="col" className="px-6 py-4 font-medium">
                                    Status
                                </th>
                            </tr>

                        </thead>

                        <tbody className="divide-y divide-slate-100">

                            {customers.map((customer) => (

                                <tr
                                    key={customer._id}
                                    className="hover:bg-slate-50 transition-colors"
                                >

                                    {/* Customer Details */}
                                    <td className="px-6 py-4">

                                        <div className="flex items-center gap-3">

                                            <div className="w-10 h-10 shrink-0 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-semibold">
                                                {getInitials(customer.name)}
                                            </div>

                                            <div>
                                                <p className="text-sm font-semibold text-slate-800">
                                                    {customer.name}
                                                </p>

                                                <p className="text-xs text-slate-500 mt-1">
                                                    {customer.email}
                                                </p>
                                            </div>

                                        </div>

                                    </td>

                                    {/* Company */}
                                    <td className="px-6 py-4 text-sm text-slate-600">
                                        {customer.company || "—"}
                                    </td>

                                    {/* Status */}
                                    <td className="px-6 py-4">
                                        <StatusBadge
                                            status={customer.status}
                                        />
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            ) : (

                /* Empty State */
                <div className="flex flex-col items-center justify-center py-14 px-4 text-center">

                    <div className="w-14 h-14 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mb-4">
                        <Users size={28} />
                    </div>

                    <h4 className="font-semibold text-slate-800">
                        No customers yet
                    </h4>

                    <p className="text-sm text-slate-500 mt-2">
                        Your recently added customers will appear here.
                    </p>

                    <Link
                        to="/customers"
                        className="text-sm font-medium text-blue-600 hover:text-blue-700 mt-4"
                    >
                        Go to Customer Management
                    </Link>

                </div>

            )}

        </section>
    );
}

export default RecentCustomers;