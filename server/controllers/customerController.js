const mongoose = require("mongoose");
const Customer = require("../models/Customer");

// Create a new customer
const createCustomer = async (req, res) => {
    try {
        const {
            name,
            email,
            phone,
            company = "",
            address = "",
            status = "Lead",
            notes = ""
        } = req.body || {};

        // Validate required fields
        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof phone !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !phone.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Name, email and phone are required"
            });
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email.trim())) {
            return res.status(400).json({
                success: false,
                message: "Invalid email address"
            });
        }

        // Validate phone number
        const phoneRegex = /^\+?[\d\s()-]+$/;
        const digitCount = phone.replace(/\D/g, "").length;

        if (
            !phoneRegex.test(phone.trim()) ||
            digitCount < 7 ||
            digitCount > 15
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid phone number"
            });
        }

        // Validate customer status
        const validStatuses = ["Lead", "Active", "Inactive"];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid customer status"
            });
        }

        // Validate optional fields
        if (
            typeof company !== "string" ||
            typeof address !== "string" ||
            typeof notes !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Company, address and notes must be strings"
            });
        }

        // Create customer
        const customer = await Customer.create({
            user: req.user._id,
            name: name.trim(),
            email: email.trim().toLowerCase(),
            phone: phone.trim(),
            company: company.trim(),
            address: address.trim(),
            status,
            notes: notes.trim()
        });

        return res.status(201).json({
            success: true,
            message: "Customer created successfully",
            customer
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        console.error("Create Customer Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


// Get all customers of the logged-in user
const getAllCustomers = async (req, res) => {
    try {
        const customers = await Customer.find({
            user: req.user._id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: customers.length,
            customers
        });

    } catch (error) {
        console.error("Get All Customers Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


// Get individual customer by ID
const getCustomerById = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate customer ID
        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid customer ID"
            });
        }

        // Find customer with ownership verification
        const customer = await Customer.findOne({
            _id: id,
            user: req.user._id
        });

        // Check whether customer exists
        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        return res.status(200).json({
            success: true,
            customer
        });

    } catch (error) {
        console.error("Get Customer Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


// Update an existing customer
const updateCustomer = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate customer ID
        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid customer ID"
            });
        }

        const {
            name,
            email,
            phone,
            company,
            address,
            status,
            notes
        } = req.body || {};

        // Validate required fields
        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof phone !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !phone.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Name, email and phone are required"
            });
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email.trim())) {
            return res.status(400).json({
                success: false,
                message: "Invalid email address"
            });
        }

        // Validate phone number
        const phoneRegex = /^\+?[\d\s()-]+$/;
        const digitCount = phone.replace(/\D/g, "").length;

        if (
            !phoneRegex.test(phone.trim()) ||
            digitCount < 7 ||
            digitCount > 15
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid phone number"
            });
        }

        // Prepare updated customer information
        const updatedData = {
            name: name.trim(),
            email: email.trim().toLowerCase(),
            phone: phone.trim()
        };

        // Validate and update optional fields
        const optionalFields = { company, address, notes };

        for (const [key, value] of Object.entries(optionalFields)) {
            if (value !== undefined) {
                if (typeof value !== "string") {
                    return res.status(400).json({
                        success: false,
                        message: `${key} must be a string`
                    });
                }

                updatedData[key] = value.trim();
            }
        }

        // Validate customer status
        if (status !== undefined) {
            const validStatuses = ["Lead", "Active", "Inactive"];

            if (!validStatuses.includes(status)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid customer status"
                });
            }

            updatedData.status = status;
        }

        // Update customer with ownership verification
        const customer = await Customer.findOneAndUpdate(
            {
                _id: id,
                user: req.user._id
            },
            {
                $set: updatedData
            },
            {
                new: true,
                runValidators: true
            }
        );

        // Check whether customer exists
        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Customer updated successfully",
            customer
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        console.error("Update Customer Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


// Delete an existing customer
const deleteCustomer = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate customer ID
        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid customer ID"
            });
        }

        // Delete customer with ownership verification
        const customer = await Customer.findOneAndDelete({
            _id: id,
            user: req.user._id
        });

        // Check whether customer exists
        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Customer deleted successfully"
        });

    } catch (error) {
        console.error("Delete Customer Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = {
    createCustomer,
    getAllCustomers,
    getCustomerById,
    updateCustomer,
    deleteCustomer
};