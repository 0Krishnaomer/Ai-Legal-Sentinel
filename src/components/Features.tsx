"use client";

import { motion } from "framer-motion";
import { Scale, Users, FileSearch, Gavel, BookOpen, Fingerprint } from "lucide-react";

const features = [
    {
        icon: <Scale className="w-8 h-8" />,
        title: "Case Analysis",
        description: "Instant AI-driven analysis of legal precedents and case outcomes.",
    },
    {
        icon: <FileSearch className="w-8 h-8" />,
        title: "Document Review",
        description: "Automated contract review spotting loopholes and risks in seconds.",
    },
    {
        icon: <Users className="w-8 h-8" />,
        title: "Client Matching",
        description: "Smart algorithms to match clients with the perfect legal representation.",
    },
    {
        icon: <Gavel className="w-8 h-8" />,
        title: "Trial Prediction",
        description: "Predictive analytics to estimate trial success rates based on historical data.",
    },
    {
        icon: <BookOpen className="w-8 h-8" />,
        title: "Legal Research",
        description: "Comprehensive database search powered by natural language understanding.",
    },
    {
        icon: <Fingerprint className="w-8 h-8" />,
        title: "Identity Protection",
        description: "Military-grade encryption for sensitive client data and identities.",
    },
];

export default function Features() {
    return (
        <section id="features" className="py-24 relative z-10 bg-white/50 backdrop-blur-sm">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl font-bold mb-4 text-foreground"
                    >
                        Capabilities
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, width: 0 }}
                        whileInView={{ opacity: 1, width: "100px" }}
                        viewport={{ once: true }}
                        className="h-1 bg-primary mx-auto rounded-full"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
                            className="p-8 bg-white rounded-2xl border border-gray-100 shadow-sm transition-all duration-300 group hover:border-primary/30"
                        >
                            <div className="bg-primary/5 w-16 h-16 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300 mx-auto">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-foreground text-center">{feature.title}</h3>
                            <p className="text-gray-500 leading-relaxed text-center">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
