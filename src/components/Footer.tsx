import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, Gavel, Phone, Mail, MapPin, Clock, MessageCircle, Headphones, Shield, Globe } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
            <div className="container mx-auto px-4">
                <div className="flex flex-col items-center text-center space-y-12 mb-12">
                    <div className="max-w-md">
                        <div className="flex items-center justify-center gap-2 mb-4 text-white">
                            <div className="bg-emerald-600 p-1.5 rounded-lg">
                                <Gavel className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-2xl font-bold">AI Legal Sentinel</span>
                        </div>
                        <p className="text-sm text-slate-400">
                            Democratizing legal access in India through artificial intelligence and comprehensive databases.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-12 gap-y-8 w-full max-w-4xl pt-8 border-t border-slate-800/50">
                        <div>
                            <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Platform</h4>
                            <ul className="space-y-2 text-sm">
                                <li><Link href="#advisor" className="hover:text-emerald-500 transition-colors">Advisor</Link></li>
                                <li><Link href="#documents" className="hover:text-emerald-500 transition-colors">Templates</Link></li>
                                <li><Link href="#features" className="hover:text-emerald-500 transition-colors">Features</Link></li>
                                <li><Link href="/analyst" className="hover:text-emerald-500 transition-colors">AI Analyst</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Resources</h4>
                            <ul className="space-y-2 text-sm">
                                <li><Link href="#" className="hover:text-emerald-500 transition-colors">Blog</Link></li>
                                <li><Link href="#" className="hover:text-emerald-500 transition-colors">Legal Guides</Link></li>
                                <li><Link href="#" className="hover:text-emerald-500 transition-colors">FAQ</Link></li>
                                <li><Link href="#" className="hover:text-emerald-500 transition-colors">Support</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Connect</h4>
                            <div className="flex justify-center gap-4">
                                <a href="#" className="hover:text-emerald-500 transition-colors"><Facebook className="w-5 h-5" /></a>
                                <a href="#" className="hover:text-emerald-500 transition-colors"><Twitter className="w-5 h-5" /></a>
                                <a href="#" className="hover:text-emerald-500 transition-colors"><Instagram className="w-5 h-5" /></a>
                                <a href="#" className="hover:text-emerald-500 transition-colors"><Linkedin className="w-5 h-5" /></a>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Trust</h4>
                            <div className="text-xs text-slate-500 space-y-1">
                                <p>🔒 Secure 256-bit</p>
                                <p>⚖️ Bar Council Compliant</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Support Section */}
                <div id="contact" className="border-t border-slate-800 pt-10 pb-8">
                    <div className="text-center mb-8">
                        <h3 className="text-2xl font-bold text-white mb-2 flex items-center justify-center gap-2">
                            <Headphones className="w-6 h-6 text-emerald-500" />
                            Contact & Support
                        </h3>
                        <p className="text-sm text-slate-400">We&apos;re here to help you with all your legal queries</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                        {/* Phone Numbers */}
                        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50 hover:border-emerald-500/30 transition-all">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="bg-emerald-500/20 p-2.5 rounded-lg">
                                    <Phone className="w-5 h-5 text-emerald-500" />
                                </div>
                                <h4 className="text-white font-semibold">Phone Support</h4>
                            </div>
                            <ul className="space-y-2 text-sm">
                                <li>
                                    <a href="tel:+911124567890" className="flex items-center gap-2 hover:text-emerald-500 transition-colors">
                                        <span className="text-emerald-500">📞</span> +91 11 2456 7890 <span className="text-xs text-slate-500">(Delhi)</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="tel:+912226789012" className="flex items-center gap-2 hover:text-emerald-500 transition-colors">
                                        <span className="text-emerald-500">📞</span> +91 22 2678 9012 <span className="text-xs text-slate-500">(Mumbai)</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="tel:+918001234567" className="flex items-center gap-2 hover:text-emerald-500 transition-colors">
                                        <span className="text-emerald-500">📞</span> 1800-123-4567 <span className="text-xs text-emerald-600">(Toll Free)</span>
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Email */}
                        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50 hover:border-emerald-500/30 transition-all">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="bg-emerald-500/20 p-2.5 rounded-lg">
                                    <Mail className="w-5 h-5 text-emerald-500" />
                                </div>
                                <h4 className="text-white font-semibold">Email Us</h4>
                            </div>
                            <ul className="space-y-2 text-sm">
                                <li>
                                    <a href="mailto:support@ailegalsentinel.com" className="hover:text-emerald-500 transition-colors">
                                        support@ailegalsentinel.com
                                    </a>
                                    <p className="text-xs text-slate-500 mt-0.5">General Queries</p>
                                </li>
                                <li>
                                    <a href="mailto:legal@ailegalsentinel.com" className="hover:text-emerald-500 transition-colors">
                                        legal@ailegalsentinel.com
                                    </a>
                                    <p className="text-xs text-slate-500 mt-0.5">Legal Consultations</p>
                                </li>
                                <li>
                                    <a href="mailto:business@ailegalsentinel.com" className="hover:text-emerald-500 transition-colors">
                                        business@ailegalsentinel.com
                                    </a>
                                    <p className="text-xs text-slate-500 mt-0.5">Business Partnerships</p>
                                </li>
                            </ul>
                        </div>

                        {/* Office Address */}
                        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50 hover:border-emerald-500/30 transition-all">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="bg-emerald-500/20 p-2.5 rounded-lg">
                                    <MapPin className="w-5 h-5 text-emerald-500" />
                                </div>
                                <h4 className="text-white font-semibold">Head Office</h4>
                            </div>
                            <div className="text-sm space-y-2">
                                <p className="text-slate-300">
                                    AI Legal Sentinel Pvt. Ltd.<br />
                                    Tech Park Tower, 5th Floor<br />
                                    Sector 62, Noida<br />
                                    Uttar Pradesh - 201301
                                </p>
                                <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-emerald-500 hover:text-emerald-400 text-xs">
                                    <Globe className="w-3 h-3" /> View on Google Maps
                                </a>
                            </div>
                        </div>

                        {/* Working Hours & More */}
                        <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50 hover:border-emerald-500/30 transition-all">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="bg-emerald-500/20 p-2.5 rounded-lg">
                                    <Clock className="w-5 h-5 text-emerald-500" />
                                </div>
                                <h4 className="text-white font-semibold">Working Hours</h4>
                            </div>
                            <ul className="space-y-2 text-sm">
                                <li className="flex justify-between">
                                    <span className="text-slate-400">Mon - Fri:</span>
                                    <span className="text-white">9:00 AM - 8:00 PM</span>
                                </li>
                                <li className="flex justify-between">
                                    <span className="text-slate-400">Saturday:</span>
                                    <span className="text-white">10:00 AM - 6:00 PM</span>
                                </li>
                                <li className="flex justify-between">
                                    <span className="text-slate-400">Sunday:</span>
                                    <span className="text-slate-500">Closed</span>
                                </li>
                            </ul>
                            <div className="mt-4 pt-3 border-t border-slate-700/50">
                                <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-green-500 hover:text-green-400">
                                    <MessageCircle className="w-4 h-4" /> WhatsApp Support
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Emergency & Quick Support */}
                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
                        <div className="flex items-center gap-2 text-sm">
                            <Shield className="w-4 h-4 text-red-500" />
                            <span className="text-slate-400">24/7 Emergency Legal Helpline:</span>
                            <a href="tel:+919999888777" className="text-white font-semibold hover:text-emerald-500">+91 99998 88777</a>
                        </div>
                        <div className="hidden sm:block w-px h-4 bg-slate-700"></div>
                        <div className="flex items-center gap-2 text-sm">
                            <span className="text-slate-400">Response Time:</span>
                            <span className="text-emerald-500 font-medium">Under 2 Hours</span>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
                    <p>&copy; {new Date().getFullYear()} AI Legal Sentinel. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

