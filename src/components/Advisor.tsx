"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Book, Loader2, ExternalLink } from "lucide-react";
import { LegalAct } from "@/data/legalActs";

// Function to get documentation URL for acts
const getDocumentationUrl = (act: LegalAct): string => {
    return act.documentationUrl;
};

export default function Advisor() {
    const [searchTerm, setSearchTerm] = useState("");
    const [acts, setActs] = useState<LegalAct[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Debounce the search to avoid too many API calls
        const delayDebounceFn = setTimeout(async () => {
            setLoading(true);
            try {
                const response = await fetch(`/api/advisor?query=${encodeURIComponent(searchTerm)}`);
                const data = await response.json();
                setActs(data);
            } catch (error) {
                console.error("Failed to fetch legal acts", error);
            } finally {
                setLoading(false);
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]);

    return (
        <section id="advisor" className="py-24 relative z-10 transition-colors duration-500">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-4 text-foreground">Legal Advisor</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Explore our comprehensive database of over 150 Indian Legal Acts. Search for specific laws or browse the collection.
                    </p>
                </div>

                <div className="max-w-2xl mx-auto mb-10 relative">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search acts, sections, or descriptions..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-4 rounded-full border border-gray-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
                        />
                        {loading && (
                            <div className="absolute right-4 top-1/2 -translate-y-1/2">
                                <Loader2 className="w-5 h-5 text-primary animate-spin" />
                            </div>
                        )}
                    </div>
                </div>

                <div className="max-w-4xl mx-auto h-[600px] max-h-[75vh] min-h-[500px] overflow-y-auto pr-2 custom-scrollbar space-y-4 relative">
                    <AnimatePresence mode="wait">
                        {acts.map((act, index) => (
                            <motion.a
                                key={`${act.id}-${index}`}
                                href={act.documentationUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                                className="block bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-primary/30 transition-all group cursor-pointer no-underline"
                            >
                                <div className="flex flex-col items-center text-center gap-4">
                                    <div className="bg-primary/5 p-3 rounded-lg group-hover:bg-primary group-hover:text-white transition-colors mx-auto">
                                        <Book className="w-6 h-6 text-primary group-hover:text-white" />
                                    </div>
                                    <div className="flex flex-col items-center">
                                        <h3 className="text-lg font-bold text-foreground flex items-center justify-center gap-2">
                                            {act.title}
                                            <span className="text-xs font-normal px-2 py-0.5 bg-gray-100 rounded text-gray-500">{act.year}</span>
                                            <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-primary" />
                                        </h3>
                                        <p className="text-gray-500 mt-1">{act.description}</p>
                                    </div>
                                </div>
                            </motion.a>
                        ))}
                    </AnimatePresence>

                    {!loading && acts.length === 0 && (
                        <div className="text-center py-10 text-gray-500">
                            No acts found matching &quot;{searchTerm}&quot;
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
