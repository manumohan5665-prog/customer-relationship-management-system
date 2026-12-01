import { useState, useEffect } from "react";
import {
    Plus,
    Users,
    UserCheck,
    UserPlus,
    UserX,
    Search,
    X,
    Filter,
    LoaderCircle,
    AlertCircle,
    RefreshCw
} from "lucide-react";
import toast from "react-hot-toast";

import StatCard from "../components/StatCard";
import CustomerTable from "../components/CustomerTable";
import Modal from "../components/Modal";
import CustomerForm from "../components/CustomerForm";
import CustomerDetails from "../components/CustomerDetails";
import DeleteConfirmation from "../components/DeleteConfirmation";
import {
    getCustomers,
    createCustomer,
    getCustomerById,
    updateCustomer,
    deleteCustomer
} from "../api/customerApi";
import useAuth from "../hooks/useAuth";
import { getApiErrorMessage } from "../utils/errorUtils";

function Customers() {

    // Customer state
    const { user } = useAuth();

    const userId = user?.id;

    const [customers, setCustomers] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [retryCount, setRetryCount] = useState(0);

    // Search state
    const [searchTerm, setSearchTerm] = useState("");

    // Status filter state
    const [statusFilter, setStatusFilter] = useState("All");

    // Add Customer modal state
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    // View Customer state
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [isViewing, setIsViewing] = useState(false);
    const [viewError, setViewError] = useState("");
    const [viewCustomerId, setViewCustomerId] = useState(null);

    // Edit Customer state
    const [editingCustomer, setEditingCustomer] = useState(null);
    const [isUpdating, setIsUpdating] = useState(false);

    // Delete Customer state
    const [deletingCustomer, setDeletingCustomer] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);

    // Form submission state
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Fetch customers from API
    useEffect(() => {

        let cancelled = false;

        const fetchCustomers = async () => {

            try {

                setLoading(true);
                setError("");
                setCustomers([]);

                const response = await getCustomers();

                if (!cancelled) {

                    setCustomers(response.customers);

                }

            } catch (error) {

                if (!cancelled) {

                    setError(
                        getApiErrorMessage(
                            error,
                            "Unable to fetch customers. Please try again."
                        )
                    );

                }

            } finally {

                if (!cancelled) {

                    setLoading(false);

                }

            }

        };

        if (userId) {

            fetchCustomers();

        }

        return () => {

            cancelled = true;

        };

    }, [userId, retryCount]);

    // Calculate customer statistics
    const totalCustomers = customers.length;

    const activeCustomers = customers.filter(
        (customer) => customer.status === "Active"
    ).length;

    const leadCustomers = customers.filter(
        (customer) => customer.status === "Lead"
    ).length;

    const inactiveCustomers = customers.filter(
        (customer) => customer.status === "Inactive"
    ).length;

    // Normalize search input
    const normalizedSearch = searchTerm.trim().toLowerCase();

    // Combined search and status filtering
    const filteredCustomers = customers.filter((customer) => {

        // Check whether customer matches search
        const matchesSearch =
            customer.name.toLowerCase().includes(normalizedSearch) ||
            customer.email.toLowerCase().includes(normalizedSearch) ||
            customer.phone.toLowerCase().includes(normalizedSearch) ||
            (customer.company || "").toLowerCase().includes(normalizedSearch);

        // Check whether customer matches status
        const matchesStatus =
            statusFilter === "All" ||
            customer.status === statusFilter;

        // Customer must match both conditions
        return matchesSearch && matchesStatus;

    });

    // Open Add Customer modal handler
    const handleAddCustomer = () => {
        setIsAddModalOpen(true);
    };

    // Close Add Customer modal handler
    const handleCloseAddModal = () => {

        if (isSubmitting) return;

        setIsAddModalOpen(false);

    };

    // Add Customer functionality
    const handleCustomerSubmit = async (customerData) => {

        if (isSubmitting) return;

        try {

            setIsSubmitting(true);

            const response = await createCustomer(customerData);

            setCustomers((previousCustomers) => [
                response.customer,
                ...previousCustomers
            ]);

            setSearchTerm("");
            setStatusFilter("All");

            setIsAddModalOpen(false);

            toast.success(
                response.message || "Customer added successfully!"
            );

        } catch (error) {

            toast.error(
                getApiErrorMessage(
                    error,
                    "Unable to add customer. Please try again."
                )
            );

        } finally {

            setIsSubmitting(false);

        }

    };

    // View Customer functionality
    const handleViewCustomer = async (customer) => {

        if (isViewing) return;

        setIsViewModalOpen(true);
        setIsViewing(true);
        setSelectedCustomer(null);
        setViewError("");
        setViewCustomerId(customer._id);

        try {

            const response = await getCustomerById(
                customer._id
            );

            setSelectedCustomer(response.customer);

        } catch (error) {

            setViewError(
                getApiErrorMessage(
                    error,
                    "Unable to fetch customer details. Please try again."
                )
            );

        } finally {

            setIsViewing(false);

        }

    };

    // Close View Customer modal
    const handleCloseViewModal = () => {

        if (isViewing) return;

        setIsViewModalOpen(false);
        setSelectedCustomer(null);
        setViewError("");
        setViewCustomerId(null);

    };

    // Open Edit Customer modal
    const handleEditCustomer = (customer) => {

        setEditingCustomer(customer);

    };

    // Close Edit Customer modal
    const handleCloseEditModal = () => {

        if (isUpdating) return;

        setEditingCustomer(null);

    };

    // Update Customer functionality

    const handleUpdateCustomer = async (customerData) => {

        if (!editingCustomer || isUpdating) return;

        try {

            setIsUpdating(true);

            const response = await updateCustomer(
                editingCustomer._id,
                customerData
            );

            setCustomers((previousCustomers) =>
                previousCustomers.map((customer) =>
                    customer._id === response.customer._id
                        ? response.customer
                        : customer
                )
            );

            setEditingCustomer(null);

            toast.success(
                response.message ||
                "Customer updated successfully!"
            );

        } catch (error) {

            toast.error(
                getApiErrorMessage(
                    error,
                    "Unable to update customer. Please try again."
                )
            );

        } finally {

            setIsUpdating(false);

        }

    };


    // Open Delete Customer modal
    const handleDeleteCustomer = (customer) => {

        setDeletingCustomer(customer);

    };

    // Close Delete Customer modal
    const handleCloseDeleteModal = () => {

        if (isDeleting) return;

        setDeletingCustomer(null);

    };

    // Confirm customer deletion
    const handleConfirmDelete = async () => {

        if (!deletingCustomer || isDeleting) return;

        const customerId = deletingCustomer._id;

        try {

            setIsDeleting(true);

            const response = await deleteCustomer(customerId);

            setCustomers((previousCustomers) =>
                previousCustomers.filter(
                    (customer) => customer._id !== customerId
                )
            );

            setDeletingCustomer(null);

            toast.success(
                response.message ||
                "Customer deleted successfully!"
            );

        } catch (error) {

            toast.error(
                getApiErrorMessage(
                    error,
                    "Unable to delete customer. Please try again."
                )
            );

        } finally {

            setIsDeleting(false);

        }

    };

    // Render logic
    if (loading) {

        return (

            <div
                role="status"
                className="min-h-[60vh] flex flex-col items-center justify-center gap-4"
            >

                <LoaderCircle
                    size={40}
                    className="animate-spin text-blue-600"
                    aria-hidden="true"
                />

                <p className="text-sm text-slate-500">
                    Loading customers...
                </p>

            </div>

        );

    }

    if (error) {

        return (

            <div className="min-h-[60vh] flex items-center justify-center">

                <div
                    role="alert"
                    className="bg-white border border-slate-200 rounded-xl shadow-sm p-8 text-center max-w-md w-full"
                >

                    <AlertCircle
                        size={44}
                        className="text-red-500 mx-auto mb-4"
                    />

                    <h2 className="text-lg font-semibold text-slate-900">
                        Unable to load customers
                    </h2>

                    <p className="text-sm text-slate-500 mt-2">
                        {error}
                    </p>

                    <button
                        type="button"
                        onClick={() =>
                            setRetryCount((previous) => previous + 1)
                        }
                        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-5 py-3 mt-5 text-sm font-medium"
                    >

                        <RefreshCw size={16} />

                        Try Again

                    </button>

                </div>

            </div>

        );

    }

    return (
        <div className="space-y-6">

            {/* Page Heading */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                        Customer Management
                    </h2>

                    <p className="text-slate-500 mt-2">
                        Manage and organize all your customers.
                    </p>

                </div>

                <button
                    type="button"
                    onClick={handleAddCustomer}
                    className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer"
                >
                    <Plus size={20} />
                    Add Customer
                </button>

            </div>

            {/* Customer Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

                <StatCard
                    title="Total Customers"
                    value={totalCustomers}
                    icon={Users}
                    color="blue"
                />

                <StatCard
                    title="Active Customers"
                    value={activeCustomers}
                    icon={UserCheck}
                    color="green"
                />

                <StatCard
                    title="Leads"
                    value={leadCustomers}
                    icon={UserPlus}
                    color="amber"
                />

                <StatCard
                    title="Inactive Customers"
                    value={inactiveCustomers}
                    icon={UserX}
                    color="slate"
                />

            </div>

            {/* Customer Table Container */}
            <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">

                <div className="p-5 sm:p-6 border-b border-slate-200">

                    <h3 className="text-lg font-semibold text-slate-900">
                        All Customers
                    </h3>

                    <p className="text-sm text-slate-500 mt-1">
                        View and manage your customer records.
                    </p>

                </div>


                {/* Customer Search and Filter */}
                <div className="p-4 sm:p-6 border-b border-slate-200">

                    <div className="flex flex-col sm:flex-row gap-3">

                        {/* Search Input */}
                        <div className="relative flex-1">

                            <Search
                                size={20}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                            />

                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Search customers..."
                                aria-label="Search customers"
                                className="w-full border border-slate-300 rounded-lg py-3 pl-11 pr-11 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                            />

                            {searchTerm && (
                                <button
                                    type="button"
                                    onClick={() => setSearchTerm("")}
                                    aria-label="Clear customer search"
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                                >
                                    <X size={18} />
                                </button>
                            )}

                        </div>

                        {/* Status Filter */}
                        <div className="relative w-full sm:w-48">

                            <Filter
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                            />

                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                aria-label="Filter customers by status"
                                className="w-full bg-white border border-slate-300 rounded-lg py-3 pl-10 pr-4 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition cursor-pointer"
                            >
                                <option value="All">All Status</option>
                                <option value="Active">Active</option>
                                <option value="Lead">Lead</option>
                                <option value="Inactive">Inactive</option>
                            </select>

                        </div>

                    </div>

                    {/* Result Count and Reset Filters */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mt-4">

                        <p className="text-sm text-slate-500"
                            aria-live="polite"
                        >

                            Showing {filteredCustomers.length} of {customers.length} customers
                        </p>

                        {(searchTerm || statusFilter !== "All") && (
                            <button
                                type="button"
                                onClick={() => {
                                    setSearchTerm("");
                                    setStatusFilter("All");
                                }}
                                className="text-sm font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
                            >
                                Reset filters
                            </button>
                        )}

                    </div>

                </div>


                {/* Customer Table */}
                <CustomerTable
                    customers={filteredCustomers}
                    onView={handleViewCustomer}
                    onEdit={handleEditCustomer}
                    onDelete={handleDeleteCustomer}
                />

            </section>


            {/* Add Customer Modal */}
            <Modal
                isOpen={isAddModalOpen}
                onClose={handleCloseAddModal}
                title="Add Customer"
                size="lg"
            >

                {isAddModalOpen && (

                    <CustomerForm
                        onSubmit={handleCustomerSubmit}
                        onCancel={handleCloseAddModal}
                        isSubmitting={isSubmitting}
                    />

                )}

            </Modal>

            {/* View Customer Modal */}
            <Modal
                isOpen={isViewModalOpen}
                onClose={handleCloseViewModal}
                title="Customer Details"
                size="lg"
            >

                {/* Loading State */}

                {isViewing && (

                    <div
                        role="status"
                        className="flex flex-col items-center justify-center py-16 gap-4"
                    >

                        <LoaderCircle
                            size={36}
                            className="animate-spin text-blue-600"
                            aria-hidden="true"
                        />

                        <p className="text-sm text-slate-500">
                            Loading customer details...
                        </p>

                    </div>

                )}

                {/* Error State */}

                {!isViewing && viewError && (

                    <div
                        role="alert"
                        className="text-center py-10"
                    >

                        <AlertCircle
                            size={44}
                            className="text-red-500 mx-auto mb-4"
                        />

                        <h3 className="text-lg font-semibold text-slate-900">
                            Unable to load customer
                        </h3>

                        <p className="text-sm text-slate-500 mt-2">
                            {viewError}
                        </p>

                        <div className="flex justify-center gap-3 mt-6">

                            <button
                                type="button"
                                onClick={handleCloseViewModal}
                                className="px-4 py-2 border border-slate-300 rounded-lg text-sm text-slate-600 hover:bg-slate-50"
                            >
                                Close
                            </button>

                            <button
                                type="button"
                                onClick={() =>
                                    handleViewCustomer({
                                        _id: viewCustomerId
                                    })
                                }
                                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm"
                            >

                                <RefreshCw size={16} />

                                Try Again

                            </button>

                        </div>

                    </div>

                )}

                {/* Customer Details */}
                {!isViewing && !viewError && selectedCustomer && (

                    <CustomerDetails
                        customer={selectedCustomer}
                        onClose={handleCloseViewModal}
                    />

                )}

            </Modal>

            {/* Edit Customer Modal */}
            <Modal
                isOpen={Boolean(editingCustomer)}
                onClose={handleCloseEditModal}
                title="Edit Customer"
                size="lg"
            >

                {editingCustomer && (

                    <CustomerForm
                        key={editingCustomer._id}
                        initialData={editingCustomer}
                        onSubmit={handleUpdateCustomer}
                        onCancel={handleCloseEditModal}
                        isSubmitting={isUpdating}
                    />

                )}

            </Modal>

            {/* Delete Customer Modal */}
            <Modal
                isOpen={Boolean(deletingCustomer)}
                onClose={handleCloseDeleteModal}
                title="Delete Customer"
                size="md"
            >

                {deletingCustomer && (

                    <DeleteConfirmation
                        customer={deletingCustomer}
                        onConfirm={handleConfirmDelete}
                        onCancel={handleCloseDeleteModal}
                        isDeleting={isDeleting}
                    />

                )}

            </Modal>

        </div >
    );
}

export default Customers;