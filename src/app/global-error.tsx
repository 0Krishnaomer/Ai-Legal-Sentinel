"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("Global Error:", error);
    }, [error]);

    return (
        <html>
            <body>
                <div className="flex h-screen w-full flex-col items-center justify-center bg-gray-50 p-6 text-center">
                    <div className="rounded-2xl bg-white p-8 shadow-lg md:w-96">
                        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
                            <AlertTriangle className="h-8 w-8 text-red-600" />
                        </div>
                        <h2 className="mb-2 text-xl font-bold text-gray-900">Something went wrong!</h2>
                        <p className="mb-6 text-sm text-gray-500">
                            {error.message || "An unexpected error occurred."}
                        </p>
                        <button
                            onClick={() => reset()}
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2 font-medium text-white transition-colors hover:bg-green-700"
                        >
                            <RefreshCw className="h-4 w-4" />
                            Try Again
                        </button>
                    </div>
                </div>
            </body>
        </html>
    );
}
