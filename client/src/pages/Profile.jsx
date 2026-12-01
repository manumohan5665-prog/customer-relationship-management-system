import {
    UserRound,
    Mail,
    Calendar,
    ShieldCheck,
    Lock,
    KeyRound
} from "lucide-react";

import useAuth from "../hooks/useAuth";

import {
    getInitials,
    formatDate
} from "../utils/userUtils";

function Profile() {

    const { user } = useAuth();

    const initials = getInitials(user?.name);

    const profileDetails = [
        {
            label: "Full Name",
            value: user?.name || "Not available",
            icon: UserRound
        },
        {
            label: "Email Address",
            value: user?.email || "Not available",
            icon: Mail
        },
        {
            label: "Member Since",
            value: formatDate(user?.createdAt),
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

                <h2 className="text-2xl font-bold text-slate-900">
                    My Profile
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                    View your personal account information.
                </p>

            </div>

            {/* Profile Header */}

            <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">

                <div className="h-28 sm:h-36 bg-linear-to-r from-blue-700 to-blue-400" />

                <div className="px-5 sm:px-8 pb-6">

                    <div className="flex flex-col sm:flex-row sm:items-end gap-4">

                        <div className="-mt-12 relative w-24 h-24 rounded-full bg-blue-100 border-4 border-white flex items-center justify-center shrink-0">

                            <span className="text-3xl font-bold text-blue-700">
                                {initials}
                            </span>

                        </div>

                        <div className="flex-1 min-w-0">

                            <h3 className="text-xl font-bold text-slate-900 wrap-break-word">
                                {user?.name || "User"}
                            </h3>

                            <p className="text-sm text-slate-500 mt-1 break-all">
                                {user?.email}
                            </p>

                        </div>

                        <span className="self-start sm:self-auto inline-flex items-center gap-2 bg-green-100 text-green-700 text-xs font-medium px-3 py-2 rounded-full whitespace-nowrap">

                            <ShieldCheck size={16} />

                            CRM Member

                        </span>

                    </div>

                </div>

            </section>

            {/* Personal Information */}

            <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 sm:p-6">

                <h3 className="text-lg font-semibold text-slate-900">
                    Personal Information
                </h3>

                <p className="text-sm text-slate-500 mt-1 mb-6">
                    Your registered account details.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                    {profileDetails.map((detail) => {

                        const Icon = detail.icon;

                        return (

                            <div
                                key={detail.label}
                                className="flex items-start gap-4 bg-slate-50 border border-slate-100 rounded-lg p-4 min-w-0"
                            >

                                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">

                                    <Icon size={20} />

                                </div>

                                <div className="min-w-0">

                                    <p className="text-xs text-slate-500">
                                        {detail.label}
                                    </p>

                                    <p className="text-sm font-medium text-slate-900 mt-1 wrap-break-word">
                                        {detail.value}
                                    </p>

                                </div>

                            </div>

                        );

                    })}

                </div>

            </section>

            {/* Account Security */}

            <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 sm:p-6">

                <h3 className="text-lg font-semibold text-slate-900">
                    Account Security
                </h3>

                <div className="space-y-5 mt-5">

                    <div className="flex items-start gap-4">

                        <div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center shrink-0">

                            <Lock size={20} />

                        </div>

                        <div>

                            <h4 className="text-sm font-medium text-slate-900">
                                Password Protection
                            </h4>

                            <p className="text-sm text-slate-500 mt-1">
                                Your password is securely hashed and is never displayed in your profile.
                            </p>

                        </div>

                    </div>

                    <div className="flex items-start gap-4">

                        <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">

                            <KeyRound size={20} />

                        </div>

                        <div>

                            <h4 className="text-sm font-medium text-slate-900">
                                JWT Authentication
                            </h4>

                            <p className="text-sm text-slate-500 mt-1">
                                Your account uses token-based authentication to access protected resources.
                            </p>

                        </div>

                    </div>

                </div>

            </section>

        </div>

    );

}

export default Profile;