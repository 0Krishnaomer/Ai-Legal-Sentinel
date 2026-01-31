# AI Legal Sentinel ⚖️🇮🇳

Advanced AI-powered legal contract analysis system specifically designed for the Indian legal framework. 

## 🚀 Overview
AI Legal Sentinel protects freelancers, small businesses, and individuals from predatory contract clauses. It analyzes legal documents against Indian Law (Constitution, IT Act, Contract Act, Copyright Act, and IPC) to identify high-risk areas, illegal trade restraints, and offensive language.

## ✨ Key Features
- **Deep Contract Analysis**: Identifies high, medium, and low-risk clauses using Google Gemini AI.
- **Indian Law Integration**: Specifically checks for violations of:
  - **Constitution of India**: Fundamental Rights (Articles 14, 19, 21, 23).
  - **Indian Contract Act**: Section 27 (Restraint of Trade).
  - **IT Act**: Sections 43A and 72A (Data Protection & Privacy).
  - **IPC**: Section 499 (Defamation/Offensiveness).
- **Redlining & ELI5**: Explains complex legal jargon in "Explain Like I'm 5" language.
- **Negotiation Tips**: Provides actionable advice on "What to do" and "Legal Rights" for each clause.
- **Company Verification**: Checks GSTIN and CIN legitimacy of the counterparty.

## 🛠️ Tech Stack
- **Frontend**: Next.js 15, Framer Motion, Tailwind CSS
- **Backend**: Next.js API Routes, NextAuth.js
- **AI**: Google Generative AI (Gemini Flash/Pro)
- **Database**: Prisma with SQLite
- **File Parsing**: Mammoth (DOCX), PDF-Parse (PDF)

## 🏁 Getting Started

### Prerequisites
- Node.js 18+
- npm / yarn / pnpm

### Installation
1. Clone the repo
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your `.env`:
   ```env
   GEMINI_API_KEY=your_key_here
   AUTH_SECRET=your_secret_here
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```

## 📜 License
MIT License. Created for the Advanced Agentic Coding Hackathon.
# Ai-Legal-Sentinel
