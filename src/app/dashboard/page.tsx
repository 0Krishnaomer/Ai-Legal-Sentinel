"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SupportSection from "@/components/dashboard/SupportSection";
import {
    Bot,
    Scale,
    FileText,
    ShieldAlert,
    ArrowRight,
    Clock,
    TrendingUp,
    CheckCircle
} from "lucide-react";

export default function Dashboard() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1
        }
    };

    const features = [
        {
            title: "Legal Advice Assistant",
            description: "Get instant AI-driven answers to your legal queries with reliable citations.",
            icon: Bot,
            color: "text-emerald-600",
            bg: "bg-emerald-50",
            border: "border-emerald-100",
            link: "/dashboard/chat"
        },
        {
            title: "Case Analysis",
            description: "Predict case outcomes and analyze legal strategies using AI models.",
            icon: Scale,
            color: "text-green-600",
            bg: "bg-green-50",
            border: "border-green-100",
            link: "/dashboard/analysis"
        },
        {
            title: "Document Review",
            description: "Automated contract analysis to detect risks, loopholes, and unfair clauses.",
            icon: FileText,
            color: "text-emerald-700",
            bg: "bg-emerald-100/50",
            border: "border-emerald-200",
            link: "/dashboard/documents"
        },
        {
            title: "Scam Call Detection",
            description: "Identify and report potential scam calls with legal recourse suggestions.",
            icon: ShieldAlert,
            color: "text-green-700",
            bg: "bg-green-100/50",
            border: "border-green-200",
            link: "/dashboard/scam-detection"
        }
    ];

    const stats = [
        { label: "Queries Solved", value: "124", icon: CheckCircle, color: "text-emerald-600" },
        { label: "Pending Cases", value: "3", icon: Clock, color: "text-green-600" },
        { label: "Documents Analyzed", value: "45", icon: FileText, color: "text-emerald-700" },
        { label: "Accuracy Rate", value: "94%", icon: TrendingUp, color: "text-green-700" },
    ];

    return (
        <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto">
            {/* Header Section */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">
                        Welcome to <span className="text-green-600">AI Legal Sentinel</span>
                    </h1>
                    <p className="text-gray-500 mt-2">
                        Your advanced AI-powered legal assistant is ready to help.
                    </p>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors shadow-sm">
                        Refresh Data
                    </button>
                    <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition-colors shadow-md shadow-green-600/20">
                        New Query
                    </button>
                </div>
            </motion.div>

            {/* Stats Overview */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
            >
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        variants={itemVariants}
                        className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-xl ${stat.color} bg-opacity-10 bg-current`}>
                                <stat.icon className={`w-6 h-6 ${stat.color}`} />
                            </div>
                            <span className={`text-xs font-semibold px-2 py-1 rounded-full bg-green-50 text-green-700`}>
                                +2.5%
                            </span>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                            <p className="text-sm text-gray-500">{stat.label}</p>
                        </div>
                    </motion.div>
                ))}
            </motion.div>

            {/* Feature Cards Grid */}
            <div className="space-y-4">
                <h2 className="text-xl font-bold text-gray-900">Your Legal Tools</h2>
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                    {features.map((feature, index) => (
                        <motion.div key={index} variants={itemVariants}>
                            <Link href={feature.link} className="block h-full group">
                                <div className={`h-full p-6 rounded-2xl bg-white border ${feature.border} shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden`}>
                                    <div className={`absolute top-0 right-0 p-32 opacity-5 rounded-full ${feature.bg} -mr-16 -mt-16 transform transition-transform group-hover:scale-110`} />

                                    <div className="relative z-10">
                                        <div className={`w-14 h-14 rounded-xl ${feature.bg} flex items-center justify-center mb-6 shadow-sm group-hover:scale-105 transition-transform`}>
                                            <feature.icon className={`w-7 h-7 ${feature.color}`} />
                                        </div>

                                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-700 transition-colors">
                                            {feature.title}
                                        </h3>
                                        <p className="text-gray-500 mb-6 line-clamp-2">
                                            {feature.description}
                                        </p>

                                        <div className="flex items-center text-sm font-semibold text-gray-400 group-hover:text-green-600 transition-colors">
                                            Access Tool <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Recent Activity Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100 shadow-lg shadow-gray-200/50">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-gray-900">Recent Cases</h2>
                        <Link href="/dashboard/metrics" className="text-sm text-green-600 hover:text-green-700 font-medium">View All</Link>
                    </div>
                    <div className="space-y-4">
                        {[1, 2, 3].map((_, i) => (
                            <div key={i} className="flex items-center p-4 rounded-xl bg-gray-50 hover:bg-green-50/50 transition-colors border border-transparent hover:border-green-100">
                                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-gray-200 shadow-sm text-gray-500">
                                    <FileText className="w-5 h-5" />
                                </div>
                                <div className="ml-4 flex-1">
                                    <h4 className="text-sm font-bold text-gray-900">Contract Review #TR-{2045 + i}</h4>
                                    <p className="text-xs text-gray-500">Analyzed 2 hours ago • 98% Confidence</p>
                                </div>
                                <span className="px-3 py-1 text-xs font-semibold bg-green-100 text-green-700 rounded-full">Completed</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-gradient-to-br from-green-900 to-green-800 rounded-2xl p-6 text-white shadow-xl shadow-green-900/20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl" />
                    <div className="relative z-10 h-full flex flex-col justify-between">
                        <div>
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                                    <Bot className="w-6 h-6 text-green-300" />
                                </div>
                                <span className="px-2 py-1 bg-green-500/20 rounded-lg text-xs font-medium text-green-300 border border-green-500/30">Pro Plan</span>
                            </div>
                            <h3 className="text-2xl font-bold mb-2">Upgrade to Pro</h3>
                            <p className="text-green-100 text-sm opacity-80">Get unlimited queries, advanced case prediction, and priority support.</p>
                        </div>
                        <Link href="/analyst#pricing" className="w-full">
                            <button className="w-full py-3 bg-white text-green-900 rounded-xl font-bold mt-6 hover:bg-green-50 transition-colors shadow-lg">
                                Upgrade Now
                            </button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Support Section */}
            <SupportSection />
        </div>
    );
}
