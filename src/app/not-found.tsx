import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="flex h-screen flex-col items-center justify-center bg-gray-50 text-gray-800">
            <h2 className="text-4xl font-bold mb-4">404 - Not Found</h2>
            <p className="text-lg mb-8">Could not find requested resource</p>
            <Link
                href="/"
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
                Return Home
            </Link>
        </div>
    );
}
