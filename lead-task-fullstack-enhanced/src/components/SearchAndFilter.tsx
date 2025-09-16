import React, { useState } from "react";

interface FilterRule {
    id: string;
    column: string;
    value: string;
}

interface SearchAndFilterProps {
    searchQuery: string;
    onSearch: (query: string) => void;
    onAdvancedFilter?: (
        advancedFilters: FilterRule[],
        matchCondition: "AND" | "OR"
    ) => void;
    onToggleFilters?: (show: boolean) => void;
}

const SearchAndFilter: React.FC<SearchAndFilterProps> = ({
    searchQuery,
    onSearch,
    onAdvancedFilter,
    onToggleFilters,
}) => {
    const [internalSearchQuery, setInternalSearchQuery] = useState(searchQuery);
    const [internalShowFilters, setInternalShowFilters] = useState(false);
    const [matchCondition, setMatchCondition] = useState<"AND" | "OR">("AND");
    const [filters, setFilters] = useState<FilterRule[]>([]);

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const query = e.target.value;
        setInternalSearchQuery(query);
        onSearch(query);
    };

    const handleToggleFilters = () => {
        const newShowFilters = !internalShowFilters;
        setInternalShowFilters(newShowFilters);
        if (onToggleFilters) {
            onToggleFilters(newShowFilters);
        }
    };

    const clearFilters = () => {
        setInternalSearchQuery("");
        setFilters([]);
        setMatchCondition("AND");
        onSearch("");
    };

    const addFilter = () => {
        const newFilter: FilterRule = {
            id: Date.now().toString(),
            column: "status",
            value: "",
        };
        setFilters([...filters, newFilter]);
    };

    const removeFilter = (filterId: string) => {
        setFilters(filters.filter((f) => f.id !== filterId));
    };

    const updateFilter = (
        filterId: string,
        field: "column" | "value",
        value: string
    ) => {
        setFilters(
            filters.map((f) =>
                f.id === filterId ? { ...f, [field]: value } : f
            )
        );
    };

    const applyAdvancedFilters = () => {
        if (onAdvancedFilter) {
            onAdvancedFilter(filters, matchCondition);
        }
    };

    return (
        <div className="py-4 border-gray-200">
            {/* Search and Filters Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-transparent">
                <div className="flex-1">
                    <input
                        type="text"
                        placeholder="Search by name, email or phone..."
                        value={internalSearchQuery}
                        onChange={handleSearchChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-transparent"
                    />
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={handleToggleFilters}
                            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-transparent hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                            <svg
                                className="w-4 h-4 mr-2"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                                />
                            </svg>
                            {internalShowFilters ? "Hide Filters" : "Filters"}
                        </button>
                    </div>
                </div>
            </div>

            {/* Advanced Filters Panel */}
            {internalShowFilters && (
                <div className="bg-white p-6 rounded-lg shadow-lg mt-4">
                    <h3 className="text-lg font-semibold text-gray-900">
                        Advanced Filters
                    </h3>

                    {/* Match Condition */}
                    <div className="space-y-2 flex gap-4 items-end mb-4">
                        <span className="text-sm font-medium text-gray-700">
                            Match
                        </span>
                        <div className="flex gap-4">
                            <label
                                htmlFor="match-all"
                                className="flex items-center"
                            >
                                <input
                                    type="radio"
                                    value="AND"
                                    checked={matchCondition === "AND"}
                                    onChange={(e) =>
                                        setMatchCondition(
                                            e.target.value as "AND" | "OR"
                                        )
                                    }
                                    className="mr-2 accent-black"
                                />
                                <span className="text-sm">
                                    ALL conditions (AND)
                                </span>
                            </label>
                            <label className="flex items-center">
                                <input
                                    type="radio"
                                    value="OR"
                                    checked={matchCondition === "OR"}
                                    onChange={(e) =>
                                        setMatchCondition(
                                            e.target.value as "AND" | "OR"
                                        )
                                    }
                                    className="mr-2 accent-black"
                                />
                                <span className="text-sm">
                                    ANY condition (OR)
                                </span>
                            </label>
                        </div>
                    </div>

                    {/* Filter Rules */}
                    <div className="space-y-3">
                        {filters.map((filter) => (
                            <div
                                key={filter.id}
                                className="flex gap-3 items-center"
                            >
                                <select
                                    value={filter.column}
                                    onChange={(e) =>
                                        updateFilter(
                                            filter.id,
                                            "column",
                                            e.target.value
                                        )
                                    }
                                    className="px-3 py-2 border text-sm border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent min-w-[120px]"
                                >
                                    <option value="status">Status</option>
                                    <option value="qualification">
                                        Qualification
                                    </option>
                                    <option value="interestField">
                                        Interest Field
                                    </option>
                                    <option value="source">Source</option>
                                    <option value="assignedTo">
                                        Assigned To
                                    </option>
                                    <option value="name">Name</option>
                                    <option value="email">Email</option>
                                    <option value="phone">Phone</option>
                                </select>

                                {filter.column === "status" ? (
                                    <select
                                        value={filter.value}
                                        onChange={(e) =>
                                            updateFilter(
                                                filter.id,
                                                "value",
                                                e.target.value
                                            )
                                        }
                                        className="flex-1 px-3 py-2 border text-sm border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="">Select status</option>
                                        <option value="New">New</option>
                                        <option value="Qualified">
                                            Qualified
                                        </option>
                                        <option value="Follow-Up">
                                            Follow-Up
                                        </option>
                                        <option value="Converted">
                                            Converted
                                        </option>
                                        <option value="Lost">Lost</option>
                                    </select>
                                ) : filter.column === "qualification" ? (
                                    <select
                                        value={filter.value}
                                        onChange={(e) =>
                                            updateFilter(
                                                filter.id,
                                                "value",
                                                e.target.value
                                            )
                                        }
                                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="">
                                            Select qualification
                                        </option>
                                        <option value="High School">
                                            High School
                                        </option>
                                        <option value="Bachelors">
                                            Bachelors
                                        </option>
                                        <option value="Masters">Masters</option>
                                        <option value="PhD">PhD</option>
                                        <option value="Other">Other</option>
                                    </select>
                                ) : filter.column === "interestField" ? (
                                    <select
                                        value={filter.value}
                                        onChange={(e) =>
                                            updateFilter(
                                                filter.id,
                                                "value",
                                                e.target.value
                                            )
                                        }
                                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="">
                                            Select interest field
                                        </option>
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
                                ) : filter.column === "source" ? (
                                    <select
                                        value={filter.value}
                                        onChange={(e) =>
                                            updateFilter(
                                                filter.id,
                                                "value",
                                                e.target.value
                                            )
                                        }
                                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="">Select source</option>
                                        <option value="Website">Website</option>
                                        <option value="Social Media">
                                            Social Media
                                        </option>
                                        <option value="Email Campaign">
                                            Email Campaign
                                        </option>
                                        <option value="Cold Call">
                                            Cold Call
                                        </option>
                                        <option value="Referral">
                                            Referral
                                        </option>
                                        <option value="Other">Other</option>
                                    </select>
                                ) : filter.column === "assignedTo" ? (
                                    <select
                                        value={filter.value}
                                        onChange={(e) =>
                                            updateFilter(
                                                filter.id,
                                                "value",
                                                e.target.value
                                            )
                                        }
                                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="">
                                            Select assignee
                                        </option>
                                        <option value="John Doe">
                                            John Doe
                                        </option>
                                        <option value="Jane Smith">
                                            Jane Smith
                                        </option>
                                        <option value="Emily Davis">
                                            Emily Davis
                                        </option>
                                        <option value="Robert Johnson">
                                            Robert Johnson
                                        </option>
                                    </select>
                                ) : (
                                    <input
                                        type="text"
                                        value={filter.value}
                                        onChange={(e) =>
                                            updateFilter(
                                                filter.id,
                                                "value",
                                                e.target.value
                                            )
                                        }
                                        placeholder={`Enter ${filter.column}`}
                                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                )}

                                <button
                                    onClick={() => removeFilter(filter.id)}
                                    className="p-2 text-gray-400 hover:text-red-500 focus:outline-none"
                                    title="Remove filter"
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
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                </button>
                            </div>
                        ))}

                        <button
                            onClick={addFilter}
                            className="text-sm text-black font-semibold hover:bg-gray-200 bg-white border border-black-50 px-3 py-2 rounded-lg"
                        >
                            Add Filter
                        </button>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end gap-3 pt-4">
                        <button
                            onClick={clearFilters}
                            className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 focus:outline-none"
                        >
                            Clear
                        </button>
                        <button
                            onClick={applyAdvancedFilters}
                            className="px-6 py-2 bg-gray-900 text-white text-sm rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                        >
                            Apply Filters
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SearchAndFilter;
