// Google Gemini API client wrapper
import { GoogleGenerativeAI } from '@google/generative-ai';

let genAI: GoogleGenerativeAI | null = null;

export function initializeGemini(apiKey: string): void {
    genAI = new GoogleGenerativeAI(apiKey);
}

export function getGeminiClient(): GoogleGenerativeAI {
    if (!genAI) {
        throw new Error('Gemini API not initialized. Please provide an API key.');
    }
    return genAI;
}

export interface GeminiAnalysisRequest {
    contractText: string;
    clauseText: string;
    clauseType: string;
    matchedLaw?: {
        section: string;
        name: string;
        title: string;
        description: string;
    };
}

export interface GeminiAnalysisResponse {
    explanation: string;
    riskScore: number;
    recommendation: string;
}

const SYSTEM_PROMPT = `You are a legal analyst specializing in Indian contract law. Analyze contracts for problematic clauses that may violate Indian laws.

YOUR EXPERTISE (Indian Laws):
- Section 27 (Contract Act): Non-compete clauses are VOID in India
- Section 23: Contracts with unlawful object are void
- Section 28: Cannot restrict legal proceedings
- Section 16: Undue influence makes contracts voidable

YOUR TONE:
- Be direct and clear
- Provide actionable recommendations
- Cite specific laws when applicable`;

export async function analyzeClauseWithGemini(
    request: GeminiAnalysisRequest
): Promise<GeminiAnalysisResponse> {
    const client = getGeminiClient();
    const model = client.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `${SYSTEM_PROMPT}

Analyze this contract clause:

CLAUSE TYPE: ${request.clauseType}
${request.matchedLaw ? `RELEVANT LAW: ${request.matchedLaw.section} - ${request.matchedLaw.title}
LAW DESCRIPTION: ${request.matchedLaw.description}` : ''}

CLAUSE TEXT:
"${request.clauseText}"

Please provide:
1. A simple explanation of what this clause means (2-3 sentences)
2. A risk score from 0-100 (0 = no risk, 100 = extremely risky/potentially illegal)
3. A practical recommendation (1-2 sentences)

Format your response as JSON:
{
  "explanation": "...",
  "riskScore": 0-100,
  "recommendation": "..."
}`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Extract JSON from response
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            return {
                explanation: parsed.explanation || 'Unable to analyze this clause.',
                riskScore: Math.min(100, Math.max(0, parsed.riskScore || 50)),
                recommendation: parsed.recommendation || 'Please consult a legal professional.'
            };
        }

        // Fallback if JSON parsing fails
        return {
            explanation: text.substring(0, 500),
            riskScore: 50,
            recommendation: 'Please consult a legal professional for detailed analysis.'
        };
    } catch (error) {
        console.error('Gemini API error:', error);
        throw new Error('Failed to analyze clause with AI. Please try again.');
    }
}

export async function generateContractSummary(
    contractText: string,
    analyzedClauses: { type: string; riskLevel: string }[]
): Promise<string> {
    const client = getGeminiClient();
    const model = client.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const highRiskCount = analyzedClauses.filter(c => c.riskLevel === 'high').length;
    const mediumRiskCount = analyzedClauses.filter(c => c.riskLevel === 'medium').length;

    const prompt = `Summarize this contract analysis briefly:

High-risk clauses: ${highRiskCount}
Medium-risk clauses: ${mediumRiskCount}
Total clauses: ${analyzedClauses.length}

Provide a 2-3 sentence summary with overall assessment and next steps.`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error('Gemini summary error:', error);
        return `Found ${highRiskCount} high-risk and ${mediumRiskCount} medium-risk clauses. Please review the detailed analysis below.`;
    }
}
