"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, Shield } from "lucide-react";

import LoginModal from "./LoginModal";
import SignupModal from "./SignupModal";

export default function Navbar() {
    const router = useRouter();
    const [hidden, setHidden] = useState(false);
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [isSignupOpen, setIsSignupOpen] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() ?? 0;
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
    });

    return (
        <>
            <motion.nav
                variants={{
                    visible: { y: 0 },
                    hidden: { y: "-100%" },
                }}
                animate={hidden ? "hidden" : "visible"}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 py-4 bg-white/80 backdrop-blur-md border-b border-gray-100"
            >
                <div className="flex items-center gap-2 text-primary font-bold text-xl">
                    <Shield className="w-8 h-8 text-accent" />
                    <span>AI Legal Sentinel</span>
                </div>

                <div className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
                    <a href="#features" className="hover:text-primary transition-colors">Features</a>
                    <a href="#about" className="hover:text-primary transition-colors">About</a>
                    <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
                    <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setIsLoginOpen(true)}
                        className="text-sm font-semibold text-gray-600 hover:text-primary transition-colors"
                    >
                        Login
                    </button>
                    <button
                        onClick={() => setIsSignupOpen(true)}
                        className="text-sm font-semibold text-gray-600 hover:text-primary transition-colors"
                    >
                        Sign Up
                    </button>
                    <button
                        onClick={() => router.push('/analyst')}
                        className="px-6 py-2 bg-primary text-white rounded-full text-sm font-semibold hover:bg-primary-dark transition-all hover:scale-105 active:scale-95"
                    >
                        Dashboard
                    </button>
                </div>

                <div className="md:hidden">
                    <Menu className="w-6 h-6 text-gray-800" />
                </div>
            </motion.nav>

            <LoginModal
                isOpen={isLoginOpen}
                onClose={() => setIsLoginOpen(false)}
                onSwitchToSignup={() => {
                    setIsLoginOpen(false);
                    setIsSignupOpen(true);
                }}
            />

            <SignupModal
                isOpen={isSignupOpen}
                onClose={() => setIsSignupOpen(false)}
                onSwitchToLogin={() => {
                    setIsSignupOpen(false);
                    setIsLoginOpen(true);
                }}
            />
        </>
    );
}
