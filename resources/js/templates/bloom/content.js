const asset = (name) => `/images/templates/bloom/${name}`;

export const content = {
    mark: 'Bloom',
    tagline: 'Nail Atelier',
    city: 'Amsterdam',
    phone: '+31 20 555 0188',
    email: 'hello@bloomnails.nl',
    address: 'Prinsengracht 212, Amsterdam',
    hours: 'Tue–Sat · 10:00–19:00',
    instagram: '@bloom.nails',

    nav: [
        { label: 'Home', path: '/' },
        { label: 'Services', path: '/services' },
        { label: 'Atelier', path: '/about' },
        { label: 'Nail Art Builder', path: '/builder' },
        { label: 'Book', path: '/book' },
    ],

    cta: 'Book a set',

    home: {
        eyebrow: 'Soft gloss · Prinsengracht',
        title: 'Nails that feel like jelly light.',
        lede: 'Bloom is a quiet nail atelier for women who want colour, shape and finish considered as one composition — not an afterthought.',
        primary: 'Build your set',
        secondary: 'View the menu',
        heroImage: asset('hero-bloom.jpg'),
        heroAlt: 'Long almond blush jelly manicure on cream silk with soft florals',
        handHint: 'Hover each tip to try a polish',
        highlights: [
            { label: 'Signature', value: 'Jelly gloss finishes' },
            { label: 'Builder', value: 'Design live on tip swatches' },
            { label: 'Booking', value: 'Same-week slots' },
        ],
        featured: {
            eyebrow: 'This month',
            title: 'Raspberry jelly with a cat-eye shimmer.',
            body: 'Our most-requested set: almond shape, medium length, blush base with a raspberry chrome tip. Build it yourself in three minutes.',
            image: asset('art.jpg'),
            alt: 'Glossy raspberry manicure on a white salon table',
            cta: 'Open in Builder',
            preset: 'raspberry-jelly',
        },
        moments: [
            {
                image: asset('nails-pink.jpg'),
                alt: 'Nail technician refining a cream coffin set under salon light',
                caption: 'Shape first. Colour second.',
            },
            {
                image: asset('art.jpg'),
                alt: 'Glossy raspberry manicure on a white salon table',
                caption: 'High gloss, soft edges.',
            },
            {
                image: asset('studio.jpg'),
                alt: 'Hands resting after a fresh red polish manicure',
                caption: 'Quiet chairs. Careful hands.',
            },
        ],
        reviewsPreview: [
            {
                quote: 'I walked in with a Pinterest screenshot and left with something better — softer, glossier, somehow more me.',
                name: 'Lotte V.',
                meta: 'Gel extensions · almond',
            },
            {
                quote: 'The Builder is addictive. I booked the exact set I made on my phone while sitting on the tram.',
                name: 'Amira K.',
                meta: 'Custom chrome · coffin',
            },
        ],
    },

    services: {
        eyebrow: 'The menu',
        title: 'Services priced with honesty.',
        lede: 'Every appointment includes cuticle care, shaping, and a finish dialled in under daylight lamps — never fluorescent guesswork.',
        heroImage: asset('nails-pink.jpg'),
        heroAlt: 'Technician working on a cream coffin manicure',
        categories: [
            {
                id: 'manicure',
                name: 'Manicure',
                items: [
                    {
                        name: 'Classic manicure',
                        detail: 'Soak, shape, cuticle care, buff and nourishing oil.',
                        duration: '45 min',
                        price: 42,
                    },
                    {
                        name: 'Gel polish manicure',
                        detail: 'Classic prep plus long-wear gel colour and glossy top coat.',
                        duration: '60 min',
                        price: 58,
                    },
                    {
                        name: 'Jelly gloss manicure',
                        detail: 'Translucent gel build for that soft candy shine Bloom is known for.',
                        duration: '75 min',
                        price: 72,
                    },
                ],
            },
            {
                id: 'extensions',
                name: 'Extensions & structure',
                items: [
                    {
                        name: 'Gel extensions — short',
                        detail: 'Natural length with soft architecture. Perfect everyday shape.',
                        duration: '105 min',
                        price: 95,
                    },
                    {
                        name: 'Gel extensions — medium',
                        detail: 'Almond, coffin or square. Structure gel for strength without bulk.',
                        duration: '120 min',
                        price: 115,
                    },
                    {
                        name: 'Gel extensions — long',
                        detail: 'Statement length with balance checks and reinforced apex.',
                        duration: '135 min',
                        price: 135,
                    },
                    {
                        name: 'Infill / refill',
                        detail: 'For returning clients within 3 weeks. Shape refresh included.',
                        duration: '90 min',
                        price: 78,
                    },
                ],
            },
            {
                id: 'art',
                name: 'Art & finish',
                items: [
                    {
                        name: 'French tip (classic or colourful)',
                        detail: 'Hand-painted smile lines. Soft blush, cream or raspberry.',
                        duration: '+20 min',
                        price: 18,
                    },
                    {
                        name: 'Chrome / cat-eye finish',
                        detail: 'Mirror chrome or magnetic cat-eye shimmer over any base.',
                        duration: '+15 min',
                        price: 22,
                    },
                    {
                        name: 'Full art set',
                        detail: 'Marble, stars, hearts or mixed motifs across all ten nails.',
                        duration: '+35 min',
                        price: 38,
                    },
                    {
                        name: 'Single accent nail',
                        detail: 'One statement nail when you want restraint with a wink.',
                        duration: '+10 min',
                        price: 8,
                    },
                ],
            },
            {
                id: 'care',
                name: 'Care & extras',
                items: [
                    {
                        name: 'Removal (Bloom sets)',
                        detail: 'Gentle soak-off with oil treatment. Free if rebooking same day.',
                        duration: '30 min',
                        price: 25,
                    },
                    {
                        name: 'Removal (elsewhere)',
                        detail: 'Careful soak and repair before a fresh set.',
                        duration: '40 min',
                        price: 32,
                    },
                    {
                        name: 'Hand ritual add-on',
                        detail: 'Warm compress, massage and cuticle serum.',
                        duration: '+15 min',
                        price: 16,
                    },
                ],
            },
        ],
        gift: {
            title: 'Gift cards',
            body: 'A Bloom gift card arrives as a soft blush card with a handwritten note — or digitally the same day.',
            amounts: [75, 100, 150],
            image: asset('gift.jpg'),
            alt: 'Gift-ready manicure moment with glossy red polish',
            cta: 'Buy a gift card',
        },
        faq: [
            {
                q: 'How long do gel sets last?',
                a: 'Most gel polish lasts 2–3 weeks; extensions 3–4 weeks with a refill. We schedule your next visit before you leave.',
            },
            {
                q: 'Can I bring a reference photo?',
                a: 'Please do — or better, build it in the Nail Art Builder and book that exact set. We match shape, colour and finish.',
            },
            {
                q: 'Do you take walk-ins?',
                a: 'Rarely. Bloom runs on appointments so every set gets full attention. Same-week openings appear on the booking page.',
            },
            {
                q: 'What about nail health?',
                a: 'We never over-file the natural plate, and we pause extensions if nails need a recovery manicure first.',
            },
        ],
    },

    about: {
        eyebrow: 'The atelier',
        title: 'Three masters. One soft standard.',
        lede: 'Bloom began as a single chair on the canal. We still keep the lights warm, the music low, and the polish organised like a painter’s studio.',
        heroImage: asset('about-hero.jpg'),
        heroAlt: 'Soft blush manicure detail in the Bloom atelier',
        story: {
            title: 'Why “jelly” matters.',
            body: [
                'Most salons chase opacity. We chase light — translucent gels that sit like stained glass on the nail, catching window glow from Prinsengracht.',
                'Every master trains on shape architecture first. Colour comes after the silhouette feels inevitable.',
            ],
            image: asset('polish.jpg'),
            alt: 'Assorted nail polish bottles in soft studio light',
        },
        masters: [
            {
                name: 'Sofia Lange',
                role: 'Founder · Shape architect',
                bio: 'Sofia opened Bloom in 2019 after years in fashion weeks. She is known for almond silhouettes that look longer without adding length.',
                image: asset('master-1.jpg'),
                specialty: 'Almond & soft square',
            },
            {
                name: 'Noor Elise',
                role: 'Art lead · Chrome & marble',
                bio: 'Noor paints marble freehand and invented our raspberry cat-eye blend. If your Builder set has stars or hearts, she probably finishes it.',
                image: asset('master-2.jpg'),
                specialty: 'Art & magnetic finishes',
            },
            {
                name: 'Mila Chen',
                role: 'Gel specialist · Longevity',
                bio: 'Mila obsesses over apex strength and refill timing. Clients who travel for work book her for sets that survive carry-on chaos.',
                image: asset('master-3.jpg'),
                specialty: 'Extensions & infills',
            },
        ],
        values: [
            {
                title: 'Daylight matching',
                body: 'Every colour is checked by the window before you leave. Phone flash lies; canal light does not.',
            },
            {
                title: 'Quiet chairs',
                body: 'No sales pitch mid-cuticle. Headphones welcome. Tea is always warm.',
            },
            {
                title: 'Honest timing',
                body: 'If a full art set needs forty minutes, we book forty minutes — never rush a smile line.',
            },
        ],
        reviews: [
            {
                quote: 'Sofia rebuilt my nail shape after years of biting. I actually look at my hands now.',
                name: 'Eva M.',
                meta: 'Client since 2021',
            },
            {
                quote: 'Noor’s marble looks accidental in the best way — like expensive resin, not stickers.',
                name: 'Priya S.',
                meta: 'Monthly art set',
            },
            {
                quote: 'Mila’s refill schedule is sacred. My extensions never lift, even in summer.',
                name: 'Hannah B.',
                meta: 'Gel extensions',
            },
            {
                quote: 'The space smells like citrus oil, not acetone. Small thing. Huge difference.',
                name: 'Clara D.',
                meta: 'Jelly gloss regular',
            },
        ],
    },

    builder: {
        eyebrow: 'Nail Art Builder',
        title: 'Compose your set on salon tips.',
        lede: 'Choose shape, length, colour, finish and art on a real tip fan — the same way our masters sample colour. Then book the exact design; we receive every choice as a summary card.',
        galleryTitle: 'Ready-made sets',
        galleryLede: 'Tap any set to open it in the Builder and tweak from there.',
        presets: [
            {
                id: 'raspberry-jelly',
                name: 'Raspberry jelly',
                blurb: 'Almond · medium · glossy raspberry with soft blush french',
                image: asset('art.jpg'),
                alt: 'Glossy raspberry manicure ready for a custom set',
                config: {
                    shape: 'almond',
                    length: 'medium',
                    color: 'raspberry',
                    finish: 'glossy',
                    art: 'french',
                },
            },
            {
                id: 'cream-chrome',
                name: 'Cream chrome',
                blurb: 'Coffin · long · cream base with mirror chrome',
                image: asset('set-2.jpg'),
                alt: 'Soft cream nails with luminous finish',
                config: {
                    shape: 'coffin',
                    length: 'long',
                    color: 'cream',
                    finish: 'chrome',
                    art: 'none',
                },
            },
            {
                id: 'blush-stars',
                name: 'Blush constellation',
                blurb: 'Round · short · blush with scattered stars',
                image: asset('set-4.jpg'),
                alt: 'Soft blush manicure detail',
                config: {
                    shape: 'round',
                    length: 'short',
                    color: 'blush',
                    finish: 'glossy',
                    art: 'stars',
                },
            },
            {
                id: 'plum-marble',
                name: 'Plum marble',
                blurb: 'Square · medium · deep plum with marble veins',
                image: asset('set-3.jpg'),
                alt: 'Deep polished manicure on salon towel',
                config: {
                    shape: 'square',
                    length: 'medium',
                    color: 'plum',
                    finish: 'matte',
                    art: 'marble',
                },
            },
            {
                id: 'cateye-hearts',
                name: 'Cat-eye hearts',
                blurb: 'Almond · medium · raspberry cat-eye with heart accents',
                image: asset('art.jpg'),
                alt: 'Glossy red manicure ready for art accents',
                config: {
                    shape: 'almond',
                    length: 'medium',
                    color: 'raspberry',
                    finish: 'cateye',
                    art: 'hearts',
                },
            },
            {
                id: 'ballet-french',
                name: 'Ballet french',
                blurb: 'Coffin · medium · soft blush with classic french tips',
                image: asset('french.jpg'),
                alt: 'Clean manicure moment at the salon table',
                config: {
                    shape: 'coffin',
                    length: 'medium',
                    color: 'blush',
                    finish: 'glossy',
                    art: 'french',
                },
            },
        ],
    },

    book: {
        eyebrow: 'Book',
        title: 'Reserve your chair.',
        lede: 'Pick a service, a master and a time. If you arrived from the Builder, your design summary stays pinned beside the form.',
        heroImage: asset('manicure-close.jpg'),
        heroAlt: 'Close-up of a manicure in progress',
        services: [
            { id: 'gel-manicure', label: 'Gel polish manicure', price: 58, duration: '60 min' },
            { id: 'jelly', label: 'Jelly gloss manicure', price: 72, duration: '75 min' },
            { id: 'ext-short', label: 'Gel extensions — short', price: 95, duration: '105 min' },
            { id: 'ext-medium', label: 'Gel extensions — medium', price: 115, duration: '120 min' },
            { id: 'ext-long', label: 'Gel extensions — long', price: 135, duration: '135 min' },
            { id: 'refill', label: 'Infill / refill', price: 78, duration: '90 min' },
            { id: 'custom', label: 'Custom Builder set', price: null, duration: 'varies' },
        ],
        masters: [
            { id: 'sofia', name: 'Sofia Lange', note: 'Shape & structure' },
            { id: 'noor', name: 'Noor Elise', note: 'Art & chrome' },
            { id: 'mila', name: 'Mila Chen', note: 'Extensions & longevity' },
            { id: 'any', name: 'First available', note: 'We’ll match you' },
        ],
        slots: [
            'Tue 10:00',
            'Tue 12:30',
            'Tue 15:00',
            'Wed 11:00',
            'Wed 14:00',
            'Wed 17:00',
            'Thu 10:30',
            'Thu 13:00',
            'Thu 16:30',
            'Fri 11:30',
            'Fri 14:30',
            'Sat 10:00',
            'Sat 13:00',
            'Sat 15:30',
        ],
        success: {
            title: 'You’re on the list.',
            body: 'We’ll confirm by email within a few hours. Soft chair, warm tea, and your polish waiting.',
        },
    },

    footer: {
        note: 'Bloom Nail Atelier · Amsterdam',
        legal: '© 2026 Bloom. Soft hands, serious craft.',
    },
};

