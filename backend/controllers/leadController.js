const Lead = require("../models/Lead");

// @route   GET /api/leads
const getLeads = async (req, res) => {
    try {
        const {
            status,
            qualification,
            interestField,
            source,
            assignedTo,
            search,
            sortBy = "createdAt",
            sortOrder = "desc",
            page = 1,
            limit = 50,
            // Advanced filtering parameters
            advancedFilters,
            matchCondition = "AND",
        } = req.query;

        let filter = {};

        // Handle advanced filters if provided
        if (advancedFilters) {
            try {
                const filters = JSON.parse(advancedFilters);

                if (filters && filters.length > 0) {
                    const conditions = filters
                        .map((f) => {
                            const condition = {};

                            // Handle different field types
                            if (
                                ["name", "email", "phone"].includes(f.column) &&
                                f.value
                            ) {
                                // Text search with regex for partial matching
                                condition[f.column] = {
                                    $regex: f.value,
                                    $options: "i",
                                };
                            } else if (f.value) {
                                // Exact match for other fields
                                condition[f.column] = f.value;
                            }

                            return condition;
                        })
                        .filter(
                            (condition) => Object.keys(condition).length > 0
                        );

                    if (conditions.length > 0) {
                        if (matchCondition === "OR") {
                            filter.$or = conditions;
                        } else {
                            filter.$and = conditions;
                        }
                    }
                }
            } catch (error) {
                console.error("Error parsing advanced filters:", error);
            }
        } else {
            // Fallback to simple filtering if no advanced filters
            if (status) filter.status = status;
            if (qualification) filter.qualification = qualification;
            if (interestField) filter.interestField = interestField;
            if (source) filter.source = source;
            if (assignedTo) filter.assignedTo = assignedTo;
        }

        // Add search functionality (global search)
        if (search) {
            const searchCondition = {
                $or: [
                    { name: { $regex: search, $options: "i" } },
                    { email: { $regex: search, $options: "i" } },
                    { phone: { $regex: search, $options: "i" } },
                ],
            };

            // Combine with existing filter
            if (Object.keys(filter).length > 0) {
                filter = { $and: [filter, searchCondition] };
            } else {
                filter = searchCondition;
            }
        }

        // Build sort object
        const sort = {};
        sort[sortBy] = sortOrder === "asc" ? 1 : -1;

        // Calculate pagination
        const skip = (parseInt(page) - 1) * parseInt(limit);

        // Execute query
        const leads = await Lead.find(filter)
            .sort(sort)
            .skip(skip)
            .limit(parseInt(limit));

        // Get total count for pagination
        const total = await Lead.countDocuments(filter);

        res.json({
            success: true,
            data: leads,
            pagination: {
                current: parseInt(page),
                pages: Math.ceil(total / parseInt(limit)),
                total,
            },
            appliedFilters: {
                advancedFilters: advancedFilters
                    ? JSON.parse(advancedFilters)
                    : null,
                matchCondition,
                search,
                mongoFilter: filter, // For debugging
            },
        });
    } catch (error) {
        console.error("Error fetching leads:", error);
        res.status(500).json({
            success: false,
            message: "Error fetching leads",
            error: error.message,
        });
    }
};

// @route   GET /api/leads/:id
const getLead = async (req, res) => {
    try {
        const lead = await Lead.findById(req.params.id);

        if (!lead) {
            return res.status(404).json({
                success: false,
                message: "Lead not found",
            });
        }

        res.json({
            success: true,
            data: lead,
        });
    } catch (error) {
        console.error("Error fetching lead:", error);
        res.status(500).json({
            success: false,
            message: "Error fetching lead",
            error: error.message,
        });
    }
};

// @route   POST /api/leads
const createLead = async (req, res) => {
    try {
        const lead = new Lead(req.body);
        const savedLead = await lead.save();

        res.status(201).json({
            success: true,
            message: "Lead created successfully",
            data: savedLead,
        });
    } catch (error) {
        console.error("Error creating lead:", error);

        // Handle validation errors
        if (error.name === "ValidationError") {
            const validationErrors = {};
            for (const field in error.errors) {
                validationErrors[field] = error.errors[field].message;
            }

            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: validationErrors,
            });
        }

        // Handle duplicate email error
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: "A lead with this email already exists",
            });
        }

        res.status(500).json({
            success: false,
            message: "Error creating lead",
            error: error.message,
        });
    }
};

// @route   PUT /api/leads/:id
const updateLead = async (req, res) => {
    try {
        const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        if (!lead) {
            return res.status(404).json({
                success: false,
                message: "Lead not found",
            });
        }

        res.json({
            success: true,
            message: "Lead updated successfully",
            data: lead,
        });
    } catch (error) {
        console.error("Error updating lead:", error);

        // Handle validation errors
        if (error.name === "ValidationError") {
            const validationErrors = {};
            for (const field in error.errors) {
                validationErrors[field] = error.errors[field].message;
            }

            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: validationErrors,
            });
        }

        // Handle duplicate email error
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: "A lead with this email already exists",
            });
        }

        res.status(500).json({
            success: false,
            message: "Error updating lead",
            error: error.message,
        });
    }
};

// @route   DELETE /api/leads/:id
const deleteLead = async (req, res) => {
    try {
        const lead = await Lead.findByIdAndDelete(req.params.id);

        if (!lead) {
            return res.status(404).json({
                success: false,
                message: "Lead not found",
            });
        }

        res.json({
            success: true,
            message: "Lead deleted successfully",
        });
    } catch (error) {
        console.error("Error deleting lead:", error);
        res.status(500).json({
            success: false,
            message: "Error deleting lead",
            error: error.message,
        });
    }
};

// @desc    Get leads statistics
// @route   GET /api/leads/stats
const getLeadStats = async (req, res) => {
    try {
        const stats = await Lead.aggregate([
            {
                $group: {
                    _id: "$status",
                    count: { $sum: 1 },
                },
            },
        ]);

        const total = await Lead.countDocuments();

        res.json({
            success: true,
            data: {
                total,
                byStatus: stats,
            },
        });
    } catch (error) {
        console.error("Error fetching stats:", error);
        res.status(500).json({
            success: false,
            message: "Error fetching statistics",
            error: error.message,
        });
    }
};

module.exports = {
    getLeads,
    getLead,
    createLead,
    updateLead,
    deleteLead,
    getLeadStats,
};
