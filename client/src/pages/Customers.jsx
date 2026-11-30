import { useState } from "react";
import {
    Plus,
    Users,
    UserCheck,
    UserPlus,
    UserX,
    Search,
    X,
    Filter
} from "lucide-react";
import toast from "react-hot-toast";

import StatCard from "../components/StatCard";
import CustomerTable from "../components/CustomerTable";
import mockCustomers from "../data/mockCustomers";
import Modal from "../components/Modal";
import CustomerForm from "../components/CustomerForm";
import CustomerDetails from "../components/CustomerDetails";
import DeleteConfirmation from "../components/DeleteConfirmation";

function Customers() {

    // Customer state
    const [customers, setCustomers] = useState(mockCustomers);

    // Search state
    const [searchTerm, setSearchTerm] = useState("");

    // Status filter state
    const [statusFilter, setStatusFilter] = useState("All");

    // Add Customer modal state
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    // View Customer state
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    // Edit Customer state
    const [editingCustomer, setEditingCustomer] = useState(null);

    // Delete Customer state
    const [deletingCustomer, setDeletingCustomer] = useState(null);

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
        setIsAddModalOpen(false);
    };


    // Add Customer functionality
    const handleCustomerSubmit = (customerData) => {

        // Create a new customer object
        const newCustomer = {
            _id: crypto.randomUUID(),
            ...customerData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        // Add the new customer to the beginning of the array
        setCustomers((previousCustomers) => [
            newCustomer,
            ...previousCustomers
        ]);

        // Reset search and status filters
        setSearchTerm("");
        setStatusFilter("All");

        // Close Add Customer modal
        handleCloseAddModal();

        // Display success notification
        toast.success("Customer added successfully!");

    };


    // View Customer functionality
    const handleViewCustomer = (customer) => {

        setSelectedCustomer(customer);

    };

    // Close View Customer modal
    const handleCloseViewModal = () => {

        setSelectedCustomer(null);

    };

    // Open Edit Customer modal
    const handleEditCustomer = (customer) => {

        setEditingCustomer(customer);

    };

    // Close Edit Customer modal
    const handleCloseEditModal = () => {

        setEditingCustomer(null);

    };


    // Update Customer functionality
    const handleUpdateCustomer = (customerData) => {

        if (!editingCustomer) return;

        // Update the selected customer
        const updatedCustomer = {
            ...editingCustomer,
            ...customerData,
            updatedAt: new Date().toISOString()
        };

        // Update customer state
        setCustomers((previousCustomers) =>
            previousCustomers.map((customer) =>
                customer._id === editingCustomer._id
                    ? updatedCustomer
                    : customer
            )
        );

        // Close Edit Customer modal
        handleCloseEditModal();

        // Display success notification
        toast.success("Customer updated successfully!");

    };

    // Open Delete Customer modal
    const handleDeleteCustomer = (customer) => {

        setDeletingCustomer(customer);

    };

    // Close Delete Customer modal
    const handleCloseDeleteModal = () => {

        setDeletingCustomer(null);

    };

    // Confirm customer deletion
    const handleConfirmDelete = () => {

        if (!deletingCustomer) return;

        // Remove the selected customer
        setCustomers((previousCustomers) =>
            previousCustomers.filter(
                (customer) => customer._id !== deletingCustomer._id
            )
        );

        // Close confirmation modal
        handleCloseDeleteModal();

        // Display success notification
        toast.success("Customer deleted successfully!");

    };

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

                    <p className="text-xs text-slate-500 mt-2">
                        Demo data — API integration pending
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
                    />

                )}

            </Modal>

            {/* View Customer Modal */}
            <Modal
                isOpen={Boolean(selectedCustomer)}
                onClose={handleCloseViewModal}
                title="Customer Details"
                size="lg"
            >

                {selectedCustomer && (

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
                    />

                )}

            </Modal>

        </div>
    );
}

export default Customers;