export const polishColors = {
    cream: { id: 'cream', label: 'Cream', hex: '#FFF6F1', tip: '#F2E4DC' },
    blush: { id: 'blush', label: 'Blush', hex: '#F7C6D0', tip: '#EFA8B6' },
    raspberry: { id: 'raspberry', label: 'Raspberry', hex: '#C2185B', tip: '#9B1248' },
    rose: { id: 'rose', label: 'Rose jelly', hex: '#E8A0B0', tip: '#D48498' },
    coral: { id: 'coral', label: 'Soft coral', hex: '#F0A090', tip: '#D98878' },
    nude: { id: 'nude', label: 'Warm nude', hex: '#E8C4B0', tip: '#D4A890' },
    milky: { id: 'milky', label: 'Milky white', hex: '#FAF7F5', tip: '#EDE6E0' },
    plum: { id: 'plum', label: 'Deep plum', hex: '#4A1A2E', tip: '#2B1220' },
    cherry: { id: 'cherry', label: 'Cherry', hex: '#9B1B3A', tip: '#6E1028' },
    lilac: { id: 'lilac', label: 'Lilac mist', hex: '#D4B8D0', tip: '#B898B4' },
};

export const nailShapes = [
    { id: 'almond', label: 'Almond' },
    { id: 'oval', label: 'Oval' },
    { id: 'round', label: 'Round' },
    { id: 'square', label: 'Square' },
    { id: 'squoval', label: 'Squoval' },
    { id: 'coffin', label: 'Coffin' },
    { id: 'ballerina', label: 'Ballerina' },
    { id: 'stiletto', label: 'Stiletto' },
];

