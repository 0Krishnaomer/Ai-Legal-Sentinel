// Structured data for Indian Acts to be used in analysis

export interface IndianAct {
    id: string;
    title: string;
    year: number;
    description: string;
    importantSections: {
        section: string;
        title: string;
        description: string;
        riskLevel: 'high' | 'medium' | 'low';
        keywords: string[];
    }[];
}

export const INDIAN_ACTS: IndianAct[] = [
    {
        id: 'ica_1872',
        title: 'The Indian Contract Act',
        year: 1872,
        description: 'The foundation of contract law in India, governing the formation, performance, and enforceability of contracts.',
        importantSections: [
            {
                section: 'Section 27',
                title: 'Agreement in Restraint of Trade Void',
                description: 'Every agreement by which any one is restrained from exercising a lawful profession, trade or business of any kind, is to that extent void.',
                riskLevel: 'high',
                keywords: ['non-compete', 'restraint of trade', 'cannot work', 'competitor']
            },
            {
                section: 'Section 28',
                title: 'Agreements in Restraint of Legal Proceedings',
                description: 'Agreements that restrict a party from enforcing their rights in a court of law or limit the time within which rights can be enforced are void.',
                riskLevel: 'high',
                keywords: ['jurisdiction', 'arbitration', 'legal proceedings', 'court']
            },
            {
                section: 'Section 23',
                title: 'What Considerations and Objects are Lawful, and What Not',
                description: 'The consideration or object of an agreement is lawful unless it is forbidden by law, fraudulent, or opposed to public policy.',
                riskLevel: 'high',
                keywords: ['unlawful', 'fraudulent', 'public policy', 'illegal']
            },
            {
                section: 'Section 73',
                title: 'Compensation for Loss or Damage Caused by Breach of Contract',
                description: 'Party who suffers from breach of contract is entitled to receive compensation for any loss or damage caused.',
                riskLevel: 'medium',
                keywords: ['damages', 'breach', 'compensation', 'penalty']
            },
            {
                section: 'Section 74',
                title: 'Compensation for Breach of Contract Where Penalty Stipulated',
                description: 'If a contract stipulates a penalty for breach, the clear party is entitled to reasonable compensation not exceeding the amount so named.',
                riskLevel: 'medium',
                keywords: ['liquidated damages', 'penalty', 'fine']
            }
        ]
    },
    {
        id: 'it_act_2000',
        title: 'The Information Technology Act',
        year: 2000,
        description: 'The primary law in India dealing with cybercrime and electronic commerce.',
        importantSections: [
            {
                section: 'Section 43A',
                title: 'Compensation for Failure to Protect Data',
                description: 'Body corporate handling sensitive personal data must maintain reasonable security practices. Failure to do so resulting in wrongful loss makes them liable to pay damages.',
                riskLevel: 'medium',
                keywords: ['negligence in data security', 'failure to protect data']
            },
            {
                section: 'Section 72A',
                title: 'Punishment for Disclosure of Information in Breach of Lawful Contract',
                description: 'Disclosure of personal information obtained under contract without consent or in breach of contract is punishable.',
                riskLevel: 'high',
                keywords: ['unauthorized disclosure', 'breach of lawful contract', 'leak personal info']
            }
        ]
    },
    {
        id: 'copyright_act_1957',
        title: 'The Copyright Act',
        year: 1957,
        description: 'Governs copyright law in India, protecting literary, dramatic, musical, and artistic works.',
        importantSections: [
            {
                section: 'Section 17',
                title: 'First Owner of Copyright',
                description: 'Generally, the author is the first owner. However, in employment, the employer is the owner unless there is an agreement to the contrary. For commissioned work, ownership depends on the specific terms.',
                riskLevel: 'medium',
                keywords: ['copyright', 'ownership', 'work for hire', 'assignment', 'ip']
            },
            {
                section: 'Section 57',
                title: 'Author\'s Special Rights (Moral Rights)',
                description: 'Authors have the right to claim authorship (paternity) and restrain distortion/mutilation (integrity) of their work, even after assignment.',
                riskLevel: 'medium',
                keywords: ['moral rights', 'credit', 'authorship', 'integrity']
            }
        ]
    },
    {
        id: 'constitution_india',
        title: 'The Constitution of India',
        year: 1950,
        description: 'The supreme law of India. Contracts violating Fundamental Rights are void.',
        importantSections: [
            {
                section: 'Article 14',
                title: 'Right to Equality',
                description: 'Prohibits discrimination on grounds of religion, race, caste, sex or place of birth. Discriminatory clauses in employment are unconstitutional.',
                riskLevel: 'high',
                keywords: ['discrimination', 'caste', 'religion', 'gender bias', 'segregation']
            },
            {
                section: 'Article 19(1)(g)',
                title: 'Right to Practice any Profession',
                description: 'Guarantees the right to practice any profession, or to carry on any occupation, trade or business. Unreasonable non-competes violate this at a fundamental level.',
                riskLevel: 'high',
                keywords: ['absolute restriction', 'cannot work anywhere', 'lifetime ban', 'barred from industry', 'never work']
            },
            {
                section: 'Article 21',
                title: 'Right to Life and Personal Liberty',
                description: 'No person shall be deprived of his life or personal liberty except according to procedure established by law. Extremely oppressive work conditions may violate this.',
                riskLevel: 'high',
                keywords: ['24/7 availability', 'no sleep', 'cannot leave premises', 'personal liberty', 'slave']
            },
            {
                section: 'Article 23',
                title: 'Prohibition of Traffic in Human Beings and Forced Labour',
                description: 'Prohibits forced labor. Clauses demanding unpaid work, bonding, or restricting resignation without reasonable cause may violate this.',
                riskLevel: 'high',
                keywords: ['forced labor', 'begar', 'bonded labor', 'cannot resign', 'mandatory unpaid', 'bond']
            }
        ]
    },
    {
        id: 'ipc_1860',
        title: 'Indian Penal Code (IPC)',
        year: 1860,
        description: 'Covers criminal offenses including defamation and obscenity.',
        importantSections: [
            {
                section: 'Section 499',
                title: 'Defamation',
                description: 'Clauses that contain derogatory, defamatory, or offensively insulting language against a party are potential criminal offenses.',
                riskLevel: 'high',
                keywords: ['defamatory', 'slander', 'libel', 'idiot', 'stupid', 'incompetent fool', 'trash', 'useless', 'disgrace']
            },
            {
                section: 'Section 294',
                title: 'Obscene Acts and Songs',
                description: 'Use of obscene language in a public document or contract can be an offense.',
                riskLevel: 'medium',
                keywords: ['obscene', 'vulgar', 'offensive language', 'profanity', 'abusive']
            }
        ]
    }
];

export function getRelevantIndianLaw(clauseText: string): { act: string; section: string; title: string; risk: string } | null {
    const lowerText = clauseText.toLowerCase();

    for (const act of INDIAN_ACTS) {
        for (const sec of act.importantSections) {
            for (const keyword of sec.keywords) {
                if (lowerText.includes(keyword)) {
                    return {
                        act: act.title,
                        section: sec.section,
                        title: sec.title,
                        risk: sec.riskLevel
                    };
                }
            }
        }
    }
    return null;
}
