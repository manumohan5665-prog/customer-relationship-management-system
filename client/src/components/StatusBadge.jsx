function StatusBadge({ status }) {

    const statusStyles = {
        Active: "bg-green-100 text-green-700",
        Lead: "bg-amber-100 text-amber-700",
        Inactive: "bg-slate-200 text-slate-600"
    };

    return (
        <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${statusStyles[status] ||
                "bg-slate-100 text-slate-600"
                }`}
        >
            {status || "Unknown"}
        </span>
    );
}

export default StatusBadge;