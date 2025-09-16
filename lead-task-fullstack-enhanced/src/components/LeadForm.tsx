import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// Validation schema
const schema = yup.object({
    name: yup
        .string()
        .required("Name is required")
        .max(100, "Name cannot exceed 100 characters"),
    phone: yup
        .string()
        .required("Phone is required")
        .matches(/^\+?[\d\s\-\(\)]{10,15}$/, "Invalid phone number"),
    altPhone: yup
        .string()
        .matches(/^\+?[\d\s\-\(\)]{10,15}$/, "Invalid phone number")
        .nullable(),
    email: yup
        .string()
        .required("Email is required")
        .email("Invalid email address"),
    altEmail: yup.string().email("Invalid email address").nullable(),
    status: yup.string().required("Status is required"),
    qualification: yup.string().required("Qualification is required"),
    interestField: yup.string().required("Interest field is required"),
    source: yup.string().required("Source is required"),
    assignedTo: yup.string().required("Assigned to is required"),
    jobInterest: yup
        .string()
        .max(200, "Job interest cannot exceed 200 characters")
        .nullable(),
    state: yup.string().max(50, "State cannot exceed 50 characters").nullable(),
    city: yup.string().max(50, "City cannot exceed 50 characters").nullable(),
    passoutYear: yup
        .number()
        .min(1950, "Year must be after 1950")
        .max(
            new Date().getFullYear() + 10,
            "Year cannot be more than 10 years in the future"
        )
        .nullable(),
    heardFrom: yup
        .string()
        .max(100, "Heard from cannot exceed 100 characters")
        .nullable(),
});

interface LeadFormProps {
    onSubmit: (data: any) => Promise<void>;
    onClose: () => void;
    isLoading?: boolean;
    initialData?: any;
}

const LeadForm: React.FC<LeadFormProps> = ({
    onSubmit,
    onClose,
    isLoading = false,
    initialData,
}) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm({
        resolver: yupResolver(schema),
        defaultValues: initialData || {
            status: "New",
            qualification: "",
            interestField: "",
            source: "",
            assignedTo: "John Doe",
        },
    });

    const handleFormSubmit = async (data: any) => {
        await onSubmit(data);
        if (!initialData) {
            reset();
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-4xl max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-800">
                        {initialData ? "Edit Lead" : "Add Lead"}
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 text-2xl"
                        type="button"
                    >
                        ×
                    </button>
                </div>

                <form
                    onSubmit={handleSubmit(handleFormSubmit)}
                    className="space-y-6"
                >
                    {/* Basic Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                {...register("name")}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Enter full name"
                            />
                            {errors.name && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.name.message?.toString()}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                Phone <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                {...register("phone")}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Enter phone number"
                            />
                            {errors.phone && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.phone.message?.toString()}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                Alt. Phone
                            </label>
                            <input
                                type="text"
                                {...register("altPhone")}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Enter alternate phone"
                            />
                            {errors.altPhone && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.altPhone.message?.toString()}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                Email <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="email"
                                {...register("email")}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Enter email address"
                            />
                            {errors.email && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.email.message?.toString()}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                Alt. Email
                            </label>
                            <input
                                type="email"
                                {...register("altEmail")}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Enter alternate email"
                            />
                            {errors.altEmail && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.altEmail.message?.toString()}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                Status <span className="text-red-500">*</span>
                            </label>
                            <select
                                {...register("status")}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="New">New</option>
                                <option value="Qualified">Qualified</option>
                                <option value="Follow-Up">Follow-Up</option>
                                <option value="Converted">Converted</option>
                                <option value="Lost">Lost</option>
                            </select>
                            {errors.status && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.status.message?.toString()}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                Qualification{" "}
                                <span className="text-red-500">*</span>
                            </label>
                            <select
                                {...register("qualification")}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="">Select qualification</option>
                                <option value="High School">High School</option>
                                <option value="Bachelors">Bachelors</option>
                                <option value="Masters">Masters</option>
                                <option value="PhD">PhD</option>
                                <option value="Other">Other</option>
                            </select>
                            {errors.qualification && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.qualification.message?.toString()}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                Interest Field{" "}
                                <span className="text-red-500">*</span>
                            </label>
                            <select
                                {...register("interestField")}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="">Select interest field</option>
                                <option value="Web Development">
                                    Web Development
                                </option>
                                <option value="Mobile Development">
                                    Mobile Development
                                </option>
                                <option value="Data Science">
                                    Data Science
                                </option>
                                <option value="Digital Marketing">
                                    Digital Marketing
                                </option>
                                <option value="UI/UX Design">
                                    UI/UX Design
                                </option>
                                <option value="Other">Other</option>
                            </select>
                            {errors.interestField && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.interestField.message?.toString()}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                Source <span className="text-red-500">*</span>
                            </label>
                            <select
                                {...register("source")}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="">Select source</option>
                                <option value="Website">Website</option>
                                <option value="Social Media">
                                    Social Media
                                </option>
                                <option value="Email Campaign">
                                    Email Campaign
                                </option>
                                <option value="Cold Call">Cold Call</option>
                                <option value="Referral">Referral</option>
                                <option value="Other">Other</option>
                            </select>
                            {errors.source && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.source.message?.toString()}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                Assigned To{" "}
                                <span className="text-red-500">*</span>
                            </label>
                            <select
                                {...register("assignedTo")}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="John Doe">John Doe</option>
                                <option value="Jane Smith">Jane Smith</option>
                                <option value="Emily Davis">Emily Davis</option>
                                <option value="Robert Johnson">
                                    Robert Johnson
                                </option>
                                <option value="Other">Other</option>
                            </select>
                            {errors.assignedTo && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.assignedTo.message?.toString()}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                Job Interest
                            </label>
                            <select
                                {...register("jobInterest")}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="">Select job interest</option>
                                <option value="Full Stack Developer">
                                    Full Stack Developer
                                </option>
                                <option value="Frontend Developer">
                                    Frontend Developer
                                </option>
                                <option value="Backend Developer">
                                    Backend Developer
                                </option>
                                <option value="Data Scientist">
                                    Data Scientist
                                </option>
                                <option value="UI/UX Designer">
                                    UI/UX Designer
                                </option>
                                <option value="Digital Marketing Specialist">
                                    Digital Marketing Specialist
                                </option>
                                <option value="Other">Other</option>
                            </select>
                            {errors.jobInterest && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.jobInterest.message?.toString()}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                State
                            </label>
                            <input
                                type="text"
                                {...register("state")}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Enter state"
                            />
                            {errors.state && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.state.message?.toString()}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                City
                            </label>
                            <input
                                type="text"
                                {...register("city")}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Enter city"
                            />
                            {errors.city && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.city.message?.toString()}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                Passout Year
                            </label>
                            <input
                                type="number"
                                {...register("passoutYear")}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Enter passout year"
                                min="1950"
                                max={new Date().getFullYear() + 10}
                            />
                            {errors.passoutYear && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.passoutYear.message?.toString()}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">
                                Heard From
                            </label>
                            <input
                                type="text"
                                {...register("heardFrom")}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="How did they hear about us?"
                            />
                            {errors.heardFrom && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.heardFrom.message?.toString()}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Form Actions */}
                    <div className="flex justify-end space-x-4 pt-4 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                            disabled={isLoading}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                            disabled={isLoading}
                        >
                            {isLoading
                                ? "Saving..."
                                : initialData
                                ? "Update Lead"
                                : "Add Lead"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LeadForm;
