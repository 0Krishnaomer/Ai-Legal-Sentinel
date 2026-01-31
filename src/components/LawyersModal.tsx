"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, Star, MapPin, Award, Clock } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

interface LawyersModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const lawyers = [
    {
        id: 1,
        name: "Adv. Rajesh Kumar Sharma",
        image: "/lawyers/lawyer1.png",
        specialization: "Corporate & Business Law",
        qualification: "LLB, LLM (Delhi University), Bar Council of India",
        experience: "15+ Years",
        phone: "+91 98765 43210",
        location: "New Delhi",
        rating: 4.9,
        cases: "500+"
    },
    {
        id: 2,
        name: "Adv. Priya Mehta",
        image: "/lawyers/lawyer2.png",
        specialization: "Family & Matrimonial Law",
        qualification: "LLB (Mumbai University), Family Law Specialist",
        experience: "10+ Years",
        phone: "+91 87654 32109",
        location: "Mumbai",
        rating: 4.8,
        cases: "350+"
    },
    {
        id: 3,
        name: "Adv. Suresh Venkataraman",
        image: "/lawyers/lawyer3.png",
        specialization: "Criminal & Civil Litigation",
        qualification: "LLB, LLM (Madras University), Senior Advocate",
        experience: "25+ Years",
        phone: "+91 76543 21098",
        location: "Chennai",
        rating: 4.9,
        cases: "800+"
    },
    {
        id: 4,
        name: "Adv. Anjali Deshmukh",
        image: "/lawyers/lawyer4.png",
        specialization: "Property & Real Estate Law",
        qualification: "LLB (Pune University), Property Law Expert",
        experience: "12+ Years",
        phone: "+91 65432 10987",
        location: "Pune",
        rating: 4.7,
        cases: "400+"
    }
];

// Animated floating dots component
const FloatingDots = () => {
    const dots = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        size: Math.random() * 8 + 4,
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: Math.random() * 20 + 15,
        delay: Math.random() * 5
    }));

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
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

export default function LawyersModal({ isOpen, onClose }: LawyersModalProps) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    onClick={onClose}
                >
                    {/* Background overlay */}
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

                    {/* Modal content */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="relative w-full max-w-6xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            background: "linear-gradient(135deg, #ecfdf5 0%, #d1fae5 50%, #a7f3d0 100%)"
                        }}
                    >
                        {/* Animated floating dots */}
                        <FloatingDots />

                        {/* Close button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-white transition-colors shadow-lg"
                        >
                            <X className="w-6 h-6 text-gray-700" />
                        </button>

                        {/* Content */}
                        <div className="relative z-10 p-8 overflow-y-auto max-h-[90vh]">
                            {/* Header */}
                            <div className="text-center mb-10">
                                <motion.div
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-600/10 border border-emerald-600/20 text-emerald-700 text-sm font-bold mb-4"
                                >
                                    <Award className="w-4 h-4" />
                                    VERIFIED LEGAL EXPERTS
                                </motion.div>
                                <motion.h2
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="text-4xl font-bold text-gray-900 mb-3"
                                >
                                    Connect with Our <span className="text-emerald-600">Expert Lawyers</span>
                                </motion.h2>
                                <motion.p
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-gray-600 max-w-2xl mx-auto"
                                >
                                    Get personalized legal advice from certified professionals. Direct consultation, no barriers.
                                </motion.p>
                            </div>

                            {/* Lawyers Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {lawyers.map((lawyer, index) => (
                                    <motion.div
                                        key={lawyer.id}
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 * index }}
                                        whileHover={{ scale: 1.02, y: -5 }}
                                        className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-emerald-100 hover:border-emerald-300 transition-all duration-300"
                                    >
                                        <div className="flex items-start gap-5">
                                            {/* Circular Image with border */}
                                            <div className="relative flex-shrink-0">
                                                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-emerald-500 shadow-lg shadow-emerald-500/20">
                                                    <Image
                                                        src={lawyer.image}
                                                        alt={lawyer.name}
                                                        width={96}
                                                        height={96}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                {/* Online indicator */}
                                                <div className="absolute bottom-1 right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white shadow-sm flex items-center justify-center">
                                                    <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                                                </div>
                                            </div>

                                            {/* Lawyer Info */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h3 className="text-lg font-bold text-gray-900 truncate">{lawyer.name}</h3>
                                                    <div className="flex items-center gap-1 px-2 py-0.5 bg-yellow-100 rounded-full">
                                                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                                                        <span className="text-xs font-bold text-yellow-700">{lawyer.rating}</span>
                                                    </div>
                                                </div>

                                                <p className="text-emerald-600 font-semibold text-sm mb-2">{lawyer.specialization}</p>

                                                <p className="text-gray-500 text-xs mb-3 line-clamp-2">{lawyer.qualification}</p>

                                                <div className="flex flex-wrap gap-2 mb-4">
                                                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 rounded-lg text-xs text-gray-600">
                                                        <Clock className="w-3 h-3" />
                                                        {lawyer.experience}
                                                    </span>
                                                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 rounded-lg text-xs text-gray-600">
                                                        <MapPin className="w-3 h-3" />
                                                        {lawyer.location}
                                                    </span>
                                                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-emerald-100 rounded-lg text-xs text-emerald-700 font-medium">
                                                        {lawyer.cases} Cases
                                                    </span>
                                                </div>

                                                {/* Contact Button */}
                                                <a
                                                    href={`tel:${lawyer.phone.replace(/\s/g, '')}`}
                                                    className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold text-sm transition-colors shadow-lg shadow-emerald-600/30"
                                                >
                                                    <Phone className="w-4 h-4" />
                                                    {lawyer.phone}
                                                </a>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Footer info */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="mt-8 text-center"
                            >
                                <p className="text-sm text-gray-500">
                                    All lawyers are verified by the Bar Council of India. Consultation fees may apply.
                                </p>
                                <p className="text-xs text-gray-400 mt-2">
                                    Available Monday to Saturday, 9:00 AM - 7:00 PM IST
                                </p>
                            </motion.div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
