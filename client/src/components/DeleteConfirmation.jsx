import { Trash2 } from "lucide-react";
import StatusBadge from "./StatusBadge";

function DeleteConfirmation({
    customer,
    onConfirm,
    onCancel,
    isDeleting = false
}) {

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

    return (

        <div className="space-y-6">

            {/* Warning Icon */}
            <div className="flex justify-center">

                <div className="w-16 h-16 rounded-full bg-red-100 text-red-600 flex items-center justify-center">

                    <Trash2 size={30} />

                </div>

            </div>

            {/* Confirmation Message */}
            <div className="text-center space-y-3">

                <h3 className="text-xl font-bold text-slate-900 wrap-break-word">
                    Delete {customer.name}?
                </h3>

                <p className="text-sm text-slate-500 leading-relaxed">
                    Are you sure you want to delete this customer?
                    This action cannot be undone.
                </p>

            </div>

            {/* Customer Preview */}
            <div className="flex flex-wrap items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl p-4">

                <div className="w-11 h-11 shrink-0 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold">

                    {getInitials(customer.name)}

                </div>

                <div className="flex-1 min-w-0">

                    <p className="text-sm font-semibold text-slate-800 wrap-break-word">
                        {customer.name}
                    </p>

                    <p className="text-xs text-slate-500 mt-1 break-all">
                        {customer.email}
                    </p>

                </div>

                <StatusBadge status={customer.status} />

            </div>

            {/* Action Buttons */}
            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-5 border-t border-slate-200">

                <button
                    type="button"
                    onClick={onCancel}
                    disabled={isDeleting}
                    className="px-5 py-3 border border-slate-300 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-50"
                >
                    Cancel
                </button>

                <button
                    type="button"
                    onClick={onConfirm}
                    disabled={isDeleting}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >

                    <Trash2 size={18} />

                    {isDeleting ? "Deleting..." : "Delete Customer"}

                </button>

            </div>

        </div>

    );

}

export default DeleteConfirmation;