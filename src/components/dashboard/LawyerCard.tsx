"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Award, Star, MessageCircle, ShieldCheck } from "lucide-react";

interface LawyerCardProps {
    name: string;
    qualification: string;
    introduction: string;
    experience: string;
    rating: number;
    image: string;
}

export default function LawyerCard({
    name,
    qualification,
    introduction,
    experience,
    rating,
    image
}: LawyerCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="group relative bg-white/70 backdrop-blur-xl border border-green-100 rounded-3xl p-6 shadow-sm hover:shadow-2xl hover:border-green-500/30 transition-all duration-500 overflow-hidden"
        >
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-green-500/10 transition-colors" />

            <div className="relative flex flex-col items-center text-center">
                {/* Image Wrapper */}
                <div className="relative w-28 h-28 mb-6 p-1.5 rounded-full bg-gradient-to-tr from-green-500 to-emerald-300 shadow-lg group-hover:scale-105 transition-transform duration-500">
                    <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white ring-4 ring-green-50">
                        <Image
                            src={image}
                            alt={name}
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="absolute -bottom-1 -right-1 bg-white p-1.5 rounded-full shadow-md">
                        <div className="bg-green-500 rounded-full p-1">
                            <ShieldCheck className="w-3 h-3 text-white" />
                        </div>
                    </div>
                </div>

                {/* Info */}
                <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-green-700 transition-colors">
                    {name}
                </h3>
                <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded-full uppercase tracking-wider">
                        {qualification}
                    </span>
                </div>

                <div className="flex items-center gap-1 mb-4 text-emerald-600">
                    <Award className="w-4 h-4" />
                    <span className="text-sm font-semibold">{experience} Experience</span>
                </div>

                <p className="text-sm text-gray-500 leading-relaxed mb-6 line-clamp-3">
                    {introduction}
                </p>

                {/* Rating & Actions */}
                <div className="w-full pt-6 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-bold text-gray-900">{rating}</span>
                        <span className="text-xs text-gray-400">(120+ reviews)</span>
                    </div>
                    <button className="flex items-center gap-2 text-green-600 text-sm font-bold hover:gap-3 transition-all">
                        Consult <MessageCircle className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
