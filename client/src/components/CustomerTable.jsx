import { Eye, Pencil, Trash2, Users } from "lucide-react";

import StatusBadge from "./StatusBadge";

function CustomerTable({
    customers = [],
    onView,
    onEdit,
    onDelete
}) {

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

    // Empty state
    if (customers.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-16 px-4 text-center">

                <div className="w-14 h-14 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mb-4">
                    <Users size={28} />
                </div>

                <h4 className="font-semibold text-slate-800">
                    No customers found
                </h4>

                <p className="text-sm text-slate-500 mt-2">
                    Customer records will appear here.
                </p>

            </div>
        );
    }

    return (
        <div>

            {/* Responsive Table Container */}
            <div className="overflow-x-auto">

                <table className="w-full min-w-225 text-left">

                    {/* Table Header */}
                    <thead className="bg-slate-50 border-b border-slate-200">

                        <tr className="text-sm text-slate-500">

                            <th scope="col" className="px-6 py-4 font-medium">
                                Customer
                            </th>

                            <th scope="col" className="px-6 py-4 font-medium">
                                Phone
                            </th>

                            <th scope="col" className="px-6 py-4 font-medium">
                                Company
                            </th>

                            <th scope="col" className="px-6 py-4 font-medium">
                                Status
                            </th>

                            <th scope="col" className="px-6 py-4 font-medium">
                                Actions
                            </th>

                        </tr>

                    </thead>

                    {/* Table Body */}
                    <tbody className="divide-y divide-slate-100">

                        {customers.map((customer) => (

                            <tr
                                key={customer._id}
                                className="hover:bg-slate-50 transition-colors"
                            >

                                {/* Customer Name and Email */}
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

                                {/* Phone */}
                                <td className="px-6 py-4 text-sm text-slate-600 whitespace-nowrap">
                                    {customer.phone}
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

                                {/* Action Buttons */}
                                <td className="px-6 py-4">

                                    <div className="flex items-center gap-2">

                                        {/* View Button */}
                                        <button
                                            type="button"
                                            onClick={() => onView(customer)}
                                            title="View customer"
                                            aria-label={`View ${customer.name}`}
                                            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors cursor-pointer"
                                        >
                                            <Eye size={18} />
                                        </button>

                                        {/* Edit Button */}
                                        <button
                                            type="button"
                                            onClick={() => onEdit(customer)}
                                            title="Edit customer"
                                            aria-label={`Edit ${customer.name}`}
                                            className="p-2 rounded-lg text-blue-600 hover:bg-blue-100 transition-colors cursor-pointer"
                                        >
                                            <Pencil size={18} />
                                        </button>

                                        {/* Delete Button */}
                                        <button
                                            type="button"
                                            onClick={() => onDelete(customer)}
                                            title="Delete customer"
                                            aria-label={`Delete ${customer.name}`}
                                            className="p-2 rounded-lg text-red-600 hover:bg-red-100 transition-colors cursor-pointer"
                                        >
                                            <Trash2 size={18} />
                                        </button>

                                    </div>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

            {/* Table Footer */}
            <div className="px-6 py-4 border-t border-slate-200">

                <p className="text-sm text-slate-500">
                    Showing {customers.length} {customers.length === 1 ? "customer" : "customers"}
                </p>

            </div>

        </div>
    );
}

export default CustomerTable;