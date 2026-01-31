"use client";

import { motion } from "framer-motion";
import { Scale, ArrowLeft, Search, Filter } from "lucide-react";
import Link from "next/link";
import LawyerCard from "@/components/dashboard/LawyerCard";

const lawyers = [
    {
        name: "Adv. Rajesh Kumar Sharma",
        qualification: "LLB, LLM (Delhi University), Bar Council of India",
        introduction: "Specializing in Corporate & Business Law with 15+ years of track record in landmark judgments. Expert in handling complex corporate legal frameworks.",
        experience: "15+ Years",
        rating: 4.9,
        image: "/lawyers/lawyer1.png"
    },
    {
        name: "Adv. Priya Mehta",
        qualification: "LLB (Mumbai University), Family Law Specialist",
        introduction: "Dedicated to providing comprehensive legal strategies for startups and families. Expert in Mergers & Acquisitions and IPR.",
        experience: "10+ Years",
        rating: 4.8,
        image: "/lawyers/lawyer2.png"
    },
    {
        name: "Adv. Suresh Venkataraman",
        qualification: "LLB, LLM (Madras University), Senior Advocate",
        introduction: "Criminal & Civil Litigation expert renowned for defense strategies in high-stakes cases. Bringing decades of wisdom to the courtroom.",
        experience: "25+ Years",
        rating: 4.9,
        image: "/lawyers/lawyer3.png"
    },
    {
        name: "Adv. Anjali Deshmukh",
        qualification: "LLB (Pune University), Property Law Expert",
        introduction: "Focused on Property & Real Estate Law, resolving disputes with empathy and legal precision. Expert in matrimonial property settlements.",
        experience: "12+ Years",
        rating: 4.7,
        image: "/lawyers/lawyer4.png"
    }
];

export default function LawyersPage() {
    return (
        <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto min-h-screen">
            {/* Header Section */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
                <div className="space-y-2">
                    <Link
                        href="/dashboard"
                        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-green-600 transition-colors mb-2"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                    </Link>
                    <h1 className="text-3xl font-bold text-gray-900">
                        Expert <span className="text-green-600">Legal Panel</span>
                    </h1>
                    <p className="text-gray-500">
                        Consult with India's top-rated legal professionals for personalized advice.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search lawyers..."
                            className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all text-sm w-full md:w-64"
                        />
                    </div>
                    <button className="p-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                        <Filter className="w-5 h-5 text-gray-500" />
                    </button>
                </div>
            </motion.div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: "Active Lawyers", value: "24" },
                    { label: "Response Time", value: "< 30 min" },
                    { label: "Success Rate", value: "92%" },
                    { label: "Consultations", value: "1.2k+" },
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-green-50/50 border border-green-100 p-4 rounded-2xl text-center"
                    >
                        <p className="text-2xl font-bold text-green-700">{stat.value}</p>
                        <p className="text-xs font-medium text-green-600/70">{stat.label}</p>
                    </motion.div>
                ))}
            </div>

            {/* Lawyers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {lawyers.map((lawyer, index) => (
                    <LawyerCard key={index} {...lawyer} />
                ))}
            </div>

            {/* Bottom Note */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="mt-12 p-8 bg-gradient-to-br from-green-900 to-green-800 rounded-[2rem] text-white text-center relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-24 -mt-24 blur-3xl" />
                <div className="relative z-10 space-y-4">
                    <div className="inline-flex p-3 bg-white/10 rounded-2xl backdrop-blur-md mb-2">
                        <Scale className="w-8 h-8 text-green-300" />
                    </div>
                    <h2 className="text-2xl font-bold">Priority Legal Assistance</h2>
                    <p className="text-green-100/70 max-w-xl mx-auto text-sm">
                        Need urgent intervention? Our elite legal counsel is available for high-priority case evaluations and strategic planning.
                    </p>
                    <button className="mt-4 px-8 py-3 bg-white text-green-900 rounded-xl font-bold hover:bg-green-50 transition-colors shadow-xl">
                        Schedule Call Now
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
