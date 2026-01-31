"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Lock, FileText } from "lucide-react";

export default function Hero() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 100,
            },
        },
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="container mx-auto px-4 text-center z-10"
            >
                <motion.div variants={itemVariants} className="inline-block mb-4 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-medium text-sm">
                    Hackathon 2026 • AI Legal Sentinel
                </motion.div>

                <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-foreground mb-6">
                    Legal Protection <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-light to-accent">
                        Reimagined by AI
                    </span>
                </motion.h1>

                <motion.p variants={itemVariants} className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
                    The most advanced AI-powered sentinel ensuring your legal documents are secure, compliant, and optimized for the future.
                </motion.p>

                <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a href="#advisor" className="group relative px-8 py-4 bg-primary text-white rounded-full font-bold text-lg overflow-hidden shadow-lg shadow-primary/30 transition-all hover:scale-105 active:scale-95">
                        <span className="relative z-10 flex items-center gap-2">
                            Advisor <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-primary-light to-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>

                    <Link href="/analyst" className="px-8 py-4 bg-white text-primary border-2 border-primary/10 rounded-full font-bold text-lg hover:bg-gray-50 transition-all hover:scale-105 active:scale-95 flex items-center justify-center">
                        Get Started
                    </Link>
                </motion.div>

                {/* Floating cards */}
                <motion.div
                    initial={{ opacity: 0, x: -100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="absolute top-1/4 left-10 hidden lg:block p-4 bg-white/90 backdrop-blur rounded-xl shadow-xl border border-gray-100"
                >
                    <ShieldCheck className="w-8 h-8 text-accent mb-2" />
                    <div className="text-sm font-bold">100% Compliant</div>
                    <div className="text-xs text-gray-500">Real-time checks</div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.2, duration: 1 }}
                    className="absolute bottom-1/4 right-10 hidden lg:block p-4 bg-white/90 backdrop-blur rounded-xl shadow-xl border border-gray-100"
                >
                    <Lock className="w-8 h-8 text-primary mb-2" />
                    <div className="text-sm font-bold">Secure Vault</div>
                    <div className="text-xs text-gray-500">End-to-end encryption</div>
                </motion.div>

            </motion.div>
        </section>
    );
}
