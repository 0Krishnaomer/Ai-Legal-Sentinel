import { NextRequest, NextResponse } from 'next/server';
import mammoth from 'mammoth';
import type { AnalysisResult, ClauseAnalysis, RiskLevel } from '@/lib/types';
import { initializeGemini, analyzeClauseWithGemini, generateContractSummary } from '@/lib/ai/gemini-client';
import { extractClauses, type ExtractedClause } from '@/lib/legal/clause-extractor';
import { findDeviations } from '@/lib/legal/template-comparator';
import { calculateOverallRiskScore } from '@/lib/ai/risk-scorer';
import { generateELI5Explanation } from '@/lib/ai/eli5-generator';
import { getRelevantIndianLaw } from '@/data/acts/indian_acts_data';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData();
        const file = formData.get('file') as File;

        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 });
        }

        // Extract text from document
        const buffer = Buffer.from(await file.arrayBuffer());
        let extractedText = '';
        let fileName = file.name;

        if (file.name.endsWith('.pdf')) {
            const pdfParse = require('pdf-parse');
            const pdfData = await pdfParse(buffer);
            extractedText = pdfData.text;
        } else if (file.name.endsWith('.docx') || file.name.endsWith('.doc')) {
            const result = await mammoth.extractRawText({ buffer });
            extractedText = result.value;
        } else {
            return NextResponse.json({ error: 'Unsupported file type. Please upload PDF or DOCX files.' }, { status: 400 });
        }

        if (!extractedText || extractedText.trim().length < 50) {
            return NextResponse.json({ error: 'Unable to extract text from document or document is too short' }, { status: 400 });
        }

        // Initialize Gemini with API key
        if (GEMINI_API_KEY && GEMINI_API_KEY !== 'your-gemini-api-key-here') {
            initializeGemini(GEMINI_API_KEY);
        }

        // 1. Extract Clauses (Heuristic Based)
        const extractedClauses = extractClauses(extractedText);

        // 2. Find Deviations from Fair Templates
        const deviations = findDeviations(extractedText);

        // 3. AI Analysis of Clauses
        const analyzedClauses: ClauseAnalysis[] = [];
        const aiScores: number[] = [];

        // Analyze relevant clauses
        for (const clause of extractedClauses) {
            try {
                // Skip low confidence "other" clauses unless they seem important
                if (clause.type === 'other' && clause.confidence < 0.5) continue;

                // Sync check for Indian Law
                const indianLaw = getRelevantIndianLaw(clause.text);

                let analysis = null;
                const eli5 = generateELI5Explanation(clause);

                // Try Gemini if Key available
                if (GEMINI_API_KEY && GEMINI_API_KEY !== 'your-gemini-api-key-here') {
                    try {
                        analysis = await analyzeClauseWithGemini({
                            contractText: extractedText,
                            clauseText: clause.text,
                            clauseType: clause.type,
                            matchedLaw: indianLaw ? {
                                section: indianLaw.section,
                                title: indianLaw.title,
                                description: `Under ${indianLaw.act}`
                            } : (clause.matchedLaw ? {
                                section: clause.matchedLaw.section,
                                title: clause.matchedLaw.title,
                                description: clause.matchedLaw.shortDescription
                            } : undefined)
                        });
                        aiScores.push(analysis.riskScore);
                    } catch (e) {
                        console.warn('Gemini analysis failed, falling back to static analysis', e);
                    }
                }

                // Fallback score if Gemini missing or failed
                const fallbackScore = (indianLaw?.risk === 'high' ? 85 :
                    indianLaw?.risk === 'medium' ? 55 :
                        clause.matchedRedFlags.length > 0 ? 75 : 40);

                const finalRiskScore = analysis ? analysis.riskScore : fallbackScore;

                const riskLevel: RiskLevel =
                    finalRiskScore >= 70 ? 'high' :
                        finalRiskScore >= 40 ? 'medium' : 'low';

                analyzedClauses.push({
                    id: `clause-${analyzedClauses.length + 1}`,
                    type: clause.type,
                    originalText: clause.text,
                    explanation: analysis?.explanation || eli5.explanation,
                    whatToDo: eli5.whatToDo,
                    legalRight: indianLaw ? `Regulated by ${indianLaw.section} of ${indianLaw.act}` : eli5.legalRight,
                    riskLevel: riskLevel,
                    relevantLaw: indianLaw ? {
                        section: indianLaw.section,
                        name: indianLaw.title,
                        title: indianLaw.act,
                        description: indianLaw.title
                    } : (clause.matchedLaw ? {
                        section: clause.matchedLaw.section,
                        name: clause.matchedLaw.title,
                        title: clause.matchedLaw.title,
                        description: clause.matchedLaw.shortDescription
                    } : undefined)
                });

            } catch (error) {
                console.error(`Error analyzing clause type ${clause.type}:`, error);
            }
        }

        // 4. Calculate Overall Risk Score
        const riskResult = calculateOverallRiskScore(extractedClauses, deviations, aiScores);

        // 5. Generate Overall Summary
        const summary = await generateContractSummary(extractedText, analyzedClauses.map(c => ({
            type: c.type,
            riskLevel: c.riskLevel
        })));

        // 6. Construct Final Result
        const finalAnalysis: AnalysisResult = {
            overallScore: riskResult.overallScore,
            riskLevel: riskResult.riskLevel,
            breakdown: riskResult.breakdown,
            summary: summary || riskResult.summary,
            clauses: analyzedClauses,
            analyzedAt: new Date(),
            documentName: fileName
        };

        return NextResponse.json(finalAnalysis);

    } catch (error) {
        console.error('Analysis error:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Failed to analyze document' },
            { status: 500 }
        );
    }
}

