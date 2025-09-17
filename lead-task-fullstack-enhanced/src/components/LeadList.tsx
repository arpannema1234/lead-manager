import React, { useState, useEffect } from "react";
import SearchAndFilter from "./SearchAndFilter";
import DeleteConfirmationModal from "./DeleteConfirmationModal";
import { leadService, Lead, LeadFilters } from "../services/leadService";
import LeadIcon from "../ui/LeadIcon";
import SortIcon from "../ui/SortIcon";
import EditIcon from "../ui/EditIcon";
import DeleteIcon from "../ui/DeleteIcon";

interface LeadListProps {
    onEditLead: (lead: Lead) => void;
    onError: (error: string) => void;
    refreshTrigger?: number; // Used to trigger refresh from parent
}

const LeadList: React.FC<LeadListProps> = ({
    onEditLead,
    onError,
    refreshTrigger = 0,
}) => {
    const [leads, setLeads] = useState<Lead[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [leadToDelete, setLeadToDelete] = useState<Lead | null>(null);
    const [sortField, setSortField] = useState<string | null>(null);
    const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

    // Load leads on mount and when refreshTrigger changes
    useEffect(() => {
        loadLeads();
    }, [refreshTrigger]);

    const loadLeads = async (filters?: LeadFilters) => {
        setIsLoading(true);
        try {
            const response = await leadService.getLeads(filters);
            if (response.success && response.data) {
                const validLeads = response.data.filter((lead) => !!lead._id);
                setLeads(validLeads);
            } else {
                onError(response.message || "Failed to load leads");
            }
        } catch (error) {
            console.error("Error loading leads:", error);
            onError("Failed to load leads");
        } finally {
            setIsLoading(false);
        }
    };

    const handleSearchChange = (query: string) => {
        setSearchQuery(query);
        const filters: LeadFilters = query ? { search: query } : {};
        loadLeads(filters);
    };

    const handleAdvancedFilter = (
        advancedFilters: Array<{ id: string; column: string; value: string }>,
        matchCondition: "AND" | "OR"
    ) => {
        const filters: LeadFilters = {
            advancedFilters,
            matchCondition,
        };
        loadLeads(filters);
    };

    const handleDeleteLead = (lead: Lead) => {
        setLeadToDelete(lead);
        setShowDeleteConfirm(true);
    };

    const confirmDeleteLead = async () => {
        if (!leadToDelete?._id) return;

        setIsLoading(true);
        try {
            const response = await leadService.deleteLead(leadToDelete._id);
            if (response.success) {
                loadLeads(); // Refresh the list
                setShowDeleteConfirm(false);
                setLeadToDelete(null);
            } else {
                onError(response.message || "Failed to delete lead");
            }
        } catch (error) {
            console.error("Error deleting lead:", error);
            onError("Failed to delete lead");
        } finally {
            setIsLoading(false);
        }
    };

    const cancelDeleteLead = () => {
        setShowDeleteConfirm(false);
        setLeadToDelete(null);
    };

    const handleSort = (field: string) => {
        if (sortField === field) {
            // Toggle direction if same field
            setSortDirection(prev => (prev === "asc") ? "desc" : "asc");
        } else {
            // Set new field and default to ascending
            setSortField(field);
            setSortDirection("asc");
        } 
    };

    const sortedLeads = React.useMemo(() => {
        if (!sortField) return leads;

        return [...leads].sort((a, b) => {
            let aValue: any = a[sortField as keyof Lead];
            let bValue: any = b[sortField as keyof Lead];

            // Handle undefined/null values
            if (aValue === undefined || aValue === null) aValue = "";
            if (bValue === undefined || bValue === null) bValue = "";

            // Handle different data types
            if (typeof aValue === "string" && typeof bValue === "string") {
                aValue = aValue.toLowerCase();
                bValue = bValue.toLowerCase();
            }

            // Handle dates
            if (sortField === "createdAt" || sortField === "updatedAt") {
                aValue = aValue ? new Date(aValue as string).getTime() : 0;
                bValue = bValue ? new Date(bValue as string).getTime() : 0;
            }

            if (aValue < bValue) {
                return sortDirection === "asc" ? -1 : 1;
            }
            if (aValue > bValue) {
                return sortDirection === "asc" ? 1 : -1;
            }
            return 0;
        });
    }, [leads, sortField, sortDirection]);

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

    return (
        <div>
            {/* Search and Filters */}
            <SearchAndFilter
                searchQuery={searchQuery}
                onSearch={handleSearchChange}
                onAdvancedFilter={handleAdvancedFilter}
            />
            {/* Loading State */}
            {isLoading && (
                <div className="flex justify-center items-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            )}
            {/* Table */}
            {!isLoading && (
                <div className="overflow-x-auto bg-white rounded-lg shadow-sm border border-gray-200">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-400 tracking-wider w-32">
                                    <span>Name</span>
                                    <SortIcon
                                        className={`inline ml-1 w-3 h-3 cursor-pointer hover:text-gray-600 ${
                                            sortField === "name"
                                                ? "text-blue-600"
                                                : ""
                                        }`}
                                        onClick={() => handleSort("name")}
                                    />
                                </th>
                                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-400 tracking-wider w-36">
                                    Contact
                                    <SortIcon
                                        className={`inline ml-1 w-3 h-3 cursor-pointer hover:text-gray-600 ${
                                            sortField === "phone"
                                                ? "text-blue-600"
                                                : ""
                                        }`}
                                        onClick={() => handleSort("phone")}
                                    />
                                </th>
                                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-400 tracking-wider w-24">
                                    Status
                                    <SortIcon
                                        className={`inline ml-1 w-3 h-3 cursor-pointer hover:text-gray-600 ${
                                            sortField === "status"
                                                ? "text-blue-600"
                                                : ""
                                        }`}
                                        onClick={() => handleSort("status")}
                                    />
                                </th>
                                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-400 tracking-wider w-28">
                                    Qualification
                                    <SortIcon
                                        className={`inline ml-1 w-3 h-3 cursor-pointer hover:text-gray-600 ${
                                            sortField === "qualification"
                                                ? "text-blue-600"
                                                : ""
                                        }`}
                                        onClick={() =>
                                            handleSort("qualification")
                                        }
                                    />
                                </th>
                                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-400 tracking-wider w-32">
                                    Interest
                                    <SortIcon
                                        className={`inline ml-1 w-3 h-3 cursor-pointer hover:text-gray-600 ${
                                            sortField === "interestField"
                                                ? "text-blue-600"
                                                : ""
                                        }`}
                                        onClick={() =>
                                            handleSort("interestField")
                                        }
                                    />
                                </th>
                                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-400 tracking-wider w-24">
                                    Source
                                    <SortIcon
                                        className={`inline ml-1 w-3 h-3 cursor-pointer hover:text-gray-600 ${
                                            sortField === "source"
                                                ? "text-blue-600"
                                                : ""
                                        }`}
                                        onClick={() => handleSort("source")}
                                    />
                                </th>
                                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-400 tracking-wider w-28">
                                    Assigned To
                                    <SortIcon
                                        className={`inline ml-1 w-3 h-3 cursor-pointer hover:text-gray-600 ${
                                            sortField === "assignedTo"
                                                ? "text-blue-600"
                                                : ""
                                        }`}
                                        onClick={() => handleSort("assignedTo")}
                                    />
                                </th>
                                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-400 tracking-wider w-32">
                                    Updated At
                                    <SortIcon
                                        className={`inline ml-1 w-3 h-3 cursor-pointer hover:text-gray-600 ${
                                            sortField === "updatedAt"
                                                ? "text-blue-600"
                                                : ""
                                        }`}
                                        onClick={() => handleSort("updatedAt")}
                                    />
                                </th>
                                <th className="px-3 py-3 text-right text-xs font-semibold text-gray-400 tracking-wider w-20">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {sortedLeads.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={9}
                                        className="px-6 py-12 text-center text-gray-500"
                                    >
                                        <div className="flex flex-col items-center">
                                            <LeadIcon className="w-12 h-12 text-gray-400 mb-4" />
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
                                sortedLeads.map((lead) => (
                                    <tr
                                        key={lead._id}
                                        className="hover:bg-gray-50"
                                    >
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
                                                    onClick={() =>
                                                        onEditLead(lead)
                                                    }
                                                    className="text-blue-600 hover:text-blue-800 focus:outline-none p-1"
                                                    title="Edit lead"
                                                >
                                                    <EditIcon />
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        handleDeleteLead(lead)
                                                    }
                                                    className="text-red-600 hover:text-red-800 focus:outline-none p-1"
                                                    title="Delete lead"
                                                >
                                                    <DeleteIcon />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            <DeleteConfirmationModal
                isOpen={showDeleteConfirm}
                lead={leadToDelete}
                isLoading={isLoading}
                onConfirm={confirmDeleteLead}
                onCancel={cancelDeleteLead}
            />
        </div>
    );
};

export default LeadList;
