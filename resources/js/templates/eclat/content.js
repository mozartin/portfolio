const asset = (name) => `/images/templates/eclat/${name}`;

export const formatEur = (value) =>
    new Intl.NumberFormat('en-NL', {
        style: 'currency',
        currency: 'EUR',
        maximumFractionDigits: 0,
    }).format(value);

export const content = {
    mark: 'Éclat',
    tagline: 'Aesthetic Clinic',
    city: 'Amsterdam',
    phone: '+31 20 555 0742',
    email: 'hello@eclat.clinic',
    address: 'Keizersgracht 468, 1016 EG Amsterdam',
    addressShort: 'Keizersgracht 468 · Amsterdam',
    instagram: '@eclat.clinic',
    hoursLabel: 'Tue–Sat · 10:00–19:00',
    hours: {
        mon: null,
        tue: { open: 10, close: 19 },
        wed: { open: 10, close: 19 },
        thu: { open: 10, close: 19 },
        fri: { open: 10, close: 19 },
        sat: { open: 10, close: 17 },
        sun: null,
    },

    nav: [
        { label: 'Home', path: '/' },
        { label: 'Treatments', path: '/treatments' },
        { label: 'About', path: '/about' },
        { label: 'Skin Ritual', path: '/skin-ritual' },
        { label: 'Book', path: '/book' },
    ],

    cta: 'Book a consultation',

    home: {
        eyebrow: 'Quiet luxury skincare · Amsterdam',
        title: 'Skin that reads as light.',
        lede: 'Éclat is a private aesthetic studio for considered faces — clinical precision wrapped in champagne calm, never rushed appointments, never theatrical selling.',
        primary: 'Find your ritual',
        secondary: 'View treatments',
        heroImage: asset('hero.jpg'),
        heroAlt: 'Close portrait of luminous skin with soft champagne light',
        textureImage: asset('skin-texture.jpg'),
        textureAlt: 'Close detail of healthy skin texture under soft light',
        promise: {
            eyebrow: 'The Éclat difference',
            title: 'Rituals, not routines you abandon.',
            body: 'Every plan begins with a skin reading: barrier health, pigment history, and how your face behaves under real city light — then we prescribe only what your skin will actually keep.',
            image: asset('clinic.jpg'),
            alt: 'Calm spa treatment room with soft towels and warm light',
            points: [
                {
                    title: 'Barrier-first protocols',
                    body: 'We strengthen before we resurface — so results hold without rebound sensitivity.',
                },
                {
                    title: 'Portrait-led results',
                    body: 'Photography under consistent light so progress is visible, not imagined.',
                },
                {
                    title: 'Home care that fits life',
                    body: 'Three steps maximum. Active where it counts. Texture you will want to use.',
                },
            ],
        },
        featured: [
            {
                id: 'glow',
                title: 'Signature Glow Facial',
                detail: 'Enzyme polish, lymphatic press, and a custom mask for immediate clarity.',
                priceFrom: 145,
                duration: '75 min',
                downtime: 'None',
                image: asset('facial.jpg'),
                alt: 'Hands applying a cream facial treatment',
            },
            {
                id: 'hydra',
                title: 'HydraInfusion',
                detail: 'Deep cleanse and serum infusion for dehydrated, city-worn complexions.',
                priceFrom: 165,
                duration: '60 min',
                downtime: 'None',
                image: asset('peel.jpg'),
                alt: 'Spa facial with soft towels and calm lighting',
            },
            {
                id: 'micro',
                title: 'Microneedling Refine',
                detail: 'Collagen induction for texture, fine lines, and stubborn marks.',
                priceFrom: 225,
                duration: '60 min',
                downtime: '24–48 hrs',
                image: asset('micro.jpg'),
                alt: 'Professional facial treatment in progress',
            },
        ],
        results: {
            eyebrow: 'Results gallery',
            title: 'Before the glow. After the ritual.',
            lede: 'Slide to compare — same face, same chair light. The left side shows a quieter capture; the right shows the glow we aim for after a sequenced ritual.',
            pairs: [
                {
                    id: 'pair-1',
                    before: asset('ba-before.jpg'),
                    after: asset('ba-after.jpg'),
                    beforeAlt: 'Portrait illustrating pre-ritual skin under quieter light',
                    afterAlt: 'Same portrait illustrating post-ritual luminous finish',
                    caption: 'Signature Glow + Barrier Repair · illustrative light shift',
                    beforeLabel: 'Before',
                    afterLabel: 'After',
                },
                {
                    id: 'pair-2',
                    before: asset('ba2-before.jpg'),
                    after: asset('ba2-after.jpg'),
                    beforeAlt: 'Portrait illustrating pre-ritual tone under quieter light',
                    afterAlt: 'Same portrait illustrating post-ritual clarity',
                    caption: 'Peel series + home brightening · illustrative light shift',
                    beforeLabel: 'Before',
                    afterLabel: 'After',
                },
            ],
        },
        products: {
            eyebrow: 'Clinic shelf',
            title: 'Home care, edited for Éclat skin.',
            lede: 'A short shelf of formulas we trust on post-treatment skin — available after your consultation.',
            items: [
                {
                    id: 'veil',
                    name: 'Morning Veil SPF 50',
                    detail: 'Sheer mineral protection with a champagne finish.',
                    price: 48,
                    image: asset('product-1.jpg'),
                    alt: 'Skincare bottles on a soft neutral surface',
                },
                {
                    id: 'serum',
                    name: 'Quiet Radiance Serum',
                    detail: 'Niacinamide and peptides for even tone without sting.',
                    price: 72,
                    image: asset('product-3.jpg'),
                    alt: 'Serum bottle and soft skincare textures',
                },
                {
                    id: 'balm',
                    name: 'Barrier Balm',
                    detail: 'Ceramide-rich recovery for evenings and post-peel nights.',
                    price: 54,
                    image: asset('cream.jpg'),
                    alt: 'Cream jar and soft skincare textures',
                },
                {
                    id: 'oil',
                    name: 'Evening Oil Ritual',
                    detail: 'Squalane and rosehip for dry, mature, or travel-tired skin.',
                    price: 62,
                    image: asset('product-4.jpg'),
                    alt: 'Dropper bottle of facial oil',
                },
            ],
        },
        reviews: [
            {
                quote: 'I expected another glossy spa. Éclat felt like a private atelier — she photographed my skin, explained barrier repair in plain language, and the glow held for weeks.',
                name: 'Camille R.',
                meta: 'Signature Glow · monthly',
            },
            {
                quote: 'The Skin Ritual quiz matched what Élise later confirmed in person. The card she sent home still sits on my bathroom shelf.',
                name: 'Nora H.',
                meta: 'HydraInfusion + home care',
            },
            {
                quote: 'Microneedling without the drama. Clear downtime guidance, soft aftercare, and texture that finally looks even in daylight.',
                name: 'Isabelle M.',
                meta: 'Microneedling Refine · series of 3',
            },
        ],
        ritualCta: {
            eyebrow: 'Start here',
            title: 'Four quiet questions. One ritual card.',
            body: 'Tell us your skin type, concern, sensitivity, and goal — we compose a treatment, home care trio, frequency, and from-price you can book today.',
            image: asset('ritual.jpg'),
            alt: 'Facial mask ritual being brushed onto skin',
            cta: 'Open Skin Ritual',
        },
    },

    treatments: {
        eyebrow: 'The menu',
        title: 'Treatments composed with restraint.',
        lede: 'Each listing names what it does, who it suits, expected downtime, and a clear from-price. Expand any treatment for the full protocol.',
        heroImage: asset('treatments-hero.jpg'),
        heroAlt: 'Facial treatment being applied in a calm clinical setting',
        items: [
            {
                id: 'glow',
                name: 'Signature Glow Facial',
                category: 'Facial',
                detail: 'A luminous reset: enzyme polish, lymphatic drainage, LED finish, and a custom mask.',
                does: 'Lifts dullness, softens congestion, and restores a satin finish without stripping the barrier.',
                forWhom: 'All skin types seeking clarity before an event or as a monthly ritual. Ideal for combination and dehydrated city skin.',
                downtime: 'None — mild flush for 1–2 hours possible.',
                priceFrom: 145,
                duration: '75 min',
                image: asset('facial.jpg'),
                alt: 'Cream facial application with soft hands',
                faqs: [
                    {
                        q: 'Will my makeup sit well after?',
                        a: 'Yes within a few hours. We finish with a light veil of SPF if you are heading straight out.',
                    },
                    {
                        q: 'How often should I book?',
                        a: 'Most clients return every 4–6 weeks. Your ritual card may suggest a shorter cadence during winter.',
                    },
                ],
            },
            {
                id: 'hydra',
                name: 'HydraInfusion',
                category: 'Facial',
                detail: 'Vortex cleanse and serum infusion for thirsty, stressed complexions.',
                does: 'Clears pores gently while flooding the epidermis with hyaluronic layers and antioxidants.',
                forWhom: 'Dehydrated, dull, or travel-weary skin. Safe for most sensitive clients with low-acid settings.',
                downtime: 'None.',
                priceFrom: 165,
                duration: '60 min',
                image: asset('peel.jpg'),
                alt: 'Relaxing facial treatment on spa bed',
                faqs: [
                    {
                        q: 'Is this the same as a peel?',
                        a: 'No. HydraInfusion is non-ablative. We can layer a mild enzyme if your skin can take it — never by surprise.',
                    },
                ],
            },
            {
                id: 'peel',
                name: 'Luminous Peel',
                category: 'Resurface',
                detail: 'Custom acid blend for pigment, texture, and stubborn dullness.',
                does: 'Accelerates cell turnover, softens fine unevenness, and brightens post-inflammatory marks.',
                forWhom: 'Pigment-prone, sun-tired, or textured skin that has completed a barrier check.',
                downtime: '2–5 days of light flaking. Plan social events accordingly.',
                priceFrom: 175,
                duration: '45 min',
                image: asset('facial.jpg'),
                alt: 'Soft facial treatment with cream textures',
                faqs: [
                    {
                        q: 'Which acids do you use?',
                        a: 'Mandelic, lactic, and carefully dosed TCA blends — chosen after your consultation, never a fixed mystery peel.',
                    },
                ],
            },
            {
                id: 'micro',
                name: 'Microneedling Refine',
                category: 'Resurface',
                detail: 'Medical-grade collagen induction with sterile cartridge and serum staging.',
                does: 'Improves texture, soft scars, and fine lines by stimulating orderly collagen remodelling.',
                forWhom: 'Clients ready for progressive change over a 3–4 session series. Not for active acne flares.',
                downtime: '24–48 hours of redness; makeup usually by day two.',
                priceFrom: 225,
                duration: '60 min',
                image: asset('micro.jpg'),
                alt: 'Close facial treatment in clinical lighting',
                faqs: [
                    {
                        q: 'Does it hurt?',
                        a: 'We apply topical anaesthetic. Most describe a warm scratch, not sharp pain. Depth is always discussed first.',
                    },
                ],
            },
            {
                id: 'led',
                name: 'LED Photon Ritual',
                category: 'Calm',
                detail: 'Red and near-infrared light for recovery, calm, and post-procedure support.',
                does: 'Supports collagen signalling, soothes inflammation, and pairs beautifully after peels or needling.',
                forWhom: 'Sensitive, reactive, or recovery-phase skin. Excellent as a standalone lunchtime calm.',
                downtime: 'None.',
                priceFrom: 95,
                duration: '30 min',
                image: asset('led.jpg'),
                alt: 'Soft spa setting suited to LED recovery',
                faqs: [
                    {
                        q: 'Can I add LED to another treatment?',
                        a: 'Yes — many protocols finish with 10–15 minutes of light. Ask when you book.',
                    },
                ],
            },
            {
                id: 'barrier',
                name: 'Barrier Repair Protocol',
                category: 'Calm',
                detail: 'A restorative session for compromised, over-exfoliated, or reactive faces.',
                does: 'Rebuilds comfort with ceramide masks, cool compresses, and a simplified home script.',
                forWhom: 'Anyone who has overdone actives, returned from harsh climates, or feels tight and hot.',
                downtime: 'None — skin usually feels quieter the same evening.',
                priceFrom: 135,
                duration: '60 min',
                image: asset('massage.jpg'),
                alt: 'Relaxing massage-style facial ritual',
                faqs: [
                    {
                        q: 'Will you still sell me acids?',
                        a: 'Not until your barrier holds. We pause stimulants and reintroduce only when touch tests say yes.',
                    },
                ],
            },
            {
                id: 'consult',
                name: 'Skin Consultation',
                category: 'Consult',
                detail: '45 minutes of analysis, photography, and a written ritual card.',
                does: 'Maps your concerns to a sequenced plan — in-clinic and at home — with honest pricing.',
                forWhom: 'New clients, anyone changing seasons, or those ready for a series.',
                downtime: 'None.',
                priceFrom: 65,
                duration: '45 min',
                image: asset('consult.jpg'),
                alt: 'Consultation desk in a calm clinic',
                faqs: [
                    {
                        q: 'Is the consult fee credited?',
                        a: 'Yes — fully credited when you book a treatment within 30 days.',
                    },
                ],
            },
        ],
    },

    about: {
        eyebrow: 'The specialist',
        title: 'Élise Moreau',
        lede: 'French-trained aesthetician and skin therapist with twelve years across Paris ateliers and Amsterdam private practice.',
        heroImage: asset('about-hero.jpg'),
        heroAlt: 'Soft spa treatment moment with warm towels',
        portrait: asset('specialist.jpg'),
        portraitAlt: 'Portrait of Élise Moreau, Éclat specialist',
        bio: [
            'Élise built Éclat for clients who want clinical honesty without clinical chill. After training at Cidesco Paris and advanced peel & needling modules in Lyon, she opened a canal-side studio where appointments last as long as the skin needs — never as long as a calendar slot allows.',
            'Her eye is portrait-led: she photographs every new client under north light, tracks pigment and texture across seasons, and writes ritual cards you can follow at 7 a.m. on a workday.',
        ],
        credentials: [
            { title: 'CIDESCO Diploma', detail: 'Paris · Aesthetic therapy' },
            { title: 'Advanced Chemical Peels', detail: 'Lyon Skin Institute' },
            { title: 'Medical Microneedling', detail: 'Certified cartridge protocols' },
            { title: 'LED Photobiomodulation', detail: 'Clinical device training' },
        ],
        studio: {
            eyebrow: 'The atelier',
            title: 'Champagne light. Quiet chairs.',
            body: 'One treatment room, one consultation corner, a shelf of formulas that earn their place. No retail wall of temptation — only what we would put on our own faces after needling.',
            image: asset('atelier.jpg'),
            alt: 'Relaxing treatment ritual with soft linens',
        },
        certificatesImage: asset('certificates.jpg'),
        certificatesAlt: 'Warm stone ritual and soft spa florals',
        values: [
            {
                title: 'Observe first',
                body: 'We do not sell a peel on a compromised barrier. Touch, light, and history come before any acid.',
            },
            {
                title: 'Fewer, better steps',
                body: 'Home care is three products maximum until your skin is stable. Complexity is not care.',
            },
            {
                title: 'Results you can photograph',
                body: 'If we cannot show change under the same light, we adjust the plan — not the story.',
            },
        ],
    },

    ritual: {
        eyebrow: 'Skin Ritual',
        title: 'Compose your ritual card.',
        lede: 'Answer four quiet questions. We match a clinic treatment, a three-step home care set, a visit frequency, and a from-price — then animate your card into view.',
        heroImage: asset('quiz-hero.jpg'),
        heroAlt: 'Skincare bottles arranged for a quiet ritual',
        steps: [
            {
                id: 'type',
                question: 'How does your skin usually behave?',
                hint: 'Think of a normal week, not a holiday.',
                options: [
                    { id: 'dry', label: 'Dry', detail: 'Tight by afternoon, flakes in winter' },
                    { id: 'oily', label: 'Oily', detail: 'Shine by midday, pores more visible' },
                    { id: 'combination', label: 'Combination', detail: 'T-zone oil, cheeks quieter' },
                    { id: 'sensitive', label: 'Sensitive', detail: 'Flushes easily, reacts to new products' },
                    { id: 'mature', label: 'Mature', detail: 'Less bounce, finer lines, duller mornings' },
                ],
            },
            {
                id: 'concern',
                question: 'What is your main concern right now?',
                hint: 'Choose the one you notice in daylight selfies.',
                options: [
                    { id: 'dullness', label: 'Dullness', detail: 'Flat tone, wants light back' },
                    { id: 'acne', label: 'Breakouts', detail: 'Congestion, marks, or active spots' },
                    { id: 'aging', label: 'Fine lines', detail: 'Creases, softness loss' },
                    { id: 'pigment', label: 'Pigment', detail: 'Patches, sun marks, uneven tone' },
                    { id: 'dehydration', label: 'Dehydration', detail: 'Looks oily yet feels tight' },
                ],
            },
            {
                id: 'sensitivity',
                question: 'How sensitive is your barrier?',
                hint: 'Be honest — it changes the acids we allow.',
                options: [
                    { id: 'low', label: 'Steady', detail: 'Rarely reacts; tolerates actives' },
                    { id: 'medium', label: 'Careful', detail: 'Occasional sting or flush' },
                    { id: 'high', label: 'Fragile', detail: 'Often reactive; prefers calm formulas' },
                ],
            },
            {
                id: 'goal',
                question: 'What should your skin feel like in eight weeks?',
                hint: 'We design frequency around this.',
                options: [
                    { id: 'glow', label: 'Lit-from-within glow', detail: 'Soft reflectance, fresh tone' },
                    { id: 'calm', label: 'Quiet and comfortable', detail: 'Less heat, fewer reactions' },
                    { id: 'firm', label: 'Firmer bounce', detail: 'Plumper look, softer lines' },
                    { id: 'clear', label: 'Clearer texture', detail: 'Fewer breakouts, smoother grain' },
                    { id: 'even', label: 'Even tone', detail: 'Softer patches, brighter balance' },
                ],
            },
        ],
    },

    book: {
        eyebrow: 'Consultation',
        title: 'Reserve a quiet hour.',
        lede: 'Tell us a little about your skin. We confirm by email within one working day — no deposit until you approve the plan.',
        heroImage: asset('book-hero.jpg'),
        heroAlt: 'Portrait with soft beauty lighting',
        successTitle: 'Request received.',
        successBody: 'Thank you. Élise or the studio desk will confirm your slot and send prep notes by email.',
        services: [
            { id: 'consult', label: 'Skin Consultation', price: 65 },
            { id: 'glow', label: 'Signature Glow Facial', price: 145 },
            { id: 'hydra', label: 'HydraInfusion', price: 165 },
            { id: 'peel', label: 'Luminous Peel', price: 175 },
            { id: 'micro', label: 'Microneedling Refine', price: 225 },
            { id: 'led', label: 'LED Photon Ritual', price: 95 },
            { id: 'barrier', label: 'Barrier Repair Protocol', price: 135 },
        ],
        slots: [
            'Tue · 10:30',
            'Tue · 14:00',
            'Wed · 11:00',
            'Thu · 16:30',
            'Fri · 10:00',
            'Fri · 15:00',
            'Sat · 11:30',
            'Sat · 14:30',
        ],
    },

    footer: {
        note: 'Éclat Aesthetic Clinic · Amsterdam',
        legal: '© 2026 Éclat. Treatments by consultation. Results vary.',
    },
};

