function StatCard({
    title,
    value,
    icon: Icon,
    color = "blue",
    description
}) {

    // Available color themes
    const colorStyles = {
        blue: "bg-blue-100 text-blue-600",
        green: "bg-green-100 text-green-600",
        amber: "bg-amber-100 text-amber-600",
        slate: "bg-slate-200 text-slate-600"
    };

    return (
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300">

            {/* Icon */}
            <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${colorStyles[color] || colorStyles.blue
                    }`}
            >
                <Icon size={24} />
            </div>

            {/* Card Title */}
            <p className="text-sm font-medium text-slate-500">
                {title}
            </p>

            {/* Card Value */}
            <h3 className="text-3xl font-bold text-slate-900 mt-2">
                {value}
            </h3>

            {/* Description */}
            {description && (
                <p className="text-xs text-slate-500 mt-2">
                    {description}
                </p>
            )}

        </div>
    );
}

export default StatCard;