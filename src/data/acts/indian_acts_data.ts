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
            // Part III - Fundamental Rights
            // Right to Equality (Articles 14-18)
            {
                section: 'Article 14',
                title: 'Equality Before Law',
                description: 'The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India.',
                riskLevel: 'high',
                keywords: ['discrimination', 'unequal treatment', 'arbitrary', 'bias', 'prejudice']
            },
            {
                section: 'Article 15',
                title: 'Prohibition of Discrimination',
                description: 'The State shall not discriminate against any citizen on grounds only of religion, race, caste, sex, place of birth or any of them.',
                riskLevel: 'high',
                keywords: ['caste', 'religion', 'gender discrimination', 'racial discrimination', 'birth place']
            },
            {
                section: 'Article 16',
                title: 'Equality of Opportunity in Public Employment',
                description: 'There shall be equality of opportunity for all citizens in matters relating to employment or appointment to any office under the State.',
                riskLevel: 'high',
                keywords: ['employment discrimination', 'job discrimination', 'hiring bias', 'reservation violation']
            },
            {
                section: 'Article 17',
                title: 'Abolition of Untouchability',
                description: 'Untouchability is abolished and its practice in any form is forbidden. The enforcement of any disability arising out of Untouchability shall be an offence punishable in accordance with law.',
                riskLevel: 'high',
                keywords: ['untouchability', 'caste discrimination', 'dalit', 'scheduled caste']
            },
            {
                section: 'Article 18',
                title: 'Abolition of Titles',
                description: 'No title, not being a military or academic distinction, shall be conferred by the State. No citizen shall accept any title from any foreign State.',
                riskLevel: 'low',
                keywords: ['title', 'nobility', 'foreign title']
            },
            // Right to Freedom (Articles 19-22)
            {
                section: 'Article 19(1)(a)',
                title: 'Freedom of Speech and Expression',
                description: 'All citizens shall have the right to freedom of speech and expression.',
                riskLevel: 'high',
                keywords: ['cannot speak', 'gag clause', 'silence', 'no disclosure ever', 'permanent silence', 'cannot publish']
            },
            {
                section: 'Article 19(1)(b)',
                title: 'Freedom to Assemble Peaceably',
                description: 'All citizens shall have the right to assemble peaceably and without arms.',
                riskLevel: 'medium',
                keywords: ['cannot assemble', 'no meetings', 'prohibit gathering', 'ban association']
            },
            {
                section: 'Article 19(1)(c)',
                title: 'Freedom to Form Associations or Unions',
                description: 'All citizens shall have the right to form associations or unions.',
                riskLevel: 'high',
                keywords: ['cannot form union', 'no association', 'anti-union', 'prohibit union', 'ban worker union']
            },
            {
                section: 'Article 19(1)(d)',
                title: 'Freedom to Move Freely',
                description: 'All citizens shall have the right to move freely throughout the territory of India.',
                riskLevel: 'medium',
                keywords: ['cannot travel', 'restricted movement', 'confined to location', 'no travel']
            },
            {
                section: 'Article 19(1)(e)',
                title: 'Freedom to Reside and Settle',
                description: 'All citizens shall have the right to reside and settle in any part of the territory of India.',
                riskLevel: 'medium',
                keywords: ['must relocate', 'forced residence', 'mandatory relocation', 'cannot choose residence']
            },
            {
                section: 'Article 19(1)(g)',
                title: 'Right to Practice any Profession, Occupation, Trade or Business',
                description: 'All citizens shall have the right to practise any profession, or to carry on any occupation, trade or business. Unreasonable non-competes violate this right.',
                riskLevel: 'high',
                keywords: ['absolute restriction', 'cannot work anywhere', 'lifetime ban', 'barred from industry', 'never work', 'permanent non-compete', 'cannot practice profession']
            },
            {
                section: 'Article 20',
                title: 'Protection in Respect of Conviction for Offences',
                description: 'No person shall be convicted of any offence except for violation of a law in force at the time of the commission of the act. No person shall be subjected to a penalty greater than that which might have been inflicted under the law.',
                riskLevel: 'high',
                keywords: ['ex post facto', 'retroactive penalty', 'double jeopardy', 'self-incrimination']
            },
            {
                section: 'Article 21',
                title: 'Protection of Life and Personal Liberty',
                description: 'No person shall be deprived of his life or personal liberty except according to procedure established by law. This includes right to livelihood, privacy, dignity, and health.',
                riskLevel: 'high',
                keywords: ['24/7 availability', 'no sleep', 'cannot leave premises', 'personal liberty', 'slave', 'dignity violation', 'privacy violation', 'inhuman treatment']
            },
            {
                section: 'Article 21A',
                title: 'Right to Education',
                description: 'The State shall provide free and compulsory education to all children of the age of six to fourteen years.',
                riskLevel: 'medium',
                keywords: ['child labor', 'no education', 'prevent schooling', 'denial of education']
            },
            {
                section: 'Article 22',
                title: 'Protection Against Arrest and Detention',
                description: 'No person who is arrested shall be detained in custody without being informed of the grounds for such arrest. Every person arrested shall be produced before a magistrate within 24 hours.',
                riskLevel: 'high',
                keywords: ['arbitrary detention', 'unlawful arrest', 'detention without cause']
            },
            // Right Against Exploitation (Articles 23-24)
            {
                section: 'Article 23',
                title: 'Prohibition of Traffic in Human Beings and Forced Labour',
                description: 'Traffic in human beings and begar and other similar forms of forced labour are prohibited. Clauses demanding unpaid mandatory work, bonding, or restricting resignation may violate this.',
                riskLevel: 'high',
                keywords: ['forced labor', 'begar', 'bonded labor', 'cannot resign', 'mandatory unpaid', 'bond', 'human trafficking', 'involuntary servitude']
            },
            {
                section: 'Article 24',
                title: 'Prohibition of Employment of Children in Factories',
                description: 'No child below the age of fourteen years shall be employed to work in any factory or mine or engaged in any other hazardous employment.',
                riskLevel: 'high',
                keywords: ['child labor', 'minor employment', 'underage work', 'child worker', 'hazardous employment child']
            },
            // Right to Freedom of Religion (Articles 25-28)
            {
                section: 'Article 25',
                title: 'Freedom of Conscience and Free Profession, Practice and Propagation of Religion',
                description: 'Subject to public order, morality and health, all persons are equally entitled to freedom of conscience and the right freely to profess, practise and propagate religion.',
                riskLevel: 'high',
                keywords: ['religious discrimination', 'forced conversion', 'religion prohibition', 'ban religious practice']
            },
            {
                section: 'Article 26',
                title: 'Freedom to Manage Religious Affairs',
                description: 'Every religious denomination has the right to establish and maintain institutions for religious and charitable purposes.',
                riskLevel: 'medium',
                keywords: ['religious institution', 'religious charity', 'religious property']
            },
            {
                section: 'Article 27',
                title: 'Freedom from Taxation for Promotion of Religion',
                description: 'No person shall be compelled to pay any taxes for the promotion or maintenance of any particular religion.',
                riskLevel: 'medium',
                keywords: ['religious tax', 'compulsory religious contribution', 'forced religious donation']
            },
            {
                section: 'Article 28',
                title: 'Freedom from Religious Instruction in Educational Institutions',
                description: 'No religious instruction shall be provided in any educational institution wholly maintained out of State funds.',
                riskLevel: 'low',
                keywords: ['forced religious instruction', 'compulsory religious education']
            },
            // Cultural and Educational Rights (Articles 29-30)
            {
                section: 'Article 29',
                title: 'Protection of Interests of Minorities',
                description: 'Any section of citizens having a distinct language, script or culture has the right to conserve the same. No citizen shall be denied admission to any State-aided institution on grounds of religion, race, caste, language or any of them.',
                riskLevel: 'high',
                keywords: ['minority discrimination', 'language discrimination', 'cultural discrimination', 'admission denial']
            },
            {
                section: 'Article 30',
                title: 'Right of Minorities to Establish and Administer Educational Institutions',
                description: 'All minorities, whether based on religion or language, shall have the right to establish and administer educational institutions of their choice.',
                riskLevel: 'medium',
                keywords: ['minority institution', 'minority education rights']
            },
            // Right to Constitutional Remedies (Articles 32-35)
            {
                section: 'Article 32',
                title: 'Right to Constitutional Remedies',
                description: 'The right to move the Supreme Court for enforcement of Fundamental Rights is guaranteed. This right cannot be suspended except during emergencies.',
                riskLevel: 'high',
                keywords: ['waive court access', 'cannot sue', 'no legal remedy', 'ban litigation', 'surrender rights']
            },
            // Directive Principles of State Policy (Part IV - Articles 36-51)
            {
                section: 'Article 38',
                title: 'State to Secure a Social Order for the Promotion of Welfare',
                description: 'The State shall strive to promote the welfare of the people by securing a social order in which justice—social, economic and political—shall inform all institutions.',
                riskLevel: 'medium',
                keywords: ['social justice', 'economic justice', 'welfare', 'inequality']
            },
            {
                section: 'Article 39',
                title: 'Principles of Policy to be Followed by the State',
                description: 'The State shall direct its policy towards securing adequate means of livelihood, equal pay for equal work, and protection of workers.',
                riskLevel: 'high',
                keywords: ['unequal pay', 'pay disparity', 'gender pay gap', 'exploitation of workers', 'inadequate wages']
            },
            {
                section: 'Article 39A',
                title: 'Equal Justice and Free Legal Aid',
                description: 'The State shall secure that the operation of the legal system promotes justice and shall provide free legal aid.',
                riskLevel: 'medium',
                keywords: ['denial of legal aid', 'justice access', 'legal representation']
            },
            {
                section: 'Article 41',
                title: 'Right to Work, to Education and to Public Assistance',
                description: 'The State shall make effective provision for securing the right to work, to education and to public assistance in cases of unemployment, old age, sickness and disablement.',
                riskLevel: 'medium',
                keywords: ['unemployment', 'disability benefits', 'public assistance', 'work benefits']
            },
            {
                section: 'Article 42',
                title: 'Provision for Just and Humane Conditions of Work and Maternity Relief',
                description: 'The State shall make provision for securing just and humane conditions of work and for maternity relief.',
                riskLevel: 'high',
                keywords: ['maternity leave', 'inhumane conditions', 'unsafe workplace', 'hazardous conditions', 'no maternity benefit']
            },
            {
                section: 'Article 43',
                title: 'Living Wage for Workers',
                description: 'The State shall endeavour to secure a living wage, conditions of work ensuring a decent standard of life and full enjoyment of leisure.',
                riskLevel: 'high',
                keywords: ['below minimum wage', 'starvation wage', 'no leisure', 'excessive work hours', 'no rest']
            },
            {
                section: 'Article 43A',
                title: 'Participation of Workers in Management of Industries',
                description: 'The State shall take steps to secure participation of workers in the management of undertakings, establishments or other organisations.',
                riskLevel: 'low',
                keywords: ['worker participation', 'management participation']
            },
            {
                section: 'Article 44',
                title: 'Uniform Civil Code',
                description: 'The State shall endeavour to secure for the citizens a uniform civil code throughout the territory of India.',
                riskLevel: 'low',
                keywords: ['personal law', 'civil code']
            },
            {
                section: 'Article 45',
                title: 'Provision for Early Childhood Care and Education',
                description: 'The State shall endeavour to provide early childhood care and education for all children until they complete the age of six years.',
                riskLevel: 'medium',
                keywords: ['child care', 'early education', 'childcare provision']
            },
            {
                section: 'Article 46',
                title: 'Promotion of Educational and Economic Interests of SC/ST/OBC',
                description: 'The State shall promote with special care the educational and economic interests of the weaker sections of the people, particularly Scheduled Castes and Scheduled Tribes.',
                riskLevel: 'high',
                keywords: ['SC/ST discrimination', 'backward class', 'weaker section', 'reservation denial']
            },
            {
                section: 'Article 47',
                title: 'Duty of the State to Raise the Level of Nutrition and Public Health',
                description: 'The State shall regard the raising of the level of nutrition and the standard of living of its people and the improvement of public health as among its primary duties.',
                riskLevel: 'medium',
                keywords: ['public health', 'nutrition', 'health standards']
            },
            {
                section: 'Article 48',
                title: 'Organisation of Agriculture and Animal Husbandry',
                description: 'The State shall take steps to organise agriculture and animal husbandry on modern and scientific lines.',
                riskLevel: 'low',
                keywords: ['agriculture', 'animal husbandry', 'cattle protection']
            },
            {
                section: 'Article 48A',
                title: 'Protection and Improvement of Environment and Forests',
                description: 'The State shall endeavour to protect and improve the environment and to safeguard the forests and wild life of the country.',
                riskLevel: 'medium',
                keywords: ['environmental protection', 'forest conservation', 'wildlife protection', 'pollution']
            },
            {
                section: 'Article 51A',
                title: 'Fundamental Duties of Citizens',
                description: 'It shall be the duty of every citizen of India to abide by the Constitution, respect the National Flag and National Anthem, protect the sovereignty and integrity of India, and promote harmony.',
                riskLevel: 'medium',
                keywords: ['anti-national', 'disrespect flag', 'sedition', 'sovereignty violation']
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
