import React, { useState } from "react";
import DashboardIcon from "../ui/DashboardIcon";
import CalendarIcon from "../ui/CalendarIcon";
import GraphIcon from "../ui/GraphIcon";
import LeadIcon from "../ui/LeadIcon";
import NotificationIcon from "../ui/NotificationIcon";
import SettingsIcon from "../ui/SettingsIcon";
import ProductIcon from "../ui/ProductIcon";

interface SidebarProps {
    isCollapsed: boolean;
    setIsCollapsed: (collapsed: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, setIsCollapsed }) => {
    const [activeItem, setActiveItem] = useState("Leads");

    const menuItems = [
        {
            name: "Dashboard",
            icon: <DashboardIcon />,
            href: "#",
        },
        {
            name: "Leads",
            icon: <LeadIcon />,
            href: "#",
        },
        {
            name: "Follow-Ups",
            icon: <CalendarIcon />,
            href: "#",
        },
        {
            name: "Sales Activity",
            icon: <GraphIcon />,
            href: "#",
        },
        {
            name: "Products",
            icon: <ProductIcon />,
            href: "#",
        },
        {
            name: "Notifications",
            icon: <NotificationIcon />,
            href: "#",
        },
        {
            name: "Settings",
            icon: <SettingsIcon />,
            href: "#",
        },
    ];

    const handleItemClick = (itemName: string) => {
        setActiveItem(itemName);
    };

    return (
        <div
            className={`bg-white shadow-lg border-r border-gray-200 transition-all duration-300 ease-in-out ${
                isCollapsed ? "w-16" : "w-64"
            } min-h-screen`}
        >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <div
                    className={`flex items-center ${
                        isCollapsed ? "justify-center" : ""
                    }`}
                >
                    {!isCollapsed && (
                        <h1 className="text-xl font-bold text-gray-900">
                            LeadCRM
                        </h1>
                    )}
                </div>

                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="p-1 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <svg
                        className={`w-5 h-5 text-gray-500 transform transition-transform duration-200 ${
                            isCollapsed ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 19l-7-7 7-7"
                        />
                    </svg>
                </button>
            </div>

            {/* Navigation Menu */}
            <nav className="mt-6">
                <ul className="space-y-1 px-3">
                    {menuItems.map((item) => (
                        <li key={item.name}>
                            <a
                                href={item.href}
                                onClick={() => handleItemClick(item.name)}
                                className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                                    activeItem === item.name
                                        ? "bg-blue-50 text-blue-700 border-r-2 border-blue-700"
                                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                                } ${isCollapsed ? "justify-center" : ""}`}
                                title={isCollapsed ? item.name : ""}
                            >
                                <span
                                    className={`${
                                        activeItem === item.name
                                            ? "text-blue-700"
                                            : "text-gray-400"
                                    }`}
                                >
                                    {item.icon}
                                </span>
                                {!isCollapsed && (
                                    <span className="ml-3 truncate">
                                        {item.name}
                                    </span>
                                )}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );
};

export default Sidebar;
