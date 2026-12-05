const asset = (name) => `/images/templates/meridian/${name}`;

export const formatEur = (value) =>
    new Intl.NumberFormat('en-NL', {
        style: 'currency',
        currency: 'EUR',
        maximumFractionDigits: 0,
    }).format(value);

export const content = {
    mark: 'Meridian',
    tagline: 'Counsel',
    city: 'Amsterdam',
    phone: '+31 20 555 2140',
    email: 'intake@meridiancounsel.nl',
    address: 'Keizersgracht 555, 1017 DR Amsterdam',
    addressShort: 'Keizersgracht 555 · Amsterdam',
    linkedin: 'linkedin.com/company/meridian-counsel',
    hoursLabel: 'Mon–Fri 09:00–18:00 · By appointment',

    nav: [
        { label: 'Home', path: '/' },
        { label: 'How We Work', path: '/how-we-work' },
        { label: 'Practice & Results', path: '/practice' },
        { label: 'About', path: '/about' },
        { label: 'Consult', path: '/consult' },
    ],

    cta: 'Request a consult',

    home: {
        eyebrow: 'Commercial counsel · Amsterdam',
        title: 'Clarity when the stakes are high.',
        lede: 'Meridian is a boutique firm for founders, boards, and family offices who need precise commercial advice — and a calm path through dispute when negotiation ends.',
        primary: 'Do I have a case?',
        secondary: 'See practice areas',
        heroImage: asset('hero.jpg'),
        heroAlt: 'Quiet modern law office with tall windows and warm daylight',
        redacted: {
            eyebrow: 'What we stand for',
            lines: [
                {
                    id: 'r1',
                    before: 'We take matters we can ',
                    reveal: 'win or settle with integrity',
                    after: ' — not volume for its own sake.',
                },
                {
                    id: 'r2',
                    before: 'Every engagement opens with a ',
                    reveal: 'written strategy memo',
                    after: ' within five business days.',
                },
                {
                    id: 'r3',
                    before: 'Fees are agreed before work begins: ',
                    reveal: 'fixed, capped, or staged',
                    after: ' — never opaque.',
                },
            ],
        },
        promise: {
            eyebrow: 'The Meridian standard',
            title: 'Authoritative advice. Measured advocacy.',
            body: 'We combine boardroom clarity with courtroom readiness. Small teams, senior time, and correspondence you would be proud to put in front of a counterpart.',
            image: asset('library.jpg'),
            alt: 'Law library shelves with warm ambient light',
            points: [
                {
                    title: 'Partner-led from day one',
                    body: 'You work with the lawyer who owns the matter — not a rotating cast of juniors.',
                },
                {
                    title: 'Strategy before hours',
                    body: 'We map outcomes, leverage, and risk before we bill a second of advocacy.',
                },
                {
                    title: 'Cross-border fluency',
                    body: 'Dutch, English, and EU frameworks handled as one conversation — not three firms.',
                },
            ],
        },
        stats: [
            { id: 'matters', value: 340, suffix: '+', label: 'Matters closed' },
            { id: 'settled', value: 78, suffix: '%', label: 'Resolved pre-hearing' },
            { id: 'years', value: 18, suffix: '', label: 'Years of practice' },
            { id: 'recover', value: 92, suffix: 'M', prefix: '€', label: 'Client recoveries' },
        ],
        insights: {
            eyebrow: 'Insights',
            title: 'Brief notes from the desk.',
            items: [
                {
                    id: 'i1',
                    tag: 'Shareholder disputes',
                    title: 'When a deadlock clause is not enough',
                    excerpt: 'How we structure escalation pathways that courts actually respect.',
                    date: '12 Nov 2026',
                    image: asset('insight-1.jpg'),
                    alt: 'Open notebook and pen on a desk',
                },
                {
                    id: 'i2',
                    tag: 'Commercial contracts',
                    title: 'Termination for convenience, rewritten',
                    excerpt: 'Clauses that protect cash flow without inviting opportunistic exits.',
                    date: '28 Oct 2026',
                    image: asset('insight-2.jpg'),
                    alt: 'Business discussion across a conference table',
                },
                {
                    id: 'i3',
                    tag: 'Employment',
                    title: 'Executive exits without the theatre',
                    excerpt: 'Settlement architecture that keeps reputations and NDAs intact.',
                    date: '4 Oct 2026',
                    image: asset('documents.jpg'),
                    alt: 'Signed documents and fountain pen',
                },
            ],
        },
        ctaBand: {
            title: 'Not sure if you have a matter?',
            body: 'Four short questions. A clear next step — not a sales pitch.',
            primary: 'Start the triage',
            secondary: 'Book a consult',
        },
    },

    howWeWork: {
        eyebrow: 'Engagement',
        title: 'How Meridian works with you.',
        lede: 'A disciplined process designed for executives who value time, written clarity, and predictable fees.',
        heroImage: asset('work-hero.jpg'),
        heroAlt: 'Laptop and papers arranged for a focused work session',
        steps: [
            {
                num: '01',
                title: 'Intake & conflict check',
                body: 'A confidential call or written brief. We confirm conflicts, jurisdiction, and whether we are the right firm — within 48 hours.',
                timing: '1–2 days',
            },
            {
                num: '02',
                title: 'Strategy memo',
                body: 'A five-page (or less) memo: facts as we understand them, options, leverage points, likely timelines, and fee proposal.',
                timing: '3–5 days',
            },
            {
                num: '03',
                title: 'Engagement letter',
                body: 'Scope, fee model, reporting cadence, and decision rights — signed before substantive work begins.',
                timing: 'Same week',
            },
            {
                num: '04',
                title: 'Execution & cadence',
                body: 'Weekly written updates on active disputes; milestone reports on advisory work. You always know the next move.',
                timing: 'Ongoing',
            },
        ],
        fees: {
            eyebrow: 'Fee structures',
            title: 'Transparent by design.',
            body: 'We propose the model that fits the matter — and we put the numbers in writing before you commit.',
            models: [
                {
                    id: 'fixed',
                    name: 'Fixed fee',
                    detail: 'Best for defined advisory scopes: contract suites, policy reviews, board memos.',
                    range: 'From €4,500',
                    note: 'Milestones billed on delivery',
                },
                {
                    id: 'capped',
                    name: 'Capped hourly',
                    detail: 'Hourly work with a hard ceiling agreed up front — common for early-stage disputes.',
                    range: '€295–€475 / hr',
                    note: 'Partner & counsel rates published',
                },
                {
                    id: 'staged',
                    name: 'Staged litigation',
                    detail: 'Phases with go/no-go gates: pleadings, discovery, mediation, hearing.',
                    range: 'Phase budgets',
                    note: 'You approve each gate in writing',
                },
                {
                    id: 'success',
                    name: 'Success element',
                    detail: 'Where ethical rules allow, a reduced base fee plus outcome-linked component.',
                    range: 'Case-by-case',
                    note: 'Always disclosed in the letter',
                },
            ],
        },
        principles: [
            {
                title: 'No surprise invoices',
                body: 'If scope drifts, we pause and re-paper before continuing.',
            },
            {
                title: 'Senior minutes, not junior padding',
                body: 'Associates support research; partners own strategy and client contact.',
            },
            {
                title: 'Plain-language drafts',
                body: 'We write for decision-makers first — counsel second.',
            },
        ],
        image: asset('office.jpg'),
        imageAlt: 'Bright contemporary office interior with glass partitions',
    },

    practice: {
        eyebrow: 'Practice areas & results',
        title: 'Open a case file.',
        lede: 'Select a practice folder to review process, typical timelines, and fee posture — then see how matters like yours have resolved.',
        heroImage: asset('practice-hero.jpg'),
        heroAlt: 'Judge gavel resting on a polished wooden desk',
        folders: [
            {
                id: 'shareholder',
                tab: 'Shareholder',
                title: 'Shareholder & governance disputes',
                summary:
                    'Deadlocks, squeeze-outs, information rights, and board-level conflict for private companies and family holdings.',
                process: [
                    'Map articles, SHA, and actual practice',
                    'Preserve evidence and information rights',
                    'Negotiate or petition with a clear endgame',
                ],
                timeline: '3–14 months typical',
                fees: 'Capped hourly or staged — strategy memo from €3,800',
                image: asset('meeting.jpg'),
                alt: 'Partners in discussion around a conference table',
            },
            {
                id: 'commercial',
                tab: 'Commercial',
                title: 'Commercial contracts & breaches',
                summary:
                    'Supply, SaaS, distribution, and M&A earn-out disputes where the paper and the practice have diverged.',
                process: [
                    'Clause-level risk and remedy map',
                    'Pre-action correspondence that holds up',
                    'Mediation-ready file or pleadings',
                ],
                timeline: '2–10 months typical',
                fees: 'Fixed for advisory; staged for disputes',
                image: asset('documents.jpg'),
                alt: 'Contract documents with a fountain pen',
            },
            {
                id: 'employment',
                tab: 'Employment',
                title: 'Executive employment & exits',
                summary:
                    'C-suite appointments, garden leave, restrictive covenants, and confidential settlements.',
                process: [
                    'Privilege-safe fact gather',
                    'Package design (cash, equity, narrative)',
                    'Hard negotiation with a soft landing',
                ],
                timeline: '2–8 weeks typical',
                fees: 'Fixed packages from €6,500',
                image: asset('consult-hero.jpg'),
                alt: 'Professional handshake in a bright meeting room',
            },
            {
                id: 'regulatory',
                tab: 'Regulatory',
                title: 'Regulatory & reputational risk',
                summary:
                    'Dawn-raid readiness, regulator correspondence, and crisis counsel for regulated and high-visibility clients.',
                process: [
                    'Rapid response protocol',
                    'Single narrative across counsel & PR',
                    'Remediation that regulators can trust',
                ],
                timeline: 'Days to months',
                fees: 'Retainer or emergency capped day rates',
                image: asset('building.jpg'),
                alt: 'Contemporary glass office tower against clear sky',
            },
            {
                id: 'advisory',
                tab: 'Advisory',
                title: 'Standing commercial advisory',
                summary:
                    'Outside general counsel for growth companies — contracts, board packs, and dispute prevention.',
                process: [
                    'Monthly priority board',
                    'Template and playbook build',
                    'Escalation into dispute when needed',
                ],
                timeline: 'Ongoing retainer',
                fees: 'Monthly retainers from €4,200',
                image: asset('office.jpg'),
                alt: 'Open-plan professional workspace with natural light',
            },
        ],
        results: {
            eyebrow: 'Selected results',
            title: 'Outcomes, not adjectives.',
            body: 'A sample of closed matters. Names redacted where confidentiality requires — the stamps are real.',
            items: [
                {
                    id: 'res1',
                    stamp: 'WON',
                    stampTone: 'won',
                    matter: 'Shareholder petition · tech scale-up',
                    detail: 'Court-ordered buy-out at independently valued price after deadlock.',
                    value: '€4.2M',
                    year: '2025',
                },
                {
                    id: 'res2',
                    stamp: 'SETTLED',
                    stampTone: 'settled',
                    matter: 'SaaS supply termination · EU distributor',
                    detail: 'Pre-hearing settlement preserving continuity for both sides.',
                    value: '€1.8M',
                    year: '2025',
                },
                {
                    id: 'res3',
                    stamp: 'WON',
                    stampTone: 'won',
                    matter: 'Earn-out dispute · industrial carve-out',
                    detail: 'Full earn-out awarded after forensic accounting and hearing.',
                    value: '€6.7M',
                    year: '2024',
                },
                {
                    id: 'res4',
                    stamp: 'SETTLED',
                    stampTone: 'settled',
                    matter: 'Executive exit · listed subsidiary',
                    detail: 'Confidential package closed in 19 days; covenants mutualised.',
                    value: '—',
                    year: '2026',
                },
                {
                    id: 'res5',
                    stamp: 'WON',
                    stampTone: 'won',
                    matter: 'IP licence breach · life sciences',
                    detail: 'Injunctive relief plus damages; licence renegotiated on client terms.',
                    value: '€2.1M',
                    year: '2024',
                },
                {
                    id: 'res6',
                    stamp: 'SETTLED',
                    stampTone: 'settled',
                    matter: 'Family office governance · Benelux',
                    detail: 'New SHA and board protocol; litigation discontinued by consent.',
                    value: '—',
                    year: '2025',
                },
            ],
        },
    },

    about: {
        eyebrow: 'The firm',
        title: 'A small bench. Senior minutes.',
        lede: 'Meridian was founded to give commercial clients the focus of a boutique with the judgment of litigators who have sat across from the largest firms.',
        heroImage: asset('about-hero.jpg'),
        heroAlt: 'Professionals in formal attire in a refined interior',
        story: {
            title: 'Why Meridian exists',
            body: 'Too many mid-market companies are either over-serviced by global firms or under-served by generalists. We built a practice that stays small enough for partners to know every active file — and sharp enough to stand up in complex commercial disputes.',
            image: asset('library.jpg'),
            alt: 'Quiet law library aisle with classic shelving',
        },
        team: [
            {
                id: 'elena',
                name: 'Elena Visser',
                role: 'Managing Partner · Disputes',
                bio: 'Former senior associate at a Magic Circle disputes desk. Elena leads shareholder and high-value commercial litigation. Fluent in Dutch and English.',
                image: asset('partner-1.jpg'),
                alt: 'Portrait of Elena Visser, managing partner',
            },
            {
                id: 'marcus',
                name: 'Marcus Hale',
                role: 'Partner · Commercial advisory',
                bio: 'Ex-general counsel for a Series C SaaS group. Marcus designs contract systems and steers clients clear of avoidable fights.',
                image: asset('partner-2.jpg'),
                alt: 'Portrait of Marcus Hale, partner',
            },
            {
                id: 'amira',
                name: 'Amira Okonkwo',
                role: 'Partner · Employment & reputation',
                bio: 'Specialises in executive exits and sensitive regulatory correspondence. Previously at a leading employment boutique.',
                image: asset('partner-3.jpg'),
                alt: 'Portrait of Amira Okonkwo, partner',
            },
            {
                id: 'jonas',
                name: 'Jonas Bergman',
                role: 'Counsel · Cross-border',
                bio: 'Swedish-Dutch counsel focused on distribution, agency, and EU private international law questions.',
                image: asset('partner-4.jpg'),
                alt: 'Portrait of Jonas Bergman, counsel',
            },
        ],
        values: [
            {
                title: 'Judgment over volume',
                body: 'We decline matters that do not fit — better an honest no than a distracted yes.',
            },
            {
                title: 'Written before spoken',
                body: 'Important advice lands in a memo you can circulate to your board.',
            },
            {
                title: 'Respect for the other side',
                body: 'Hard positions, civil tone. Settlements stick when dignity is preserved.',
            },
        ],
    },

    consult: {
        eyebrow: 'Consultation',
        title: 'Start with a clear next step.',
        lede: 'Book a confidential consult, or run the four-step triage if you are not sure whether Meridian is the right fit yet.',
        heroImage: asset('consult-hero.jpg'),
        heroAlt: 'Two professionals shaking hands after a meeting',
        triage: {
            eyebrow: 'Do I have a case?',
            title: 'Four questions. A confident next step.',
            steps: [
                {
                    id: 'matter',
                    question: 'What best describes your situation?',
                    options: [
                        { id: 'dispute', label: 'An active or looming dispute', weight: 3 },
                        { id: 'contract', label: 'A contract or deal that needs hardening', weight: 2 },
                        { id: 'exit', label: 'An executive exit or employment issue', weight: 2 },
                        { id: 'explore', label: 'I am exploring options / prevention', weight: 1 },
                    ],
                },
                {
                    id: 'stakes',
                    question: 'What is roughly at stake?',
                    options: [
                        { id: 'high', label: 'Over €500,000 or mission-critical IP / control', weight: 3 },
                        { id: 'mid', label: '€100,000–€500,000 or material reputation', weight: 2 },
                        { id: 'low', label: 'Under €100,000 / early-stage risk', weight: 1 },
                        { id: 'unclear', label: 'Not sure yet — need help sizing it', weight: 2 },
                    ],
                },
                {
                    id: 'timing',
                    question: 'How urgent is a first move?',
                    options: [
                        { id: 'now', label: 'This week — deadlines or pressure', weight: 3 },
                        { id: 'month', label: 'Within the next month', weight: 2 },
                        { id: 'quarter', label: 'This quarter / planning ahead', weight: 1 },
                        { id: 'quiet', label: 'Quietly building a file', weight: 1 },
                    ],
                },
                {
                    id: 'counsel',
                    question: 'Do you already have counsel on this?',
                    options: [
                        { id: 'none', label: 'No — starting fresh', weight: 2 },
                        { id: 'second', label: 'Yes — seeking a second opinion', weight: 3 },
                        { id: 'co', label: 'Yes — looking for co-counsel', weight: 2 },
                        { id: 'replace', label: 'Considering a change of counsel', weight: 3 },
                    ],
                },
            ],
            outcomes: {
                strong: {
                    title: 'Yes — this looks like a Meridian matter.',
                    body: 'Based on your answers, we recommend a partner consult within five business days. Bring any contracts, correspondence, or board minutes you already have.',
                    cta: 'Book a partner consult',
                    tone: 'strong',
                },
                likely: {
                    title: 'Promising — let’s scope it properly.',
                    body: 'There is enough signal to warrant a structured intake. We will confirm fit and conflicts, then propose a strategy memo if we proceed.',
                    cta: 'Request intake',
                    tone: 'likely',
                },
                early: {
                    title: 'Early — but worth a short call.',
                    body: 'You may not need full dispute counsel yet. A brief advisory consult can clarify prevention steps and whether to watch or move.',
                    cta: 'Book a short consult',
                    tone: 'early',
                },
            },
        },
        form: {
            title: 'Request a confidential consult',
            body: 'We respond within one business day. Conflict checks are free and confidential.',
            partners: [
                { id: 'any', name: 'First available partner' },
                { id: 'elena', name: 'Elena Visser — Disputes' },
                { id: 'marcus', name: 'Marcus Hale — Advisory' },
                { id: 'amira', name: 'Amira Okonkwo — Employment' },
                { id: 'jonas', name: 'Jonas Bergman — Cross-border' },
            ],
            topics: [
                { id: 'shareholder', label: 'Shareholder / governance' },
                { id: 'commercial', label: 'Commercial dispute' },
                { id: 'employment', label: 'Executive employment' },
                { id: 'regulatory', label: 'Regulatory / reputation' },
                { id: 'advisory', label: 'Standing advisory' },
                { id: 'other', label: 'Other / not sure' },
            ],
            slots: [
                'Tue 10:00',
                'Tue 14:30',
                'Wed 09:30',
                'Wed 16:00',
                'Thu 11:00',
                'Fri 10:30',
            ],
            successTitle: 'Consult request received.',
            successBody:
                'A member of the Meridian team will confirm by email within one business day. Please check spam folders for intake@meridiancounsel.nl.',
        },
        faq: [
            {
                q: 'Is the first consult billed?',
                a: 'The initial 30-minute fit call is complimentary. Strategy memos and substantive advice are quoted before work starts.',
            },
            {
                q: 'Can you act against my current counsel?',
                a: 'We run conflict checks first. Second opinions and co-counsel arrangements are common; we are transparent about boundaries.',
            },
            {
                q: 'Do you work outside the Netherlands?',
                a: 'Yes — with local counsel where required. Cross-border commercial matters are a core part of the practice.',
            },
            {
                q: 'How confidential is triage?',
                a: 'Answers stay in your browser until you choose to book. Nothing is stored on our servers from the front-end form alone.',
            },
        ],
    },

    footer: {
        note: 'Meridian Counsel B.V. · Amsterdam',
        legal: '© 2026 Meridian. All rights reserved. This site is not legal advice.',
    },
};
