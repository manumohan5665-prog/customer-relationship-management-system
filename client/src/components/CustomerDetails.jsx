import {
    Mail,
    Phone,
    Building2,
    MapPin,
    FileText,
    Calendar,
    Clock
} from "lucide-react";

import StatusBadge from "./StatusBadge";

function CustomerDetails({ customer, onClose }) {

    if (!customer) return null;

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

    // Format customer timestamps
    const formatDate = (date) => {

        if (!date) return "Not available";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Not available";
        }

        return parsedDate.toLocaleString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit",
            hour12: true
        });

    };

    // Customer information fields
    const details = [
        {
            label: "Email Address",
            value: customer.email,
            icon: Mail
        },
        {
            label: "Phone Number",
            value: customer.phone,
            icon: Phone
        },
        {
            label: "Company",
            value: customer.company,
            icon: Building2
        },
        {
            label: "Address",
            value: customer.address,
            icon: MapPin
        }
    ];

    return (

        <div className="space-y-6">

            {/* Customer Profile Header */}
            <div className="flex items-center gap-4">

                <div className="w-16 h-16 shrink-0 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-2xl font-bold">

                    {getInitials(customer.name)}

                </div>

                <div className="min-w-0">

                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 wrap-break-word">
                        {customer.name}
                    </h3>

                    <p className="text-sm text-slate-500 mt-1 wrap-break-word">
                        {customer.company || "No company specified"}
                    </p>

                    <div className="mt-2">
                        <StatusBadge status={customer.status} />
                    </div>

                </div>

            </div>

            {/* Customer Information */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-slate-200">

                {details.map((detail) => {

                    const Icon = detail.icon;

                    return (

                        <div
                            key={detail.label}
                            className="min-w-0"
                        >

                            <div className="flex items-center gap-2 text-slate-500 mb-2">

                                <Icon size={17} />

                                <span className="text-xs font-medium">
                                    {detail.label}
                                </span>

                            </div>

                            <p className="text-sm font-medium text-slate-800 wrap-break-word">

                                {detail.value || "Not provided"}

                            </p>

                        </div>

                    );

                })}

            </div>

            {/* Customer Notes */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">

                <div className="flex items-center gap-2 mb-3">

                    <FileText
                        size={18}
                        className="text-slate-500"
                    />

                    <h4 className="text-sm font-semibold text-slate-700">
                        Notes
                    </h4>

                </div>

                <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap wrap-break-word">

                    {customer.notes || "No notes available"}

                </p>

            </div>

            {/* Customer Timestamps */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-slate-200">

                <div>

                    <div className="flex items-center gap-2 text-slate-500 mb-2">

                        <Calendar size={16} />

                        <span className="text-xs font-medium">
                            Created At
                        </span>

                    </div>

                    <p className="text-sm text-slate-700">
                        {formatDate(customer.createdAt)}
                    </p>

                </div>

                <div>

                    <div className="flex items-center gap-2 text-slate-500 mb-2">

                        <Clock size={16} />

                        <span className="text-xs font-medium">
                            Last Updated
                        </span>

                    </div>

                    <p className="text-sm text-slate-700">
                        {formatDate(customer.updatedAt)}
                    </p>

                </div>

            </div>

            {/* Close Button */}
            <div className="flex justify-end pt-5 border-t border-slate-200">

                <button
                    type="button"
                    onClick={onClose}
                    className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors cursor-pointer"
                >
                    Close
                </button>

            </div>

        </div>

    );

}

export default CustomerDetails;