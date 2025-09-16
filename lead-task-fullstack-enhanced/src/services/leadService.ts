import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

export interface Lead {
    _id?: string;
    name: string;
    phone: string;
    altPhone?: string;
    email: string;
    altEmail?: string;
    status: string;
    qualification: string;
    interestField: string;
    source: string;
    assignedTo: string;
    jobInterest?: string;
    state?: string;
    city?: string;
    passoutYear?: number;
    heardFrom?: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface LeadFilters {
    status?: string;
    qualification?: string;
    interestField?: string;
    source?: string;
    assignedTo?: string;
    search?: string;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
    page?: number;
    limit?: number;
    // Advanced filtering
    advancedFilters?: Array<{
        id: string;
        column: string;
        value: string;
    }>;
    matchCondition?: "AND" | "OR";
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    message?: string;
    errors?: Record<string, string>;
    pagination?: {
        current: number;
        pages: number;
        total: number;
    };
}

class LeadService {
    async getLeads(filters?: LeadFilters): Promise<ApiResponse<Lead[]>> {
        try {
            const params = new URLSearchParams();

            if (filters) {
                Object.entries(filters).forEach(([key, value]) => {
                    if (value !== undefined && value !== "") {
                        if (key === "advancedFilters") {
                            // Stringify advanced filters for API
                            params.append(key, JSON.stringify(value));
                        } else {
                            params.append(key, value.toString());
                        }
                    }
                });
            }

            const response = await api.get(`/leads?${params.toString()}`);
            return response.data;
        } catch (error: any) {
            console.error("Error fetching leads:", error);
            return {
                success: false,
                message:
                    error.response?.data?.message || "Failed to fetch leads",
            };
        }
    }

    async getLead(id: string): Promise<ApiResponse<Lead>> {
        try {
            const response = await api.get(`/leads/${id}`);
            return response.data;
        } catch (error: any) {
            console.error("Error fetching lead:", error);
            return {
                success: false,
                message:
                    error.response?.data?.message || "Failed to fetch lead",
            };
        }
    }

    async createLead(
        lead: Omit<Lead, "_id" | "createdAt" | "updatedAt">
    ): Promise<ApiResponse<Lead>> {
        try {
            const response = await api.post("/leads", lead);
            return response.data;
        } catch (error: any) {
            console.error("Error creating lead:", error);
            return {
                success: false,
                message:
                    error.response?.data?.message || "Failed to create lead",
                errors: error.response?.data?.errors,
            };
        }
    }

    async updateLead(
        id: string,
        lead: Partial<Lead>
    ): Promise<ApiResponse<Lead>> {
        try {
            const response = await api.put(`/leads/${id}`, lead);
            return response.data;
        } catch (error: any) {
            console.error("Error updating lead:", error);
            return {
                success: false,
                message:
                    error.response?.data?.message || "Failed to update lead",
                errors: error.response?.data?.errors,
            };
        }
    }

    async deleteLead(id: string): Promise<ApiResponse<null>> {
        try {
            const response = await api.delete(`/leads/${id}`);
            return response.data;
        } catch (error: any) {
            console.error("Error deleting lead:", error);
            return {
                success: false,
                message:
                    error.response?.data?.message || "Failed to delete lead",
            };
        }
    }

    async getLeadStats(): Promise<ApiResponse<any>> {
        try {
            const response = await api.get("/leads/stats");
            return response.data;
        } catch (error: any) {
            console.error("Error fetching lead stats:", error);
            return {
                success: false,
                message:
                    error.response?.data?.message ||
                    "Failed to fetch lead statistics",
            };
        }
    }

    async checkServerHealth(): Promise<boolean> {
        try {
            const response = await api.get("/health");
            return response.data.status === "OK";
        } catch (error) {
            console.error("Server health check failed:", error);
            return false;
        }
    }
}

export const leadService = new LeadService();
