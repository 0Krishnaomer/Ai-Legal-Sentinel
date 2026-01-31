'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shield } from 'lucide-react';
import type { AnalysisResult } from '@/lib/types';
import Pricing from '@/components/Pricing';
import AnalysisResults from '@/components/AnalysisResults';

export default function AnalystPage() {
    const router = useRouter();
    const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [progressText, setProgressText] = useState('');

    const handleFileUpload = async (file: File) => {
        setIsAnalyzing(true);
        setError(null);
        setUploadProgress(0);
        setProgressText(`Uploading ${file.name}...`);

        try {
            const formData = new FormData();
            formData.append('file', file);

            const response = await fetch('/api/analyst/analyze', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to analyze document');
            }

            const result: AnalysisResult = await response.json();
            setAnalysisResult(result);
            setProgressText('Analysis complete!');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred during analysis');
        } finally {
            setIsAnalyzing(false);
        }
    };

    const handleReset = () => {
        setAnalysisResult(null);
        setError(null);
        setUploadProgress(0);
        setProgressText('');
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-emerald-50 to-white pt-24 pb-16">
                <div className="container mx-auto px-4">
                    <button
                        onClick={() => router.push('/')}
                        className="mb-8 flex items-center gap-2 text-emerald-800 hover:text-emerald-900 transition-colors"
                    >
                        <Shield className="w-5 h-5" />
                        <span className="font-semibold">← Back to Home</span>
                    </button>

                    <div className="max-w-3xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 rounded-full text-emerald-800 text-sm font-medium mb-6">
                            <span>⚖️</span>
                            <span>Privacy-First Legal Analysis</span>
                        </div>
                        <h1 className="text-5xl font-bold text-gray-900 mb-6">
                            AI Legal Sentinel
                            <span className="block text-emerald-700 mt-2">for India</span>
                        </h1>
                        <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                            Protect yourself from predatory contract clauses. Our AI analyzes contracts
                            against Indian law and explains risks in simple language — all while keeping
                            your documents private.
                        </p>
                        <div className="flex justify-center gap-6 flex-wrap text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                                <span>📄</span>
                                <span>PDF & Word Support</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span>🔒</span>
                                <span>Client-Side Processing</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span>🇮🇳</span>
                                <span>Indian Law Focused</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Upload Section */}
            <section className="py-16">
                <div className="container mx-auto px-4 max-w-4xl">
                    {!analysisResult ? (
                        <FileUploadBox
                            onFileSelect={handleFileUpload}
                            isAnalyzing={isAnalyzing}
                            progress={uploadProgress}
                            progressText={progressText}
                            error={error}
                        />
                    ) : (
                        <AnalysisResults result={analysisResult} onReset={handleReset} />
                    )}
                </div>
            </section>

            {/* Features Section - Only show when not analyzing */}
            {!analysisResult && !isAnalyzing && (
                <>
                    <section className="py-16 bg-gray-50">
                        <div className="container mx-auto px-4 max-w-6xl">
                            <h2 className="text-3xl font-bold text-center mb-12">
                                How It <span className="text-emerald-700">Works</span>
                            </h2>
                            <div className="grid md:grid-cols-3 gap-8">
                                <FeatureCard
                                    icon="📤"
                                    title="Upload Contract"
                                    description="Drop your PDF or Word contract. We support scanned documents with OCR too."
                                />
                                <FeatureCard
                                    icon="🔍"
                                    title="AI Analysis"
                                    description="Our AI scans for clauses that may violate Indian laws like Section 27 (Restraint of Trade)."
                                />
                                <FeatureCard
                                    icon="📊"
                                    title="Risk Report"
                                    description="Get a clear risk score and plain-language explanations of problematic clauses."
                                />
                            </div>
                        </div>
                    </section>
                    <Pricing />
                </>
            )}
        </div>
    );
}

// File Upload Component
function FileUploadBox({
    onFileSelect,
    isAnalyzing,
    progress,
    progressText,
    error
}: {
    onFileSelect: (file: File) => void;
    isAnalyzing: boolean;
    progress: number;
    progressText: string;
    error: string | null;
}) {
    const [isDragging, setIsDragging] = useState(false);

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file) onFileSelect(file);
    };

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) onFileSelect(file);
    };

    return (
        <div className="space-y-4">
            <div
                onDrop={handleDrop}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                className={`
                    relative border-2 border-dashed rounded-2xl p-12 text-center transition-all
                    ${isDragging ? 'border-emerald-500 bg-emerald-50' : 'border-gray-300 bg-gray-50'}
                    ${isAnalyzing ? 'cursor-default' : 'cursor-pointer hover:border-emerald-400 hover:bg-emerald-50'}
                `}
            >
                <input
                    type="file"
                    accept=".pdf,.docx,.doc"
                    onChange={handleFileInput}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    disabled={isAnalyzing}
                />

                {isAnalyzing ? (
                    <div className="space-y-4">
                        <div className="flex justify-center">
                            <div className="w-16 h-16 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900">{progressText}</h3>
                        <div className="max-w-md mx-auto bg-gray-200 rounded-full h-2 overflow-hidden">
                            <div
                                className="h-full bg-emerald-600 transition-all duration-300"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="text-6xl mb-4">📄</div>
                        <h3 className="text-2xl font-semibold text-gray-900 mb-2">Drop your contract here</h3>
                        <p className="text-gray-600 mb-6">or click to browse</p>
                        <div className="flex justify-center gap-3">
                            <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm font-medium">PDF</span>
                            <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm font-medium">DOCX</span>
                            <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm font-medium">Images (OCR)</span>
                        </div>
                        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500">
                            <span>🔒</span>
                            <span>Your document is processed securely. We never store your files.</span>
                        </div>
                    </>
                )}
            </div>

            {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 text-red-800">
                    <span className="text-2xl">⚠️</span>
                    <span>{error}</span>
                </div>
            )}
        </div>
    );
}

// Feature Card Component
function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
    return (
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 text-center hover:shadow-md transition-shadow">
            <div className="text-5xl mb-4">{icon}</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">{title}</h3>
            <p className="text-gray-600 text-center">{description}</p>
        </div>
    );
}
