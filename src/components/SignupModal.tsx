"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, User } from "lucide-react";
import { useState } from "react";

interface SignupModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSwitchToLogin: () => void;
}

// Animated floating dots component
const FloatingDots = () => {
    const dots = Array.from({ length: 25 }, (_, i) => ({
        id: i,
        size: Math.random() * 8 + 4,
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: Math.random() * 20 + 15,
        delay: Math.random() * 5
    }));

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-2xl">
            {dots.map((dot) => (
                <motion.div
                    key={dot.id}
                    className="absolute rounded-full bg-gray-500/30"
                    style={{
                        width: dot.size,
                        height: dot.size,
                        left: `${dot.x}%`,
                        top: `${dot.y}%`,
                    }}
                    animate={{
                        x: [0, 30, -20, 10, 0],
                        y: [0, -20, 30, -10, 0],
                        opacity: [0.3, 0.6, 0.3, 0.5, 0.3]
                    }}
                    transition={{
                        duration: dot.duration,
                        repeat: Infinity,
                        delay: dot.delay,
                        ease: "easeInOut"
                    }}
                />
            ))}
        </div>
    );
};

export default function SignupModal({ isOpen, onClose, onSwitchToLogin }: SignupModalProps) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle signup logic here
        console.log("Signup:", { name, email, password });
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/50 backdrop-blur-md"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="w-full max-w-md rounded-2xl shadow-2xl z-[70] overflow-hidden relative"
                        style={{
                            background: "linear-gradient(135deg, #ecfdf5 0%, #d1fae5 50%, #a7f3d0 100%)"
                        }}
                    >
                        {/* Animated floating dots */}
                        <FloatingDots />

                        <div className="p-6 relative z-10">
                            <button
                                onClick={onClose}
                                className="absolute right-4 top-4 p-1.5 rounded-full bg-white/80 hover:bg-white text-gray-500 hover:text-gray-700 transition-all shadow-sm"
                            >
                                <X size={18} />
                            </button>

                            <div className="text-center mb-8">
                                <h2 className="text-2xl font-bold text-gray-800">Create Account</h2>
                                <p className="text-gray-600 text-sm mt-2">Join AI Legal Sentinel to get started</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-600" size={18} />
                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="w-full pl-10 pr-4 py-2.5 bg-white/80 backdrop-blur-sm border border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 outline-none transition-all"
                                            placeholder="Enter your name"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-600" size={18} />
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="w-full pl-10 pr-4 py-2.5 bg-white/80 backdrop-blur-sm border border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 outline-none transition-all"
                                            placeholder="Enter your email"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-600" size={18} />
                                        <input
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="w-full pl-10 pr-4 py-2.5 bg-white/80 backdrop-blur-sm border border-emerald-200 rounded-xl focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 outline-none transition-all"
                                            placeholder="Create a password"
                                            required
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all transform active:scale-[0.98] shadow-lg shadow-emerald-600/30"
                                >
                                    Sign Up
                                </button>
                            </form>

                            <div className="mt-8 pt-6 border-t border-emerald-500/10">
                                <div className="bg-emerald-600/5 rounded-xl p-4 border border-emerald-600/10">
                                    <p className="text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-1">Status: Final Staging</p>
                                    <p className="text-gray-600 text-xs leading-relaxed">
                                        Account creation is currently in its final staging phase. Join our waitlist to be among the first to experience the full AI Legal Sentinel suite.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}

