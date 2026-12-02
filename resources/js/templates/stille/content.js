const asset = (name) => `/images/templates/stille/${name}`;

export const content = {
    mark: 'Stille',
    tagline: 'Psychological practice',
    city: 'Amsterdam',
    phone: '+31 20 555 0941',
    email: 'hello@stille.care',
    address: 'Keizersgracht 518, Amsterdam',
    hours: 'Mon–Thu · 09:00–18:00',
    credentials: 'MSc Clinical Psychology · BIG-registered · NVGP affiliate',

    nav: [
        { label: 'Home', path: '/' },
        { label: 'Sessions', path: '/services' },
        { label: 'About', path: '/about' },
        { label: 'How therapy works', path: '/how-therapy-works' },
        { label: 'Book', path: '/book' },
    ],

    cta: 'Book a session',
    introCta: 'Free 15-min intro',

    home: {
        eyebrow: 'Quiet room · Keizersgracht',
        title: 'A place to arrive as you are.',
        lede: 'Stille is a calm psychological practice for adults who carry anxiety, relationship tension, burnout, or a quiet sense of not being enough. We work slowly, carefully, and without urgency.',
        primary: 'Book a session',
        secondary: 'How therapy works',
        breathLabel: 'Take 60 seconds',
        breathHint: 'A guided pause before anything else.',
        weatherTitle: 'How is your inner weather today?',
        weatherLede: 'Choose what fits. The page softens with you, then offers a matching way forward.',
        areasEyebrow: 'Areas of work',
        areasTitle: 'What we tend to together.',
        areasLede: 'No labels required at the door. These are the patterns people most often bring.',
        areas: [
            {
                id: 'anxiety',
                title: 'Anxiety & overthinking',
                body: 'Racing thoughts, body tension, the constant scan for what might go wrong. We slow the system and rebuild a steadier baseline.',
                image: asset('nature-calm.jpg'),
                alt: 'Sunlit forest canopy with soft green light',
            },
            {
                id: 'relationships',
                title: 'Relationships',
                body: 'Distance, repeating arguments, difficulty asking for what you need. Individual or couples work, paced to your capacity.',
                image: asset('couple.jpg'),
                alt: 'Two people sitting close in soft evening light',
            },
            {
                id: 'burnout',
                title: 'Burnout & exhaustion',
                body: 'When performance has cost too much. We look at recovery, boundaries, and the quieter life underneath the overload.',
                image: asset('tea.jpg'),
                alt: 'Cup of tea on a wooden table in calm morning light',
            },
            {
                id: 'esteem',
                title: 'Self-esteem',
                body: 'Harsh self-talk, people-pleasing, feeling never quite enough. Therapy that treats worth as something lived, not argued.',
                image: asset('plant.jpg'),
                alt: 'Soft green plant leaves in diffused daylight',
            },
        ],
        testimonialEyebrow: 'From the room',
        testimonialTitle: 'What clients notice.',
        testimonials: [
            {
                quote: 'Elena never rushed me into insight. The room felt safe enough that my nervous system finally stopped bracing.',
                name: 'Mara L.',
                meta: 'Individual therapy · 11 months',
            },
            {
                quote: 'We came for the arguments. We stayed for the quiet honesty we had forgotten how to practice at home.',
                name: 'Jonas & Elise',
                meta: 'Couples · 6 months',
            },
            {
                quote: 'After burnout I could barely choose a coffee. Stille helped me rebuild capacity without pretending I was fine.',
                name: 'Sven T.',
                meta: 'Burnout recovery · 8 months',
            },
        ],
        blogEyebrow: 'From the journal',
        blogTitle: 'Gentle reading, when you want it.',
        posts: [
            {
                title: 'Why “just relax” never works',
                excerpt: 'Anxiety is a body state before it is a thought. Here is what actually helps the nervous system settle.',
                image: asset('quiet.jpg'),
                alt: 'Person standing open-armed in soft dawn light',
                tag: 'Anxiety',
            },
            {
                title: 'The first session, demystified',
                excerpt: 'What happens in those fifty minutes — and what you do not have to prepare.',
                image: asset('room.jpg'),
                alt: 'Calm living room with soft sofa and warm light',
                tag: 'Getting started',
            },
            {
                title: 'Burnout is not a badge',
                excerpt: 'When high function hides depletion. Signs, language, and a kinder pace of return.',
                image: asset('walk.jpg'),
                alt: 'Quiet mountain landscape in soft daylight',
                tag: 'Burnout',
            },
        ],
        introBanner: {
            title: 'Not sure yet?',
            body: 'A free 15-minute intro call — no intake form pressure, just a calm conversation about fit.',
            cta: 'Reserve an intro call',
        },
    },

    weather: [
        {
            id: 'stormy',
            label: 'Stormy',
            sky: ['#3d4f5c', '#6b7f8a', '#8a9a8e'],
            approach: 'Stabilisation first',
            article: 'Grounding when everything feels loud',
            session: 'Individual · weekly grounding focus',
            suggestion:
                'When the inner weather is stormy, we start with safety and regulation — not analysis. Short, steady sessions help the system settle before deeper work.',
        },
        {
            id: 'foggy',
            label: 'Foggy',
            sky: ['#9aa8a6', '#b8c4be', '#d4dcd4'],
            approach: 'Clarifying & orienting',
            article: 'Finding edges in the fog',
            session: 'Individual · clarity & values mapping',
            suggestion:
                'Fog asks for gentle mapping. We name what is present without forcing clarity, and look for one next step that feels true.',
        },
        {
            id: 'heavy-rain',
            label: 'Heavy rain',
            sky: ['#5a6b78', '#7d8f96', '#a3b0a8'],
            approach: 'Grief-aware pacing',
            article: 'Sitting with what will not stop',
            session: 'Individual · grief & loss support',
            suggestion:
                'Heavy rain is not a problem to fix. Sessions make room for what hurts, with enough structure that you are not left alone in it.',
        },
        {
            id: 'cloudy',
            label: 'Cloudy',
            sky: ['#aeb8b0', '#c9d0c6', '#e2e6dc'],
            approach: 'Pattern noticing',
            article: 'The quiet cost of always coping',
            session: 'Individual · process-oriented therapy',
            suggestion:
                'Cloudy days often hide long-held patterns. We explore what keeps returning — in relationships, work, and the stories you tell yourself.',
        },
        {
            id: 'clearing',
            label: 'Clearing',
            sky: ['#c5d0c0', '#dce6d4', '#f0ebe3'],
            approach: 'Integration & consolidation',
            article: 'Keeping what you have learned',
            session: 'Individual · fortnightly integration',
            suggestion:
                'Clearing weather is a good time to integrate. We strengthen what already helps and prepare for the next stretch with more room to breathe.',
        },
        {
            id: 'sunny',
            label: 'Sunny',
            sky: ['#d9e4c8', '#ebe6d8', '#f7f2ea'],
            approach: 'Growth & deepening',
            article: 'Using calm as a doorway',
            session: 'Individual or couples · deeper work',
            suggestion:
                'Sunny does not mean finished. When capacity is higher, we can deepen into meaning, relationships, and the life you want to inhabit.',
        },
    ],

    services: {
        eyebrow: 'Sessions & pricing',
        title: 'Clear fees. Careful pacing.',
        lede: 'Therapy should not hide behind vague packages. Here is what a session costs, how formats differ, and how to choose online or in the room.',
        heroImage: asset('window-light.jpg'),
        heroAlt: 'Sunlit interior with soft curtains and calm furniture',
        formats: [
            {
                id: 'individual',
                name: 'Individual therapy',
                duration: '50 minutes',
                price: 115,
                detail: 'One-to-one sessions for anxiety, burnout, self-esteem, and life transitions. Weekly or fortnightly.',
                includes: ['Confidential room or video', 'Shared notes when useful', 'Email check-in between sessions if needed'],
            },
            {
                id: 'couples',
                name: 'Couples therapy',
                duration: '75 minutes',
                price: 165,
                detail: 'For partners who want clearer communication, repair after rupture, or a steadier way of being together.',
                includes: ['Joint sessions', 'Optional brief individual check-ins', 'Practical exercises between meetings'],
            },
            {
                id: 'intro',
                name: 'Intro call',
                duration: '15 minutes',
                price: 0,
                detail: 'A free conversation to sense fit — your questions, my way of working, and whether Stille feels right.',
                includes: ['Phone or video', 'No intake form required', 'Honest recommendation either way'],
            },
        ],
        modality: {
            title: 'Online or in the room',
            body: 'Both formats are real therapy. Choose what your nervous system prefers — or mix them across the year.',
            offline: {
                label: 'In the practice',
                points: [
                    'Keizersgracht room with soft light and quiet street sound',
                    'Tea, water, and time to arrive before we begin',
                    'Best when you want the full sensory cue of “being here”',
                ],
            },
            online: {
                label: 'Online (video)',
                points: [
                    'Secure video from your own space',
                    'Ideal for travel weeks, illness, or simply preferring home',
                    'Same depth, same confidentiality standards',
                ],
            },
        },
        note: 'Receipts provided for insurance or employer reimbursement where applicable. Cancellation with 24 hours notice — otherwise the session fee applies.',
    },

    about: {
        eyebrow: 'About Elena',
        title: 'Trained carefully. Present gently.',
        lede: 'I am Elena Hart, clinical psychologist and founder of Stille. My work sits at the meeting point of evidence-based methods and a human, unhurried presence.',
        heroImage: asset('portrait.jpg'),
        heroAlt: 'Elena Hart, clinical psychologist, in soft natural light',
        story: [
            'Before Stille, I worked in outpatient mental health and employee wellbeing programmes — rooms where people arrived exhausted from performing strength. I learned that insight without safety rarely lands, and that safety without curiosity can stall.',
            'Stille is the practice I wished more people could find: a quiet editorial space, enough structure to feel held, and no pressure to “optimise” your healing.',
        ],
        credentialsTitle: 'Credentials & affiliations',
        credentials: [
            { label: 'Education', value: 'MSc Clinical Psychology, University of Amsterdam' },
            { label: 'Registration', value: 'BIG-registered psychologist (NL)' },
            { label: 'Training', value: 'CBT, ACT, Emotion-Focused Therapy foundations' },
            { label: 'Membership', value: 'NVGP affiliate · ongoing supervision' },
        ],
        approachTitle: 'How I work',
        approachBody:
            'Sessions blend cognitive-behavioural clarity with emotion-focused depth and body awareness. We track what happens between sessions as carefully as what happens in them. You set the pace; I hold the frame.',
        roomImage: asset('soft-interior.jpg'),
        roomAlt: 'Soft, uncluttered therapy room with warm textiles',
        values: [
            { title: 'Slowness as care', body: 'Rushing insight often recreates the pressure that brought you here.' },
            { title: 'Honesty without harshness', body: 'I will name what I see — always with respect for your dignity.' },
            { title: 'Fit matters', body: 'If Stille is not the right room, I will help you find one that is.' },
        ],
    },

    how: {
        eyebrow: 'How therapy works',
        title: 'What to expect when you begin.',
        lede: 'Therapy can feel opaque from the outside. This page opens the door: the first session, the approaches I use, confidentiality, and answers to the questions people ask quietly before booking.',
        heroImage: asset('meditation.jpg'),
        heroAlt: 'Person sitting calmly near a window in soft morning light',
        timelineTitle: 'Your first session, minute by minute',
        timeline: [
            {
                time: '0–5 min',
                title: 'Arriving',
                body: 'You settle. We breathe. No performance required. I check consent and how you prefer to be supported if things feel intense.',
            },
            {
                time: '5–20 min',
                title: 'What brings you',
                body: 'You tell the story in your words. I listen for themes, strengths, and what already helps — even a little.',
            },
            {
                time: '20–35 min',
                title: 'Mapping together',
                body: 'We sketch what “better” might mean for you, and notice patterns without forcing a diagnosis onto the hour.',
            },
            {
                time: '35–45 min',
                title: 'A gentle experiment',
                body: 'Often a small practice — a question to carry, a body check-in, or a way to soften self-criticism during the week.',
            },
            {
                time: '45–50 min',
                title: 'Closing the frame',
                body: 'We land. Practical next steps, frequency, and space for anything that still feels unfinished.',
            },
        ],
        approachesTitle: 'Approaches in the room',
        approaches: [
            {
                name: 'Cognitive & behavioural clarity',
                body: 'For anxiety loops, avoidance, and the stories that keep the body on alert. Practical, collaborative, never cold.',
            },
            {
                name: 'Emotion-focused work',
                body: 'For stuck feelings, relational wounds, and the parts of you that learned to go quiet to stay safe.',
            },
            {
                name: 'Acceptance & values (ACT)',
                body: 'When fighting discomfort has become exhausting. We make room for hard feelings while moving toward what matters.',
            },
            {
                name: 'Body-aware pacing',
                body: 'Because the nervous system speaks first. Breathing, grounding, and titration when talk alone is not enough.',
            },
        ],
        confidentialityTitle: 'Confidentiality',
        confidentiality: [
            'What you share stays in the room, with the legal exceptions required in the Netherlands (risk of serious harm to self or others, and mandated reporting situations).',
            'Notes are stored securely and minimally. You may request access to your file.',
            'Online sessions use encrypted video. I never record without explicit written consent.',
            'If we meet by chance outside the practice, I will not acknowledge the therapeutic relationship unless you do first.',
        ],
        expectTitle: 'What you can expect from me',
        expect: [
            'A consistent frame: start and end on time, clear fees, no surprise techniques.',
            'Curiosity over judgment — including toward the parts of you that resist change.',
            'Collaboration: we review progress and adjust the work when something is not landing.',
            'Referral support if another specialist, psychiatrist, or couple format would serve you better.',
        ],
        faqTitle: 'Questions people ask before they book',
        faq: [
            {
                q: 'Do I need a diagnosis to start?',
                a: 'No. Many clients come with a feeling more than a label. If assessment becomes useful later, we discuss it openly.',
            },
            {
                q: 'How long does therapy take?',
                a: 'Some people work for 8–12 sessions on a focused goal. Others stay longer for deeper relational or trauma-informed work. We revisit the plan every few months.',
            },
            {
                q: 'What if I cry, go blank, or have nothing to say?',
                a: 'All of that belongs. Silence, tears, and “I don’t know” are information — not failures.',
            },
            {
                q: 'Can I do therapy online from another country?',
                a: 'Often yes for short stays, depending on licensing rules. Tell me where you will be and we check together.',
            },
            {
                q: 'Do you prescribe medication?',
                a: 'No. I am a psychologist, not a psychiatrist. If medication might help, I can coordinate with your GP or a trusted psychiatrist.',
            },
            {
                q: 'What if Stille is not the right fit?',
                a: 'Say so. A mismatched therapist costs more than a careful goodbye. I will help you find a better match when I can.',
            },
        ],
        ctaTitle: 'Ready when you are.',
        ctaBody: 'Start with a free intro call, or book a first session directly if you already know you want to begin.',
    },

    book: {
        eyebrow: 'Book',
        title: 'Choose a day. Tell me a little.',
        lede: 'Pick a date, a time, online or in the room, and a short note about what brings you. I confirm within one business day.',
        heroImage: asset('journal.jpg'),
        heroAlt: 'Open notebook and pen on a soft linen surface',
        sessionTypes: [
            { id: 'intro', label: 'Free 15-min intro', duration: '15 min', price: 0 },
            { id: 'individual', label: 'Individual session', duration: '50 min', price: 115 },
            { id: 'couples', label: 'Couples session', duration: '75 min', price: 165 },
        ],
        slots: ['09:00', '10:10', '11:20', '13:00', '14:10', '15:20', '16:30'],
        success: {
            title: 'Request received.',
            body: 'Thank you. I will email a confirmation within one business day. If something feels urgent, please contact your GP or local crisis services.',
        },
        aside: {
            title: 'Before we meet',
            points: [
                'You do not need a perfect story prepared.',
                'Cancellation with 24 hours notice keeps the fee waived.',
                'Prefer to talk first? Choose the free intro call.',
            ],
        },
    },

    footer: {
        note: 'A quiet practice on Keizersgracht.',
        legal: '© Stille Practice · Amsterdam',
        privacy: 'Confidentiality first.',
    },
};

export function formatEuro(value) {
    if (value === 0) return 'Free';
    return `€${value}`;
}
