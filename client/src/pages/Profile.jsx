import {
    UserRound,
    Mail,
    Calendar,
    ShieldCheck,
    Lock,
    KeyRound
} from "lucide-react";

function Profile() {

    // Temporary user data
    const user = {
        name: "Test User",
        email: "testuser@example.com",
        createdAt: null
    };

    // Generate user initials
    const getInitials = (name) => {
        return name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((word) => word.charAt(0))
            .join("")
            .toUpperCase();
    };

    // Format account creation date
    const formatDate = (date) => {

        if (!date) return "Not available";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Not available";
        }

        return parsedDate.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    };

    // Personal information fields
    const profileDetails = [
        {
            label: "Full Name",
            value: user.name,
            icon: UserRound
        },
        {
            label: "Email Address",
            value: user.email,
            icon: Mail
        },
        {
            label: "Member Since",
            value: formatDate(user.createdAt),
            icon: Calendar
        },
        {
            label: "Account Type",
            value: "CRM Member",
            icon: ShieldCheck
        }
    ];

    return (

        <div className="space-y-6">

            {/* Page Heading */}
            <div>

                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                    My Profile
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                    View your personal account information.
                </p>

            </div>

            {/* Profile Header Card */}
            <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">

                {/* Profile Banner */}
                <div className="h-28 sm:h-36 bg-linear-to-r from-blue-700 to-blue-400" />

                <div className="px-5 sm:px-8 pb-6">

                    {/* Profile Avatar */}
                    <div className="-mt-10 relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-blue-100 border-4 border-white text-blue-600 flex items-center justify-center text-3xl font-bold shadow-sm">

                        {getInitials(user.name)}

                    </div>

                    {/* User Information */}
                    <div className="mt-4">

                        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 wrap-break-word">

                            {user.name}

                        </h3>

                        <p className="text-sm text-slate-500 mt-1 break-all">

                            {user.email}

                        </p>

                        <span className="inline-flex items-center gap-1.5 mt-3 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">

                            <ShieldCheck size={14} />

                            CRM Member

                        </span>

                    </div>

                </div>

            </section>

            {/* Personal Information */}
            <section className="bg-white border border-slate-200 rounded-xl shadow-sm">

                <div className="flex items-center gap-3 p-5 sm:p-6 border-b border-slate-200">

                    <UserRound
                        size={22}
                        className="text-blue-600"
                    />

                    <h3 className="text-lg font-semibold text-slate-900">
                        Personal Information
                    </h3>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-5 sm:p-6">

                    {profileDetails.map((detail) => {

                        const Icon = detail.icon;

                        return (

                            <div
                                key={detail.label}
                                className="min-w-0"
                            >

                                <div className="flex items-center gap-2 text-slate-500 mb-2">

                                    <Icon size={17} />

                                    <span className="text-sm">
                                        {detail.label}
                                    </span>

                                </div>

                                <p className="text-sm font-semibold text-slate-800 wrap-break-word">

                                    {detail.value}

                                </p>

                            </div>

                        );

                    })}

                </div>

            </section>

            {/* Account Security */}
            <section className="bg-white border border-slate-200 rounded-xl shadow-sm">

                <div className="flex items-center gap-3 p-5 sm:p-6 border-b border-slate-200">

                    <ShieldCheck
                        size={22}
                        className="text-blue-600"
                    />

                    <h3 className="text-lg font-semibold text-slate-900">
                        Account Security
                    </h3>

                </div>

                <div className="p-5 sm:p-6 space-y-5">

                    {/* Password Information */}
                    <div className="flex items-start gap-4">

                        <div className="w-11 h-11 shrink-0 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center">

                            <Lock size={20} />

                        </div>

                        <div>

                            <h4 className="text-sm font-semibold text-slate-800">
                                Password
                            </h4>

                            <p className="text-sm text-slate-500 mt-1">
                                Your password is never displayed
                                in your profile.
                            </p>

                        </div>

                    </div>

                    <div className="border-t border-slate-200" />

                    {/* Authentication Information */}
                    <div className="flex items-start gap-4">

                        <div className="w-11 h-11 shrink-0 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center">

                            <KeyRound size={20} />

                        </div>

                        <div>

                            <h4 className="text-sm font-semibold text-slate-800">
                                Authentication
                            </h4>

                            <p className="text-sm text-slate-500 mt-1">
                                JWT authentication integration pending.
                            </p>

                        </div>

                    </div>

                </div>

            </section>

            {/* Temporary Demo Notice */}
            <p className="text-xs text-slate-500">
                Demo profile — API integration pending.
            </p>

        </div>

    );

}

export default Profile;