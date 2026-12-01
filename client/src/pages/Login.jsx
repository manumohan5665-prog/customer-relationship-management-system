import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    Users,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    LoaderCircle
} from "lucide-react";

import toast from "react-hot-toast";
import useAuth from "../hooks/useAuth";
import { getApiErrorMessage } from "../utils/errorUtils";

function Login() {

    const navigate = useNavigate();

    const { login, loading } = useAuth();

    // Form state
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    // Validation errors
    const [errors, setErrors] = useState({});

    // Password visibility
    const [showPassword, setShowPassword] = useState(false);

    // Form submission state
    const [isSubmitting, setIsSubmitting] =
        useState(false);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: ""
        }));
    };

    // Validate form
    const validateForm = () => {
        const newErrors = {};

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                formData.email.trim()
            )
        ) {
            newErrors.email = "Enter a valid email address";
        }

        if (!formData.password.trim()) {
            newErrors.password = "Password is required";
        } else if (
            new TextEncoder().encode(formData.password).length > 72
        ) {
            newErrors.password =
                "Password must not exceed 72 bytes";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // Handle form submission
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (isSubmitting || loading) return;

        if (!validateForm()) {
            toast.error("Please correct the form errors");
            return;
        }

        try {

            setIsSubmitting(true);

            const credentials = {
                email: formData.email.trim().toLowerCase(),
                password: formData.password
            };

            const response = await login(credentials);

            toast.success(
                response.message || "Login successful!"
            );

            navigate("/dashboard", { replace: true });

        } catch (error) {

            toast.error(
                getApiErrorMessage(
                    error,
                    "Unable to sign in. Please try again."
                )
            );

        } finally {

            setIsSubmitting(false);

        }

    };

    // Reusable input styling
    const inputClass = (field) =>
        `w-full border rounded-lg py-3 pl-11 pr-11
        text-sm text-slate-900 outline-none transition
        focus:ring-2 ${errors[field]
            ? "border-red-500 focus:ring-red-200"
            : "border-slate-300 focus:border-blue-500 focus:ring-blue-100"
        }`;

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 sm:p-8">

                {/* Header */}
                <div className="text-center mb-8">

                    <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <Users size={28} className="text-white" />
                    </div>

                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                        Welcome back
                    </h1>

                    <p className="text-slate-500 text-sm mt-2">
                        Sign in to your CRM workspace
                    </p>

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    noValidate
                >

                    {/* Email Address */}
                    <div>

                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-slate-700 mb-2"
                        >
                            Email Address
                        </label>

                        <div className="relative">

                            <Mail
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                id="email"
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                autoComplete="email"
                                value={formData.email}
                                onChange={handleChange}
                                className={inputClass("email")}
                            />

                        </div>

                        {errors.email && (
                            <p className="text-red-500 text-xs mt-1">
                                {errors.email}
                            </p>
                        )}

                    </div>

                    {/* Password */}
                    <div>

                        <label
                            htmlFor="password"
                            className="block text-sm font-medium text-slate-700 mb-2"
                        >
                            Password
                        </label>

                        <div className="relative">

                            <Lock
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Enter your password"
                                autoComplete="current-password"
                                value={formData.password}
                                onChange={handleChange}
                                className={inputClass("password")}
                            />

                            <button
                                type="button"
                                aria-label={
                                    showPassword
                                        ? "Hide password"
                                        : "Show password"
                                }
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                            >
                                {showPassword
                                    ? <EyeOff size={18} />
                                    : <Eye size={18} />
                                }
                            </button>

                        </div>

                        {errors.password && (
                            <p className="text-red-500 text-xs mt-1">
                                {errors.password}
                            </p>
                        )}

                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isSubmitting || loading}
                        aria-busy={isSubmitting || loading}
                        className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {isSubmitting || loading ? (
                            <>
                                <LoaderCircle
                                    size={20}
                                    className="animate-spin"
                                    aria-hidden="true"
                                />

                                {loading ? "Checking session..." : "Signing in..."}
                            </>
                        ) : (
                            <>
                                Sign In
                                <ArrowRight
                                    size={20}
                                    aria-hidden="true"
                                />
                            </>
                        )}
                    </button>

                </form>

                {/* Registration Link */}
                <p className="text-center text-sm text-slate-500 mt-6">
                    Don't have an account?{" "}
                    <Link
                        to="/register"
                        className="text-blue-600 font-medium hover:underline"
                    >
                        Create account
                    </Link>
                </p>

            </div>

        </div>
    );
}

export default Login;