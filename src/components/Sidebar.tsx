"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
    LayoutDashboard,
    Scale,
    FileText,
    Bot,
    History,
    Bell,
    Mail,
    HelpCircle,
    Info,
    ChevronLeft,
    ChevronRight,
    LogOut,
    Menu
} from "lucide-react";

export default function Sidebar() {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const pathname = usePathname();

    const menuItems = [
        { title: "Dashboard", icon: LayoutDashboard, path: "/analyst" },
        { title: "Case Analysis", icon: Scale, path: "/dashboard/analysis" },
        { title: "Document Checker", icon: FileText, path: "/dashboard/documents" },
        { title: "AI Chat Assistant", icon: Bot, path: "/dashboard/chat" },
        { title: "Recent Queries", icon: History, path: "/dashboard/history" },
        { title: "Notifications", icon: Bell, path: "/dashboard/notifications" },
        { title: "Ask a Lawyer", icon: Scale, path: "/dashboard/lawyers" },
    ];

    const supportItems = [
        { title: "Contact Us", icon: Mail, path: "/contact" },
        { title: "Email Support", icon: HelpCircle, path: "/support" },
        { title: "About Project", icon: Info, path: "/about" },
    ];

    const sidebarVariants = {
        expanded: { width: "280px" },
        collapsed: { width: "80px" },
    };

    return (
        <>
            {/* Mobile Header */}
            <div className="md:hidden fixed top-0 left-0 right-0 bg-white/60 backdrop-blur-md border-b border-green-100 p-4 flex items-center justify-between z-40">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                        <Scale className="text-white w-5 h-5" />
                    </div>
                    <span className="font-bold text-green-900">AI Legal Sentinel</span>
                </div>
                <button
                    onClick={() => setIsMobileOpen(!isMobileOpen)}
                    className="p-2 hover:bg-green-50 rounded-lg text-green-800"
                >
                    <Menu className="w-6 h-6" />
                </button>
            </div>

            {/* Overlay for mobile */}
            {isMobileOpen && (
                <div
                    className="md:hidden fixed inset-0 bg-black/50 z-40"
                    onClick={() => setIsMobileOpen(false)}
                />
            )}

            {/* Sidebar Container */}
            <motion.aside
                initial="expanded"
                animate={isCollapsed ? "collapsed" : "expanded"}
                variants={sidebarVariants}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className={`
                    fixed left-0 top-0 h-screen bg-transparent backdrop-blur-md border-r border-green-100/20 z-50
                    flex flex-col
                    md:translate-x-0 transition-transform duration-300
                    ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
                    md:relative
                `}
            >
                {/* Logo Section */}
                <div className="h-20 flex items-center justify-between px-6 border-b border-green-50">
                    <div className="flex items-center gap-3 overflow-hidden">
                        <div className="min-w-[32px] h-8 bg-gradient-to-br from-green-600 to-green-700 rounded-lg flex items-center justify-center shadow-lg shadow-green-600/20">
                            <Scale className="text-white w-5 h-5" />
                        </div>
                        <motion.span
                            initial={{ opacity: 1 }}
                            animate={{ opacity: isCollapsed ? 0 : 1 }}
                            transition={{ duration: 0.2 }}
                            className="font-bold text-lg text-gray-900 whitespace-nowrap"
                        >
                            AI Legal Sentinel
                        </motion.span>
                    </div>

                    {/* Desktop Collapse Toggle - Moved to top for better accessibility */}
                    <button
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className="hidden md:flex p-1.5 rounded-lg hover:bg-green-50 text-gray-400 hover:text-green-600 transition-colors"
                    >
                        {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                    </button>
                </div>

                {/* Navigation Items */}
                <div className="flex-1 overflow-y-auto py-6 px-3 space-y-8 scrollbar-hide">
                    {/* Main Menu */}
                    <div>
                        {!isCollapsed && (
                            <h3 className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                                Menu
                            </h3>
                        )}
                        <div className="space-y-1">
                            {menuItems.map((item) => {
                                const isActive = pathname === item.path;
                                return (
                                    <Link key={item.path} href={item.path}>
                                        <div
                                            className={`
                                                flex items-center px-3 py-3 rounded-xl transition-all duration-200 group relative
                                                ${isActive
                                                    ? "bg-green-50 text-green-700 font-medium"
                                                    : "text-gray-600 hover:bg-gray-50 hover:text-green-600"
                                                }
                                            `}
                                        >
                                            <item.icon
                                                className={`w-5 h-5 min-w-[20px] transition-colors duration-200 ${isActive ? "text-green-600" : "text-gray-400 group-hover:text-green-600"}`}
                                            />
                                            {!isCollapsed && (
                                                <span className="ml-3 truncate">{item.title}</span>
                                            )}
                                            {isActive && !isCollapsed && (
                                                <div className="absolute right-3 w-1.5 h-1.5 bg-green-600 rounded-full" />
                                            )}

                                            {/* Tooltip for collapsed state */}
                                            {isCollapsed && (
                                                <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap">
                                                    {item.title}
                                                </div>
                                            )}
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>

                    {/* Support Menu */}
                    <div>
                        {!isCollapsed && (
                            <h3 className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                                Support
                            </h3>
                        )}
                        <div className="space-y-1">
                            {supportItems.map((item) => (
                                <Link key={item.path} href={item.path}>
                                    <div className="flex items-center px-3 py-3 rounded-xl text-gray-600 hover:bg-gray-50 hover:text-green-600 transition-all duration-200 group relative">
                                        <item.icon className="w-5 h-5 min-w-[20px] text-gray-400 group-hover:text-green-600 transition-colors" />
                                        {!isCollapsed && (
                                            <span className="ml-3 truncate">{item.title}</span>
                                        )}

                                        {isCollapsed && (
                                            <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap">
                                                {item.title}
                                            </div>
                                        )}
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>



                {/* User Profile Section */}
                <div className="p-4 border-t border-green-50/20 bg-transparent">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white font-bold shadow-md">
                            JD
                        </div>
                        {!isCollapsed && (
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-gray-900 truncate">John Doe</p>
                                <p className="text-xs text-gray-500 truncate">Free Plan</p>
                            </div>
                        )}

                    </div>
                </div>
            </motion.aside>
        </>
    );
}
