import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import LeadForm from "../components/LeadForm";
import LeadList from "../components/LeadList";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";
import { leadService, Lead, LeadFilters } from "../services/leadService";

const App: React.FC = () => {
    const [leads, setLeads] = useState<Lead[]>([]);
    const [showForm, setShowForm] = useState(false);
    const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isFormLoading, setIsFormLoading] = useState(false);
    const [error, setError] = useState<string>("");
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    // Load leads on mount
    useEffect(() => {
        loadLeads();
    }, []);

    const loadLeads = async (filters?: LeadFilters) => {
        setIsLoading(true);
        try {
            const response = await leadService.getLeads(filters);
            if (response.success && response.data) {
                // Filter out any leads without _id
                const validLeads = response.data.filter((lead) => !!lead._id);
                setLeads(validLeads);
            } else {
                setError(response.message || "Failed to load leads");
            }
        } catch (error) {
            console.error("Error loading leads:", error);
            setError("Failed to load leads");
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreateLead = async (leadData: any) => {
        setIsFormLoading(true);
        try {
            const response = await leadService.createLead(leadData);
            if (response.success) {
                setShowForm(false);
                loadLeads();
                setError("");
            } else {
                setError(response.message || "Failed to create lead");
            }
        } catch (error) {
            console.error("Error creating lead:", error);
            setError("Failed to create lead");
        } finally {
            setIsFormLoading(false);
        }
    };

    const handleUpdateLead = async (leadData: any) => {
        if (!selectedLead?._id) return;

        setIsFormLoading(true);
        try {
            const response = await leadService.updateLead(
                selectedLead._id,
                leadData
            );
            if (response.success) {
                setSelectedLead(null);
                setShowForm(false);
                loadLeads();
                setError("");
            } else {
                setError(response.message || "Failed to update lead");
            }
        } catch (error) {
            console.error("Error updating lead:", error);
            setError("Failed to update lead");
        } finally {
            setIsFormLoading(false);
        }
    };

    const handleEditLead = (lead: Lead) => {
        setSelectedLead(lead);
        setShowForm(true);
    };
    const handleDeleteLead = (lead: Lead) => {
        setSelectedLead(lead);
        setShowDeleteConfirm(true);
    };

    const confirmDeleteLead = async () => {
        if (!selectedLead?._id) return;

        setIsLoading(true);
        try {
            await leadService.deleteLead(selectedLead._id);
            loadLeads();
            setShowDeleteConfirm(false);
            setSelectedLead(null);
        } catch (error) {
            console.error("Error deleting lead:", error);
            setError("Failed to delete lead");
        } finally {
            setIsLoading(false);
        }
    };

    const cancelDeleteLead = () => {
        setShowDeleteConfirm(false);
        setSelectedLead(null);
    };
    const handleStatusFilter = (status: string) => {
        const filters: LeadFilters = status ? { status } : {};
        loadLeads(filters);
    };

    const handleSearch = (query: string) => {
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

    const handleCloseForm = () => {
        setShowForm(false);
        setSelectedLead(null);
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex">
            {/* Sidebar */}
            <Sidebar
                isCollapsed={sidebarCollapsed}
                setIsCollapsed={setSidebarCollapsed}
            />

            {/* Main Content */}
            <div
                className={`flex-1 transition-all duration-300 ${
                    sidebarCollapsed ? "ml-0" : "ml-0"
                }`}
            >
                {/* Header */}
                <div className="bg-white shadow-sm border-b border-gray-200">
                    <div className="px-6 py-4">
                        <div className="flex justify-between items-center">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">
                                    Leads
                                </h1>
                                <p className="text-sm text-gray-500">
                                    Manage and track your leads
                                </p>
                            </div>
                            <div className="flex items-center space-x-4">
                                <button
                                    onClick={() => {
                                        setSelectedLead(null);
                                        setShowForm(true);
                                    }}
                                    className="bg-[#228FFF] text-white pr-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                >
                                    <span className="pr-2 pl-4">+</span> Add
                                    Lead
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Area */}
                <div className="p-6">
                    {/* Error Message */}
                    {error && (
                        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative">
                            <span className="block sm:inline">{error}</span>
                            <button
                                onClick={() => setError("")}
                                className="absolute top-0 bottom-0 right-0 px-4 py-3"
                            >
                                <span className="sr-only">Dismiss</span>
                                <svg
                                    className="w-5 h-5"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </button>
                        </div>
                    )}

                    {/* Lead List */}
                    <LeadList
                        leads={leads}
                        onEditLead={handleEditLead}
                        onDeleteLead={handleDeleteLead}
                        onSearch={handleSearch}
                        onAdvancedFilter={handleAdvancedFilter}
                        isLoading={isLoading}
                    />
                </div>
            </div>

            {/* Lead Form Modal */}
            {showForm && (
                <LeadForm
                    onSubmit={selectedLead ? handleUpdateLead : handleCreateLead}
                    onClose={handleCloseForm}
                    isLoading={isFormLoading}
                    initialData={selectedLead}
                />
            )}

            {/* Delete Confirmation Modal */}
            <DeleteConfirmationModal
                isOpen={showDeleteConfirm}
                lead={selectedLead}
                isLoading={isLoading}
                onConfirm={confirmDeleteLead}
                onCancel={cancelDeleteLead}
            />
        </div>
    );
};

export default App;