/** Map quiz answers to a personalized ritual card */
export function composeRitual(answers) {
    const { type, concern, sensitivity, goal } = answers;

    let treatmentId = 'glow';
    let home = [
        { step: 'AM', name: 'Morning Veil SPF 50', note: 'Sheer mineral, every day' },
        { step: 'AM/PM', name: 'Quiet Radiance Serum', note: 'Niacinamide for even tone' },
        { step: 'PM', name: 'Barrier Balm', note: 'Seal moisture overnight' },
    ];
    let frequency = 'Every 4–5 weeks';
    let rationale = 'A luminous facial cadence with barrier-safe home care.';

    if (sensitivity === 'high' || type === 'sensitive' || goal === 'calm') {
        treatmentId = 'barrier';
        frequency = 'Every 3–4 weeks until calm, then monthly';
        home = [
            { step: 'AM', name: 'Morning Veil SPF 50', note: 'Non-negotiable shield' },
            { step: 'AM/PM', name: 'Ceramide Mist', note: 'Buffer before anything active' },
            { step: 'PM', name: 'Barrier Balm', note: 'Repair-first evenings' },
        ];
        rationale = 'Your barrier asks for quiet first — we restore comfort before any resurfacing.';
    } else if (concern === 'pigment' || goal === 'even') {
        treatmentId = sensitivity === 'low' ? 'peel' : 'hydra';
        frequency = 'Series of 3 · spaced 3–4 weeks';
        home = [
            { step: 'AM', name: 'Morning Veil SPF 50', note: 'Protect new evenness' },
            { step: 'PM', name: 'Quiet Radiance Serum', note: 'Steady brightening' },
            { step: 'PM', name: 'Barrier Balm', note: 'Support turnover nights' },
        ];
        rationale = 'Pigment softens with sequenced peels or infusions plus disciplined SPF.';
    } else if (concern === 'aging' || goal === 'firm' || type === 'mature') {
        treatmentId = sensitivity === 'high' ? 'glow' : 'micro';
        frequency = 'Series of 3–4 · every 4 weeks';
        home = [
            { step: 'AM', name: 'Morning Veil SPF 50', note: 'Preserve collagen work' },
            { step: 'AM/PM', name: 'Quiet Radiance Serum', note: 'Peptides morning and night' },
            { step: 'PM', name: 'Evening Oil Ritual', note: 'Nourish mature texture' },
        ];
        rationale = 'Collagen induction (or glow support) with nourishing evening lipids.';
    } else if (concern === 'acne' || goal === 'clear') {
        treatmentId = sensitivity === 'high' ? 'led' : 'hydra';
        frequency = 'Every 2–3 weeks for 8 weeks, then monthly';
        home = [
            { step: 'AM', name: 'Morning Veil SPF 50', note: 'Guard healing marks' },
            { step: 'AM/PM', name: 'Quiet Radiance Serum', note: 'Balance without stripping' },
            { step: 'PM', name: 'Barrier Balm', note: 'Spot-soothe, not smother' },
        ];
        rationale = 'Clear congestion gently, calm inflammation, and keep the barrier intact.';
    } else if (concern === 'dehydration' || type === 'dry') {
        treatmentId = 'hydra';
        frequency = 'Every 3–4 weeks';
        home = [
            { step: 'AM', name: 'Morning Veil SPF 50', note: 'Lock water in' },
            { step: 'AM/PM', name: 'Quiet Radiance Serum', note: 'Hyaluronic layers' },
            { step: 'PM', name: 'Evening Oil Ritual', note: 'Occlude on dry nights' },
        ];
        rationale = 'Infusions in clinic, lipids at home — thirst first, glow follows.';
    } else if (concern === 'dullness' || goal === 'glow') {
        treatmentId = type === 'oily' ? 'glow' : 'glow';
        frequency = 'Every 4–6 weeks';
        rationale = 'Enzyme polish and lymphatic work for immediate, photographable light.';
    }

    if (type === 'oily' && concern === 'dullness' && sensitivity !== 'high') {
        treatmentId = 'glow';
        home[1] = { step: 'AM/PM', name: 'Quiet Radiance Serum', note: 'Oil-balancing niacinamide' };
    }

    const treatment = content.treatments.items.find((item) => item.id === treatmentId);

    return {
        treatment,
        home,
        frequency,
        rationale,
        priceFrom: treatment?.priceFrom ?? 145,
        labels: {
            type: content.ritual.steps[0].options.find((o) => o.id === type)?.label,
            concern: content.ritual.steps[1].options.find((o) => o.id === concern)?.label,
            sensitivity: content.ritual.steps[2].options.find((o) => o.id === sensitivity)?.label,
            goal: content.ritual.steps[3].options.find((o) => o.id === goal)?.label,
        },
    };
}
