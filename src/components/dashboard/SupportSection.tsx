"use client";

import { motion } from "framer-motion";
import {
    MapPin,
    Phone,
    Mail,
    MessageSquare,
    ExternalLink,
    Clock,
    ShieldCheck,
    Globe
} from "lucide-react";

const serviceCenters = [
    {
        name: "Central Legal Aid Bureau",
        location: "123 Justice Avenue, New Delhi, India",
        phone: "+91 11 2345 6789",
        email: "contact@clab.gov.in",
        hours: "9:00 AM - 6:00 PM",
        status: "Open Now",
        link: "#"
    },
    {
        name: "Pro Bono Legal Services",
        location: "45 Liberty St, Mumbai, Maharashtra",
        phone: "+91 22 9876 5432",
        email: "support@probono.org",
        hours: "10:00 AM - 5:00 PM",
        status: "Closes Soon",
        link: "#"
    },
    {
        name: "Women's Rights Legal Center",
        location: "89 Empowerment Rd, Bangalore, Karnataka",
        phone: "+91 80 4567 8901",
        email: "help@wrlc.in",
        hours: "9:00 AM - 7:00 PM",
        status: "Open Now",
        link: "#"
    }
];

export default function SupportSection() {
    return (
        <section className="mt-12 space-y-8">
            <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold text-gray-900">Support & Service Centres</h2>
                <p className="text-gray-500 max-w-2xl mx-auto">Get professional help from our verified partner legal aid centers.</p>
                <button className="mx-auto flex items-center gap-2 text-green-600 font-semibold hover:text-green-700 transition-colors">
                    View All Centres <ExternalLink className="w-4 h-4" />
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {serviceCenters.map((center, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white/60 backdrop-blur-md border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-xl hover:border-green-100 transition-all group"
                    >
                        <div className="flex flex-col items-center text-center space-y-4">
                            <div className="p-3 bg-green-50 rounded-xl group-hover:bg-green-600 transition-colors mx-auto">
                                <ShieldCheck className="w-6 h-6 text-green-600 group-hover:text-white" />
                            </div>

                            <h3 className="text-lg font-bold text-gray-900 group-hover:text-green-700 transition-colors">
                                {center.name}
                            </h3>

                            <div className="space-y-2">
                                <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                                    <MapPin className="w-4 h-4 text-gray-400" />
                                    <span>{center.location}</span>
                                </div>
                                <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                                    <Phone className="w-4 h-4 text-gray-400" />
                                    <span>{center.phone}</span>
                                </div>
                                <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                                    <Clock className="w-4 h-4 text-gray-400" />
                                    <span>{center.hours}</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 flex gap-2">
                            <button className="flex-1 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
                                Contact Now
                            </button>
                            <button className="p-2 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                                <Globe className="w-4 h-4 text-gray-500" />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Support Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                    { icon: MessageSquare, title: "Live Chat", desc: "Talk to our team", color: "emerald" },
                    { icon: Mail, title: "Email Support", desc: "Get help via email", color: "green" },
                    { icon: ShieldCheck, title: "Legal Guide", desc: "Read documentation", color: "emerald" },
                    { icon: Phone, title: "Call Center", desc: "1800-LAW-SAFE", color: "green" },
                ].map((item, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ scale: 1.02 }}
                        className="flex flex-col items-center text-center gap-3 p-6 rounded-xl bg-green-50/30 border border-green-100 cursor-pointer hover:bg-white hover:shadow-md transition-all"
                    >
                        <div className={`p-3 rounded-lg bg-green-100 text-green-600`}>
                            <item.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <h4 className="text-base font-bold text-gray-900">{item.title}</h4>
                            <p className="text-xs text-gray-500">{item.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
