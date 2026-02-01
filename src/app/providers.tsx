"use client";

import { SessionProvider } from "next-auth/react";

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <SessionProvider
            basePath="/api/auth"
            refetchOnWindowFocus={false}
            refetchWhenOffline={false}
            refetchInterval={0}
        >
            {children}
        </SessionProvider>
    );
}
