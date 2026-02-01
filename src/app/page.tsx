import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Advisor from "@/components/Advisor";
import DocumentCreator from "@/components/DocumentCreator";
import Chatbot from "@/components/Chatbot";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <div className="min-h-screen">
            <Navbar />
            <main className="relative overflow-hidden">
                <Hero />
                <Features />
                <DocumentCreator />
                <Advisor />
                <Footer />
                <Chatbot />
            </main>
        </div>
    );
}
