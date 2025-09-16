const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
            maxlength: [100, "Name cannot exceed 100 characters"],
        },
        phone: {
            type: String,
            required: [true, "Phone number is required"],
            trim: true,
        },
        altPhone: {
            type: String,
            trim: true,
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            trim: true,
            lowercase: true,
            validate: {
                validator: function (v) {
                    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
                },
                message: "Please enter a valid email address",
            },
        },
        altEmail: {
            type: String,
            trim: true,
            lowercase: true,
            validate: {
                validator: function (v) {
                    return !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
                },
                message: "Please enter a valid alternate email address",
            },
        },
        status: {
            type: String,
            required: [true, "Status is required"],
            enum: {
                values: ["New", "Qualified", "Follow-Up", "Converted", "Lost"],
                message:
                    "Status must be one of: New, Qualified, Follow-Up, Converted, Lost",
            },
            default: "New",
        },
        qualification: {
            type: String,
            required: [true, "Qualification is required"],
            enum: {
                values: ["High School", "Bachelors", "Masters", "PhD", "Other"],
                message:
                    "Qualification must be one of: High School, Bachelors, Masters, PhD, Other",
            },
        },
        interestField: {
            type: String,
            required: [true, "Interest field is required"],
            enum: {
                values: [
                    "Web Development",
                    "Mobile Development",
                    "Data Science",
                    "Digital Marketing",
                    "UI/UX Design",
                    "Other",
                ],
                message: "Interest field must be one of the available options",
            },
        },
        source: {
            type: String,
            required: [true, "Source is required"],
            enum: {
                values: [
                    "Website",
                    "Social Media",
                    "Email Campaign",
                    "Cold Call",
                    "Referral",
                    "Other",
                ],
                message: "Source must be one of the available options",
            },
        },
        assignedTo: {
            type: String,
            required: [true, "Assigned to is required"],
            enum: {
                values: [
                    "John Doe",
                    "Jane Smith",
                    "Emily Davis",
                    "Robert Johnson",
                    "Other",
                ],
                message:
                    "Assigned to must be one of the available team members",
            },
        },
        jobInterest: {
            type: String,
            trim: true,
            maxlength: [200, "Job interest cannot exceed 200 characters"],
        },
        state: {
            type: String,
            trim: true,
            maxlength: [50, "State cannot exceed 50 characters"],
        },
        city: {
            type: String,
            trim: true,
            maxlength: [50, "City cannot exceed 50 characters"],
        },
        passoutYear: {
            type: Number,
            min: [1950, "Passout year must be after 1950"],
            max: [
                new Date().getFullYear() + 10,
                "Passout year cannot be more than 10 years in the future",
            ],
        },
        heardFrom: {
            type: String,
            trim: true,
            maxlength: [100, "Heard from cannot exceed 100 characters"],
        },
    },
    {
        timestamps: true,
    }
);

// Index for better query performance
leadSchema.index({ email: 1 }, { unique: true });
leadSchema.index({ status: 1 });
leadSchema.index({ assignedTo: 1 });
leadSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Lead", leadSchema);
