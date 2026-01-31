import type { Metadata } from 'next';
import Sidebar from '@/components/Sidebar';

export const metadata: Metadata = {
    title: 'Dashboard | AI Legal Sentinel',
    description: 'Manage your legal cases and documents.',
};

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-gray-50">
            <Sidebar />
            <main className="flex-1 overflow-y-auto w-full pt-16 md:pt-0">
                {children}
            </main>
        </div>
    );
}
