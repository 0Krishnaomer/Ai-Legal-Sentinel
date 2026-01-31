"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { FileText, ChevronRight, ShieldCheck } from "lucide-react";
import LawyersModal from "./LawyersModal";

const documents = [
    { title: "Rental Agreement", desc: "Create a standard residential rental contract." },
    { title: "Non-Disclosure Agreement (NDA)", desc: "Protect your confidential business information." },
    { title: "Offer Letter", desc: "Formalize an employment offer to a new hire." },
    { title: "Will & Testament", desc: "Secure your legacy with a legal will." },
];

export default function DocumentCreator() {
    const [isLawyersModalOpen, setIsLawyersModalOpen] = useState(false);

    return (
        <>
            <section id="documents" className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4 text-slate-900">Create Legal Documents</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto">
                            Draft professional legal documents in minutes. Our AI wizard guides you through every step.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {documents.map((doc, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ y: -5 }}
                                className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group"
                            >
                                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-600 transition-colors mx-auto">
                                    <FileText className="w-6 h-6 text-green-700 group-hover:text-white transition-colors" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2 text-center">{doc.title}</h3>
                                <p className="text-sm text-slate-500 mb-4 text-center">{doc.desc}</p>
                                <div className="flex items-center justify-center text-green-700 text-sm font-semibold group-hover:gap-2 transition-all">
                                    Start Draft <ChevronRight className="w-4 h-4" />
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-16 bg-green-900 rounded-2xl p-8 md:p-12 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-green-800 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                            <div>
                                <h3 className="text-3xl font-bold text-white mb-2">Need a Lawyer&apos;s Review?</h3>
                                <p className="text-slate-300">Get your documents reviewed by a certified legal professional.</p>
                            </div>
                            <button
                                onClick={() => setIsLawyersModalOpen(true)}
                                className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg shadow-emerald-500/25 flex items-center gap-2"
                            >
                                <ShieldCheck className="w-5 h-5" />
                                Ask a Lawyer
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Lawyers Modal */}
            <LawyersModal
                isOpen={isLawyersModalOpen}
                onClose={() => setIsLawyersModalOpen(false)}
            />
        </>
    );
}

