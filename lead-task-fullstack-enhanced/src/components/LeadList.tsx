import React, { useState } from "react";
import SearchAndFilter from "./SearchAndFilter";

interface Lead {
    _id?: string;
    name: string;
    email: string;
    phone: string;
    status: string;
    qualification: string;
    interestField: string;
    source: string;
    assignedTo: string;
    createdAt?: string;
    updatedAt?: string;
}

interface LeadListProps {
    leads: Lead[];
    onEditLead: (lead: Lead) => void;
    onDeleteLead: (lead: Lead) => void;
    onSearch: (query: string) => void;
    onAdvancedFilter?: (
        advancedFilters: Array<{ id: string; column: string; value: string }>,
        matchCondition: "AND" | "OR"
    ) => void;
    isLoading?: boolean;
}

const LeadList: React.FC<LeadListProps> = ({
    leads,
    onEditLead,
    onDeleteLead,
    onSearch,
    onAdvancedFilter,
    isLoading = false,
}) => {
    const [searchQuery, setSearchQuery] = useState("");

    const handleSearchChange = (query: string) => {
        setSearchQuery(query);
        onSearch(query);
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "New":
                return "bg-blue-100 text-blue-800";
            case "Qualified":
                return "bg-green-100 text-green-800";
            case "Follow-Up":
                return "bg-yellow-100 text-yellow-800";
            case "Converted":
                return "bg-purple-100 text-purple-800";
            case "Lost":
                return "bg-red-100 text-red-800";
            default:
                return "bg-gray-100 text-gray-800";
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div>
            {/* Search and Filters */}
            <SearchAndFilter
                searchQuery={searchQuery}
                onSearch={handleSearchChange}
                onAdvancedFilter={onAdvancedFilter}
            />

            {/* Table */}
            <div className="overflow-x-auto bg-white rounded-lg shadow-sm border border-gray-200">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-3 py-3 text-left text-xs font-semibold text-gray-400 tracking-wider w-32">
                                Name
                            </th>
                            <th className="px-3 py-3 text-left text-xs font-semibold text-gray-400 tracking-wider w-36">
                                Contact
                            </th>
                            <th className="px-3 py-3 text-left text-xs font-semibold text-gray-400 tracking-wider w-24">
                                Status
                            </th>
                            <th className="px-3 py-3 text-left text-xs font-semibold text-gray-400 tracking-wider w-28">
                                Qualification
                            </th>
                            <th className="px-3 py-3 text-left text-xs font-semibold text-gray-400 tracking-wider w-32">
                                Interest
                            </th>
                            <th className="px-3 py-3 text-left text-xs font-semibold text-gray-400 tracking-wider w-24">
                                Source
                            </th>
                            <th className="px-3 py-3 text-left text-xs font-semibold text-gray-400 tracking-wider w-28">
                                Assigned To
                            </th>
                            <th className="px-3 py-3 text-left text-xs font-semibold text-gray-400 tracking-wider w-32">
                                Updated At
                            </th>
                            <th className="px-3 py-3 text-right text-xs font-semibold text-gray-400 tracking-wider w-20"></th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {leads.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={9}
                                    className="px-6 py-12 text-center text-gray-500"
                                >
                                    <div className="flex flex-col items-center">
                                        <svg
                                            className="w-12 h-12 text-gray-400 mb-4"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                                            />
                                        </svg>
                                        <p className="text-lg font-medium text-gray-900 mb-1">
                                            No leads found
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            Get started by adding your first
                                            lead.
                                        </p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            leads.map((lead) => (
                                <tr key={lead._id} className="hover:bg-gray-50">
                                    <td className="px-3 py-3">
                                        <div className="text-sm font-semibold text-[#228FFF] break-words">
                                            {lead.name}
                                        </div>
                                    </td>
                                    <td className="px-3 py-3">
                                        <div className="text-sm text-[#161B29] break-words">
                                            {lead.phone}
                                        </div>
                                    </td>
                                    <td className="px-3 py-3">
                                        <span
                                            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                                                lead.status
                                            )}`}
                                        >
                                            {lead.status}
                                        </span>
                                    </td>
                                    <td className="px-3 py-3">
                                        <div className="text-sm text-gray-900 break-words">
                                            {lead.qualification}
                                        </div>
                                    </td>
                                    <td className="px-3 py-3">
                                        <div className="text-sm text-gray-900 break-words">
                                            {lead.interestField}
                                        </div>
                                    </td>
                                    <td className="px-3 py-3">
                                        <div className="text-sm text-gray-900 break-words">
                                            {lead.source}
                                        </div>
                                    </td>
                                    <td className="px-3 py-3">
                                        <div className="text-sm text-gray-900 break-words">
                                            {lead.assignedTo}
                                        </div>
                                    </td>
                                    <td className="px-3 py-3">
                                        <div className="text-xs text-gray-500 break-words">
                                            {lead.updatedAt
                                                ? formatDate(lead.updatedAt)
                                                : "-"}
                                        </div>
                                    </td>
                                    <td className="px-3 py-3 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => onEditLead(lead)}
                                                className="text-blue-600 hover:text-blue-800 focus:outline-none p-1"
                                                title="Edit lead"
                                            >
                                                <svg
                                                    className="w-4 h-4"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                                    />
                                                </svg>
                                            </button>
                                            <button
                                                onClick={() =>
                                                    onDeleteLead(lead)
                                                }
                                                className="text-red-600 hover:text-red-800 focus:outline-none p-1"
                                                title="Delete lead"
                                            >
                                                <svg
                                                    className="w-4 h-4"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                                    />
                                                </svg>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default LeadList;
