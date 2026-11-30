import { useState } from "react";
import {
    UserRound,
    Mail,
    Phone,
    Building2,
    MapPin,
    Plus,
    Save
} from "lucide-react";

function CustomerForm({
    initialData = null,
    onSubmit,
    onCancel,
    isSubmitting = false
}) {

    // Determine whether the form is in edit mode
    const isEditMode = Boolean(initialData);

    // Form state
    const [formData, setFormData] = useState({
        name: initialData?.name || "",
        email: initialData?.email || "",
        phone: initialData?.phone || "",
        company: initialData?.company || "",
        address: initialData?.address || "",
        status: initialData?.status || "Lead",
        notes: initialData?.notes || ""
    });

    // Validation errors
    const [errors, setErrors] = useState({});

    // Handle input changes
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));

        // Clear the corresponding error
        setErrors((previous) => ({
            ...previous,
            [name]: ""
        }));

    };

    // Validate form
    const validateForm = () => {

        const newErrors = {};

        // Name validation
        if (!formData.name.trim()) {
            newErrors.name = "Customer name is required";
        }

        // Email validation
        if (!formData.email.trim()) {
            newErrors.email = "Email address is required";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                formData.email.trim()
            )
        ) {
            newErrors.email = "Enter a valid email address";
        }

        // Phone validation
        const phone = formData.phone.trim();
        const phoneDigits = phone.replace(/\D/g, "");

        if (!phone) {
            newErrors.phone = "Phone number is required";
        } else if (
            !/^\+?[\d\s()-]+$/.test(phone) ||
            phoneDigits.length < 7 ||
            phoneDigits.length > 15
        ) {
            newErrors.phone = "Enter a valid phone number";
        }

        // Status validation
        if (
            !["Lead", "Active", "Inactive"].includes(
                formData.status
            )
        ) {
            newErrors.status = "Select a valid status";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;

    };

    // Handle form submission
    const handleSubmit = (e) => {

        e.preventDefault();

        if (isSubmitting || !validateForm()) {
            return;
        }

        const customerData = {
            name: formData.name.trim(),
            email: formData.email.trim().toLowerCase(),
            phone: formData.phone.trim(),
            company: formData.company.trim(),
            address: formData.address.trim(),
            status: formData.status,
            notes: formData.notes.trim()
        };

        onSubmit(customerData);

    };

    // Reusable input styling
    const inputClass = (field, hasIcon = true) => {

        return `w-full border rounded-lg py-3 pr-3 text-sm text-slate-800 outline-none transition focus:ring-2 disabled:bg-slate-100 ${hasIcon ? "pl-11" : "pl-3"
            } ${errors[field]
                ? "border-red-500 focus:ring-red-100"
                : "border-slate-300 focus:border-blue-500 focus:ring-blue-100"
            }`;

    };

    return (

        <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5"
        >

            <fieldset
                disabled={isSubmitting}
                className="space-y-5 min-w-0"
            >

                {/* Name, Email, Phone and Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                    {/* Customer Name */}
                    <div>

                        <label
                            htmlFor="customer-name"
                            className="block text-sm font-medium text-slate-700 mb-2"
                        >
                            Full Name <span className="text-red-500">*</span>
                        </label>

                        <div className="relative">

                            <UserRound
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                            />

                            <input
                                id="customer-name"
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter customer name"
                                className={inputClass("name")}
                                required
                                aria-invalid={Boolean(errors.name)}
                                aria-describedby={errors.name ? "customer-name-error" : undefined}
                            />

                        </div>

                        {errors.name && (
                            <p
                                id="customer-name-error"
                                className="text-xs text-red-500 mt-1"
                            >
                                {errors.name}
                            </p>
                        )}

                    </div>

                    {/* Email Address */}
                    <div>

                        <label
                            htmlFor="customer-email"
                            className="block text-sm font-medium text-slate-700 mb-2"
                        >
                            Email Address <span className="text-red-500">*</span>
                        </label>

                        <div className="relative">

                            <Mail
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                            />

                            <input
                                id="customer-email"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter email address"
                                className={inputClass("email")}
                                required
                                aria-invalid={Boolean(errors.email)}
                                aria-describedby={errors.email ? "customer-email-error" : undefined}
                            />

                        </div>

                        {errors.email && (
                            <p
                                id="customer-email-error"
                                className="text-xs text-red-500 mt-1"
                            >
                                {errors.email}
                            </p>
                        )}

                    </div>

                    {/* Phone Number */}
                    <div>

                        <label
                            htmlFor="customer-phone"
                            className="block text-sm font-medium text-slate-700 mb-2"
                        >
                            Phone Number <span className="text-red-500">*</span>
                        </label>

                        <div className="relative">

                            <Phone
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                            />

                            <input
                                id="customer-phone"
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter phone number"
                                className={inputClass("phone")}
                                required
                                aria-invalid={Boolean(errors.phone)}
                                aria-describedby={errors.phone ? "customer-phone-error" : undefined}
                            />

                        </div>

                        {errors.phone && (
                            <p
                                id="customer-phone-error"
                                className="text-xs text-red-500 mt-1"
                            >
                                {errors.phone}
                            </p>
                        )}

                    </div>

                    {/* Company */}
                    <div>

                        <label
                            htmlFor="customer-company"
                            className="block text-sm font-medium text-slate-700 mb-2"
                        >
                            Company
                        </label>

                        <div className="relative">

                            <Building2
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                            />

                            <input
                                id="customer-company"
                                type="text"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                placeholder="Enter company name"
                                className={inputClass("company")}
                            />

                        </div>

                    </div>

                </div>

                {/* Address */}
                <div>

                    <label
                        htmlFor="customer-address"
                        className="block text-sm font-medium text-slate-700 mb-2"
                    >
                        Address
                    </label>

                    <div className="relative">

                        <MapPin
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                        />

                        <input
                            id="customer-address"
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="Enter customer address"
                            className={inputClass("address")}
                        />

                    </div>

                </div>

                {/* Status */}
                <div>

                    <label
                        htmlFor="customer-status"
                        className="block text-sm font-medium text-slate-700 mb-2"
                    >
                        Status
                    </label>

                    <select
                        id="customer-status"
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className={`${inputClass("status", false)} bg-white cursor-pointer`}
                        aria-invalid={Boolean(errors.status)}
                        aria-describedby={errors.status ? "customer-status-error" : undefined}
                    >
                        <option value="Lead">Lead</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>

                    {errors.status && (
                        <p
                            id="customer-status-error"
                            className="text-xs text-red-500 mt-1"
                        >
                            {errors.status}
                        </p>
                    )}

                </div>

                {/* Notes */}
                <div>

                    <label
                        htmlFor="customer-notes"
                        className="block text-sm font-medium text-slate-700 mb-2"
                    >
                        Notes
                    </label>

                    <textarea
                        id="customer-notes"
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Enter additional notes..."
                        className={`${inputClass("notes", false)} resize-y`}
                    />

                </div>

            </fieldset>

            <p className="text-xs text-slate-500">
                * Required fields
            </p>

            {/* Form Buttons */}
            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-5 border-t border-slate-200">

                <button
                    type="button"
                    onClick={onCancel}
                    disabled={isSubmitting}
                    className="px-5 py-3 border border-slate-300 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-50"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >

                    {isSubmitting ? (
                        "Saving..."
                    ) : isEditMode ? (
                        <>
                            <Save size={18} />
                            Save Changes
                        </>
                    ) : (
                        <>
                            <Plus size={18} />
                            Add Customer
                        </>
                    )}

                </button>

            </div>

        </form>

    );

}

export default CustomerForm;