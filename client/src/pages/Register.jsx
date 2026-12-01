import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    Users,
    UserRound,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    LoaderCircle
} from "lucide-react";

import toast from "react-hot-toast";
import { registerUser } from "../api/authApi";
import { getApiErrorMessage } from "../utils/errorUtils";

function Register() {

    // Navigation
    const navigate = useNavigate();

    // Form state
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    // Validation errors
    const [errors, setErrors] = useState({});

    // Password visibility
    const [showPassword, setShowPassword] = useState(false);

    // Confirm Password visibility
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Form submission state
    const [isSubmitting, setIsSubmitting] = useState(false);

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

        if (!formData.name.trim()) {
            newErrors.name = "Full name is required";
        }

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
        } else if (formData.password.length < 6) {
            newErrors.password =
                "Password must be at least 6 characters";
        } else if (
            new TextEncoder().encode(formData.password).length > 72
        ) {
            newErrors.password =
                "Password must not exceed 72 bytes";
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword =
                "Please confirm your password";
        } else if (
            formData.password !== formData.confirmPassword
        ) {
            newErrors.confirmPassword =
                "Passwords do not match";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // Handle form submission
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (isSubmitting) return;

        if (!validateForm()) {
            toast.error("Please correct the form errors");
            return;
        }

        try {

            setIsSubmitting(true);

            const userData = {
                name: formData.name.trim(),
                email: formData.email.trim().toLowerCase(),
                password: formData.password
            };

            const response = await registerUser(userData);

            toast.success(
                response.message || "Account created successfully!"
            );

            navigate("/login", { replace: true });

        } catch (error) {

            const message = getApiErrorMessage(
                error,
                "Unable to register. Please try again."
            );

            if (error.response?.status === 409) {

                setErrors((previous) => ({
                    ...previous,
                    email: message
                }));

            }

            toast.error(message);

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
                        Create an account
                    </h1>

                    <p className="text-slate-500 text-sm mt-2">
                        Get started with your CRM workspace
                    </p>

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    noValidate
                >

                    {/* Full Name */}
                    <div>
                        <label
                            htmlFor="name"
                            className="block text-sm font-medium text-slate-700 mb-2"
                        >
                            Full Name
                        </label>

                        <div className="relative">

                            <UserRound
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                id="name"
                                type="text"
                                name="name"
                                placeholder="Enter your full name"
                                autoComplete="name"
                                value={formData.name}
                                onChange={handleChange}
                                className={inputClass("name")}
                            />

                        </div>

                        {errors.name && (
                            <p className="text-red-500 text-xs mt-1">
                                {errors.name}
                            </p>
                        )}
                    </div>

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
                                placeholder="Create a password"
                                autoComplete="new-password"
                                value={formData.password}
                                onChange={handleChange}
                                className={inputClass("password")}
                            />

                            <button
                                type="button"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                onClick={() => setShowPassword(!showPassword)}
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

                    {/* Confirm Password */}
                    <div>
                        <label
                            htmlFor="confirmPassword"
                            className="block text-sm font-medium text-slate-700 mb-2"
                        >
                            Confirm Password
                        </label>

                        <div className="relative">

                            <Lock
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                id="confirmPassword"
                                type={showConfirmPassword ? "text" : "password"}
                                name="confirmPassword"
                                placeholder="Confirm your password"
                                autoComplete="new-password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                className={inputClass("confirmPassword")}
                            />

                            <button
                                type="button"
                                aria-label={showConfirmPassword ? "Hide confirmation password" : "Show confirmation password"}
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                            >
                                {showConfirmPassword
                                    ? <EyeOff size={18} />
                                    : <Eye size={18} />
                                }
                            </button>

                        </div>

                        {errors.confirmPassword && (
                            <p className="text-red-500 text-xs mt-1">
                                {errors.confirmPassword}
                            </p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        aria-busy={isSubmitting}
                        className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {isSubmitting ? (
                            <>
                                <LoaderCircle
                                    size={20}
                                    className="animate-spin"
                                    aria-hidden="true"
                                />
                                Creating account...
                            </>
                        ) : (
                            <>
                                Create Account
                                <ArrowRight size={20} aria-hidden="true" />
                            </>
                        )}
                    </button>

                </form>

                {/* Login Link */}
                <p className="text-center text-sm text-slate-500 mt-6">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-blue-600 font-medium hover:underline"
                    >
                        Sign in
                    </Link>
                </p>

            </div>

        </div>
    );
}

export default Register;