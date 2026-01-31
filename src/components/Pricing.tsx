"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";

const plans = [
    {
        name: "FREE PLAN",
        price: "₹0",
        period: "/month",
        description: "Perfect for exploring the basics of legal AI.",
        features: [
            "Limited access to AI Legal Advisor",
            "Limited contract analysis",
            "No direct questions to lawyers",
            "Basic case search",
            "Standard support"
        ],
        cta: "Get Started",
        highlighted: false,
    },
    {
        name: "PRO PLAN",
        price: "₹2000",
        period: "/month",
        description: "Advanced tools for serious legal professionals.",
        features: [
            "Unlimited AI Advisor usage",
            "Full contract analysis with risk detection",
            "Basic lawyer Q&A support (limited)",
            "Downloadable legal summaries",
            "Email support",
            "Priority processing"
        ],
        cta: "Upgrade to Pro",
        highlighted: true,
        badge: "Best Value",
    },
    {
        name: "ULTIMATE PLAN",
        price: "₹4599",
        period: "/month",
        description: "Enterprise-grade power and support.",
        features: [
            "Everything in Pro included",
            "Unlimited lawyer consultation requests",
            "Priority contract review + compliance",
            "Real-time legal alerts & monitoring",
            "Dedicated premium support",
            "Custom legal document generation"
        ],
        cta: "Go Ultimate",
        highlighted: false,
    },
];

export default function Pricing() {
    return (
        <section id="pricing" className="py-24 relative overflow-hidden">
            {/* Background elements for transparency effect */}
            <div className="absolute top-0 left-0 w-full h-full bg-slate-50/30 -z-10" />
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-200/20 blur-[120px] rounded-full -z-10 animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-200/20 blur-[120px] rounded-full -z-10 animate-pulse" style={{ animationDelay: '2s' }} />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 text-xs font-bold mb-4"
                    >
                        <Sparkles className="w-3 h-3" />
                        PRICING PLANS
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold mb-4 text-slate-900"
                    >
                        Simple, <span className="text-emerald-600">Transparent</span> Pricing
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-slate-600 max-w-2xl mx-auto text-lg"
                    >
                        Choose the plan that fits your legal needs. No hidden fees, just pure AI power.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto items-stretch">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className={`
                                relative p-8 rounded-3xl transition-all duration-500 flex flex-col
                                backdrop-blur-md border shadow-2xl
                                ${plan.highlighted
                                    ? "bg-white border-emerald-500 ring-4 ring-emerald-500/10"
                                    : "bg-white/95 border-emerald-100 hover:border-emerald-300"
                                }
                            `}
                        >
                            {plan.highlighted && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-xl shadow-emerald-500/20">
                                    {plan.badge}
                                </div>
                            )}

                            <div className="mb-8">
                                <h3 className={`text-sm font-black tracking-widest mb-4 ${plan.highlighted ? "text-emerald-600" : "text-slate-500"}`}>
                                    {plan.name}
                                </h3>
                                <div className="flex items-baseline gap-1 mb-4">
                                    <span className="text-5xl font-black text-slate-900 tracking-tighter">{plan.price}</span>
                                    <span className="text-slate-500 font-medium">{plan.period}</span>
                                </div>
                                <p className="text-slate-600 font-medium leading-relaxed">{plan.description}</p>
                            </div>

                            <div className="flex-grow">
                                <ul className="space-y-4 mb-8">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3 text-sm font-medium text-slate-700">
                                            <div className={`mt-0.5 rounded-full p-1 shadow-sm ${plan.highlighted ? "bg-emerald-500 text-white" : "bg-slate-200 text-slate-600"}`}>
                                                <Check className="w-3 h-3 stroke-[3px]" />
                                            </div>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <button className={`
                                w-full py-4 rounded-2xl font-black text-sm uppercase tracking-wider transition-all duration-300
                                transform active:scale-[0.98]
                                ${plan.highlighted
                                    ? "bg-emerald-600 text-white hover:bg-emerald-700 shadow-xl shadow-emerald-600/30 hover:shadow-emerald-600/40"
                                    : "bg-green-800 text-white hover:bg-green-900 shadow-xl shadow-green-900/20"
                                }
                            `}>
                                {plan.cta}
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}