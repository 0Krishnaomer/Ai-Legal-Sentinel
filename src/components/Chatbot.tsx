"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, Loader2, Scale } from "lucide-react";

interface Message {
    id: string;
    role: "user" | "assistant";
    content: string;
}

const suggestedQuestions = [
    "What are fundamental rights in India?",
    "How do I file an FIR?",
    "What is Section 302 IPC?",
    "Explain Article 21",
];

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Custom Hook Implementation (Replacing 'ai/react' useChat)
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInput(e.target.value);
    };

    const handleSuggestedQuestion = (question: string) => {
        setInput(question);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg: Message = { id: Date.now().toString(), role: "user", content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setIsLoading(true);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                body: JSON.stringify({ messages: [...messages, userMsg] })
            });

            if (!response.ok) {
                let errorMessage = "Sorry, something went wrong.";
                try {
                    const errorData = await response.json();
                    errorMessage = errorData.error || errorMessage;
                } catch (e) {
                    // fall back to default text if not json
                    errorMessage = response.statusText || errorMessage;
                }
                throw new Error(errorMessage);
            }

            // Handle streaming response
            const reader = response.body?.getReader();
            const decoder = new TextDecoder();
            let assistantMsg = { id: (Date.now() + 1).toString(), role: "assistant" as const, content: "" };

            setMessages(prev => [...prev, assistantMsg]);

            if (reader) {
                while (true) {
                    const { done, value } = await reader.read();
                    if (done) break;
                    const chunk = decoder.decode(value, { stream: true });
                    assistantMsg.content += chunk;
                    // Force update state to show typing effect
                    setMessages(prev => prev.map(m => m.id === assistantMsg.id ? { ...assistantMsg } : m));
                }
            }

        } catch (error: any) {
            console.error("Chat error:", error);
            setMessages(prev => [...prev, {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: error.message || "Sorry, I am having trouble connecting. Please try again."
            }]);
        } finally {
            setIsLoading(false);
        }


    };

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    return (
        <>
            <div className="fixed bottom-6 right-6 z-50">
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.95 }}
                            className="bg-white rounded-2xl shadow-2xl w-[380px] h-[550px] flex flex-col mb-4 overflow-hidden border-2 border-green-200"
                        >
                            {/* Header - Updated with Indian Legal theme */}
                            <div className="bg-gradient-to-r from-green-700 to-green-600 p-4 flex items-center justify-between text-white">
                                <div className="flex items-center gap-2">
                                    <Scale className="w-6 h-6" />
                                    <div>
                                        <h3 className="font-bold">Indian Legal Assistant</h3>
                                        <div className="flex items-center gap-1">
                                            <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></span>
                                            <span className="text-xs opacity-90">Online - Ask Anything</span>
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-1 hover:bg-white/20 rounded-full transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Messages */}
                            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-green-50/30 to-white">
                                {messages.length === 0 && (
                                    <div className="space-y-4">
                                        <div className="text-center text-gray-700 text-sm mt-4">
                                            <div className="mb-3 flex justify-center">
                                                <Bot className="w-12 h-12 text-green-600" />
                                            </div>
                                            <p className="font-semibold text-base mb-2">Welcome to Legal Sentinel! 🏛️</p>
                                            <p className="text-xs text-gray-600 mb-4">
                                                I can help you with Indian laws, acts, and legal procedures.
                                                <br />Ask me anything about:
                                            </p>
                                            <div className="text-left bg-white p-3 rounded-lg shadow-sm text-xs space-y-1 border border-green-100">
                                                <div>✓ Constitution & Fundamental Rights</div>
                                                <div>✓ IPC, CrPC, CPC & other Acts</div>
                                                <div>✓ Legal procedures (FIR, Bail, Courts)</div>
                                                <div>✓ Consumer, Cyber & Family Law</div>
                                            </div>
                                        </div>

                                        {/* Suggested Questions */}
                                        <div className="space-y-2">
                                            <p className="text-xs font-semibold text-gray-600 text-center">Try asking:</p>
                                            {suggestedQuestions.map((q, idx) => (
                                                <button
                                                    key={idx}
                                                    onClick={() => handleSuggestedQuestion(q)}
                                                    className="w-full text-left text-xs p-2 bg-green-50 hover:bg-green-100 rounded-lg transition-colors border border-green-200 text-gray-700"
                                                >
                                                    💬 {q}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {messages.map((msg) => (
                                    <div
                                        key={msg.id}
                                        className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                                    >
                                        <div
                                            className={`max-w-[85%] p-3 rounded-2xl text-sm ${msg.role === "user"
                                                ? "bg-green-600 text-white rounded-br-none"
                                                : "bg-white border border-green-200 text-gray-800 rounded-bl-none shadow-sm"
                                                }`}
                                            style={{ whiteSpace: 'pre-wrap' }}
                                        >
                                            {msg.content}
                                        </div>
                                    </div>
                                ))}

                                {isLoading && (
                                    <div className="flex justify-start">
                                        <div className="bg-white border border-green-200 p-3 rounded-2xl rounded-bl-none shadow-sm flex items-center gap-1">
                                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                                        </div>
                                    </div>
                                )}

                                <div ref={messagesEndRef} />
                            </div>

                            {/* Input */}
                            <div className="p-4 bg-white border-t border-green-100">
                                <form onSubmit={handleSubmit} className="flex gap-2">
                                    <input
                                        value={input}
                                        onChange={handleInputChange}
                                        placeholder="Ask about Indian laws..."
                                        className="flex-1 px-4 py-2 border border-green-200 rounded-full focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600 text-sm"
                                        disabled={isLoading}
                                    />
                                    <button
                                        type="submit"
                                        disabled={isLoading || !input.trim()}
                                        className="p-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                                    </button>
                                </form>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Floating Button - Updated color scheme */}
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsOpen(!isOpen)}
                    className="bg-gradient-to-r from-green-700 to-green-600 text-white p-4 rounded-full shadow-lg shadow-green-600/40 flex items-center justify-center transition-all hover:shadow-green-600/60"
                >
                    {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
                </motion.button>
            </div>
        </>
    );
}