export const nailLengths = [
    { id: 'short', label: 'Short', multiplier: 1 },
    { id: 'medium', label: 'Medium', multiplier: 1.15 },
    { id: 'long', label: 'Long', multiplier: 1.35 },
];

export const nailFinishes = [
    { id: 'glossy', label: 'Glossy', price: 0 },
    { id: 'matte', label: 'Matte', price: 8 },
    { id: 'chrome', label: 'Chrome', price: 22 },
    { id: 'cateye', label: 'Cat-eye', price: 22 },
];

export const nailArts = [
    { id: 'none', label: 'None', price: 0 },
    { id: 'french', label: 'French tip', price: 18 },
    { id: 'stars', label: 'Stars', price: 28 },
    { id: 'hearts', label: 'Hearts', price: 28 },
    { id: 'marble', label: 'Marble', price: 38 },
];

export const builderPricing = {
    base: 72,
    shape: {
        almond: 0,
        oval: 0,
        round: 0,
        square: 0,
        squoval: 0,
        coffin: 5,
        ballerina: 8,
        stiletto: 12,
    },
    length: { short: 0, medium: 20, long: 40 },
};

export const DESIGN_STORAGE_KEY = 'bloom-nail-design';

export function estimatePrice(config) {
    const finish = nailFinishes.find((f) => f.id === config.finish)?.price ?? 0;
    const art = nailArts.find((a) => a.id === config.art)?.price ?? 0;
    const shape = builderPricing.shape[config.shape] ?? 0;
    const length = builderPricing.length[config.length] ?? 0;
    return builderPricing.base + shape + length + finish + art;
}

export function formatEuro(value) {
    return `€${Math.round(value)}`;
}

export function designSummary(config) {
    const color = polishColors[config.color];
    const shape = nailShapes.find((s) => s.id === config.shape)?.label;
    const length = nailLengths.find((l) => l.id === config.length)?.label;
    const finish = nailFinishes.find((f) => f.id === config.finish)?.label;
    const art = nailArts.find((a) => a.id === config.art)?.label;
    return {
        shape,
        length,
        color: color?.label ?? config.color,
        colorHex: color?.hex,
        finish,
        art,
        price: estimatePrice(config),
        config,
    };
}
