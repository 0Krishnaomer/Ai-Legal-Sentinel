import { NextResponse, NextRequest } from 'next/server';
import { legalActs } from '@/data/legalActs';

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('query')?.toLowerCase() || '';

    if (!query) {
        return NextResponse.json(legalActs);
    }

    const acts = legalActs.filter(act =>
        act.title.toLowerCase().includes(query) ||
        act.description.toLowerCase().includes(query) ||
        act.year.toString().includes(query)
    );

    return NextResponse.json(acts);
}
