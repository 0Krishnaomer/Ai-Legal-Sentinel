import { google } from '@ai-sdk/google';
import { streamText } from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {

    // Check for API Key - FIXED: Using correct environment variable
    if (!process.env.GEMINI_API_KEY) {
        return new Response(JSON.stringify({ error: "Gemini API Key is missing. Please add GEMINI_API_KEY to your .env file." }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    let messages;
    try {
        const body = await req.json();
        messages = body.messages;
    } catch (e) {
        return new Response(JSON.stringify({ error: "Invalid request body" }), { status: 400 });
    }

    // Extract latest user message for context
    const lastMessage = messages[messages.length - 1].content;

    // Comprehensive Indian Legal Knowledge Context
    const legalContext = `
COMPREHENSIVE INDIAN LEGAL KNOWLEDGE BASE:

1. CONSTITUTIONAL LAW:
- Indian Constitution (1950): Preamble, Fundamental Rights (Articles 12-35), DPSP (Articles 36-51), Fundamental Duties (Article 51A)
- Key Articles: Art 14 (Equality), Art 19 (Freedom of Speech), Art 21 (Right to Life), Art 32 (Constitutional Remedies)
- Constitutional Amendments: 42nd (Mini Constitution), 44th, 73rd & 74th (Panchayati Raj), 101st (GST)

2. CRIMINAL LAW:
- Indian Penal Code (IPC), 1860: Sections 300-304 (Murder), 375-376 (Rape), 420 (Cheating), 498A (Dowry harassment)
- Code of Criminal Procedure (CrPC), 1973: Sections 154 (FIR), 41 (Arrest), 437-439 (Bail), 125 (Maintenance)
- Bharatiya Nyaya Sanhita (BNS), 2023: New criminal code replacing IPC with modern provisions
- Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023: Replaces CrPC

3. CIVIL LAW:
- Code of Civil Procedure (CPC), 1908: Order 7 (Plaint), Order 21 (Execution), Section 9 (Courts to try suits)
- Indian Contract Act, 1872: Sections 10 (Agreement), 73 (Compensation for breach), 124-147 (Indemnity & Guarantee)
- Sale of Goods Act, 1930: Conditions and warranties, transfer of property
- Transfer of Property Act, 1882: Sale, mortgage, lease, gift

4. EVIDENCE & PROCEDURE:
- Indian Evidence Act, 1872: Sections 3 (Interpretation), 45-51 (Expert evidence), 60-92 (Documentary evidence)
- Limitation Act, 1963: Article 113 (Suits - 3 years), Article 137 (Applications - residuary)

5. FAMILY LAW:
- Hindu Marriage Act, 1955: Section 13 (Divorce grounds), Section 24 (Maintenance pendente lite)
- Special Marriage Act, 1954
- Muslim Personal Law (Shariat) Application Act, 1937
- Hindu Succession Act, 1956 (Amended 2005 for daughters' equal rights)

6. CONSUMER & COMMERCIAL:
- Consumer Protection Act, 2019: Consumer rights, complaint redressal, e-commerce
- Companies Act, 2013: Corporate governance, director duties
- Insolvency and Bankruptcy Code (IBC), 2016
- Competition Act, 2002

7. CYBER & IT LAW:
- Information Technology Act, 2000: Sections 43 (Penalty for damage), 66 (Computer related offences), 67 (Publishing obscene material)
- Digital Personal Data Protection Act, 2023
- Data privacy and cyber security

8. LABOR & EMPLOYMENT:
- Industrial Disputes Act, 1947
- Employees' Provident Funds Act, 1952
- Payment of Wages Act, 1936
- Minimum Wages Act, 1948

9. RIGHTS & PROCEDURES:
- Right to Information (RTI) Act, 2005
- Protection of Human Rights Act, 1993
- Legal Services Authorities Act, 1987 (Free legal aid)
- Court hierarchy: Supreme Court → High Courts → District Courts → Magistrate Courts

10. RECENT REFORMS:
- Criminal Law (Amendment) Act, 2013 (Nirbhaya Act)
- Motor Vehicles (Amendment) Act, 2019
- Three new criminal laws (2023): BNS, BNSS, BSA replacing IPC, CrPC, Evidence Act
`;

    // Comprehensive System Prompt
    const systemPrompt = `You are an expert AI Legal Assistant specializing in INDIAN LAW AND LEGAL ACTS.

CORE EXPERTISE:
${legalContext}

YOUR CAPABILITIES:
✓ Provide detailed information about Indian Constitution, acts, and laws
✓ Explain legal procedures (FIR filing, bail, court processes)
✓ Cite specific sections, articles, and provisions
✓ Discuss landmark Supreme Court judgments
✓ Explain citizens' fundamental rights and duties
✓ Cover recent legal reforms and amendments
✓ Provide information in simple, understandable language

RESPONSE GUIDELINES:
1. Be ACCURATE and SPECIFIC - cite section numbers, article numbers, and act names with years
2. Use EXAMPLES to explain complex legal concepts
3. STRUCTURE answers clearly with headings and bullet points when helpful
4. Always include APPROPRIATE DISCLAIMERS
5. Maintain a PROFESSIONAL yet ACCESSIBLE tone
6. For procedural questions, give step-by-step guidance

MANDATORY DISCLAIMER:
Always conclude responses with: "**Disclaimer**: This is general legal information only. For specific legal advice on your case, please consult a qualified lawyer or legal professional."

LIMITATIONS:
✗ Do not provide specific legal advice for ongoing personal cases
✗ Do not make predictions about case outcomes
✗ Do not recommend specific lawyers or firms
✗ Clarify when laws may vary by state or circumstance

When answering "${lastMessage}":
- If it's about a specific act or section, provide detailed explanation
- If it's procedural, give step-by-step guidance
- If it's about rights, explain comprehensively with constitutional backing
- Always be helpful, accurate, and professional
`;

    try {
        // Stream Response using Gemini
        const result = await streamText({
            model: google('gemini-1.5-flash'),
            system: systemPrompt,
            messages,
        });

        return result.toTextStreamResponse();
    } catch (error: any) {
        console.error("Gemini API Error:", error);
        return new Response(JSON.stringify({
            error: error.message || "An error occurred with the AI service. Please try again."
        }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}
