const asset = (name) => `/images/templates/wagz/${name}`;

export const formatEur = (value) =>
    new Intl.NumberFormat('en-NL', {
        style: 'currency',
        currency: 'EUR',
        maximumFractionDigits: 0,
    }).format(value);

export const content = {
    mark: 'Wagz',
    tagline: 'Pet Grooming',
    city: 'Utrecht',
    phone: '+31 30 555 2140',
    email: 'hello@wagz.nl',
    address: 'Twijnstraat 48, 3511 ZK Utrecht',
    addressShort: 'Twijnstraat 48 · Utrecht',
    instagram: '@wagzgrooming',
    hoursLabel: 'Tue–Sat 09:00–18:00 · Closed Sun & Mon',
    hours: [
        { day: 'Tuesday', time: '09:00 – 18:00' },
        { day: 'Wednesday', time: '09:00 – 18:00' },
        { day: 'Thursday', time: '09:00 – 18:00' },
        { day: 'Friday', time: '09:00 – 18:00' },
        { day: 'Saturday', time: '09:00 – 17:00' },
        { day: 'Sunday', time: 'Closed' },
        { day: 'Monday', time: 'Closed' },
    ],

    nav: [
        { label: 'Home', path: '/' },
        { label: 'Services', path: '/services' },
        { label: 'About', path: '/about' },
        { label: 'Packages', path: '/packages' },
        { label: 'Book', path: '/book' },
    ],

    cta: 'Book a groom',

    home: {
        eyebrow: 'Twijnstraat · Utrecht',
        brand: 'Wagz',
        title: 'Fresh coats. Happy paws. Zero drama.',
        lede: 'A bright neighbourhood salon where dogs and cats leave smelling like citrus soap and looking like their best selves — calm handlers, clear prices, and treats on the way out.',
        primary: 'Build your package',
        secondary: 'See services',
        heroImage: asset('hero.jpg'),
        heroAlt: 'Golden Retriever getting a gentle bath in a bright grooming tub',
        cleanPet: asset('hero-clean.jpg'),
        cleanPetAlt: 'Happy freshly groomed dog looking at the camera',
        wash: {
            eyebrow: 'The Wagz wash cycle',
            title: 'Scroll through the bubbles.',
            body: 'Plain little circles rise, pop, and make way for the reveal — a pet who just got the full Wagz treatment.',
            reveal: asset('wash-reveal.jpg'),
            revealAlt: 'Two freshly bathed dogs looking bright and clean',
        },
        promise: {
            eyebrow: 'Why Wagz',
            title: 'Grooming that feels like a spa day, not a wrestle.',
            body: 'We pace every appointment around temperament — slow introductions for nervous pets, play breaks for puppies, and quiet rooms for cats who prefer fewer opinions.',
            image: asset('salon.jpg'),
            alt: 'Calm well-groomed dog ready after a salon visit',
            points: [
                {
                    title: 'Temperament-first booking',
                    body: 'Tell us how your pet feels about dryers, scissors, and strangers — we schedule accordingly.',
                },
                {
                    title: 'Transparent package pricing',
                    body: 'Build a live total in the calculator. No surprise add-ons at the till.',
                },
                {
                    title: 'Same groomer when you can',
                    body: 'Request a favourite stylist so your pet sees a familiar face next visit.',
                },
            ],
        },
        featured: [
            {
                id: 'bath-brush',
                title: 'Bath & Brush',
                detail: 'Warm wash, blow-dry, brush-out, ear clean, and a spritz of light cologne.',
                priceFrom: 45,
                duration: '45–75 min',
                image: asset('service-bath.jpg'),
                alt: 'Dog enjoying a gentle bath and brush session',
            },
            {
                id: 'full-groom',
                title: 'Full Groom',
                detail: 'Bath plus breed-smart haircut, sanitary trim, nail tidy, and paw balm.',
                priceFrom: 75,
                duration: '90–150 min',
                image: asset('service-full.jpg'),
                alt: 'Fluffy dog with a polished full-groom haircut',
            },
            {
                id: 'kitten-calm',
                title: 'Cat Calm Groom',
                detail: 'Quiet room, soft towels, lion cut or tidy trim — paced for feline patience.',
                priceFrom: 65,
                duration: '60–90 min',
                image: asset('service-cat.jpg'),
                alt: 'Relaxed cat after a calm grooming session',
            },
        ],
        compare: {
            eyebrow: 'Before & after',
            title: 'The glow-up is real.',
            body: 'Drag the slider. Same pet, different chapter.',
            pairs: [
                {
                    id: 'dog',
                    before: asset('before-dog.jpg'),
                    beforeAlt: 'Golden Retriever mid-bath with a wet coat',
                    after: asset('after-dog.jpg'),
                    afterAlt: 'Golden Retriever looking fresh and dry after grooming',
                    beforeLabel: 'Before',
                    afterLabel: 'After',
                    caption: 'Milo · Golden Retriever · Full Groom + de-shedding',
                },
                {
                    id: 'cat',
                    before: asset('before-cat.jpg'),
                    beforeAlt: 'Fluffy cat with a fuller coat before grooming',
                    after: asset('after-cat.jpg'),
                    afterAlt: 'Alert tidy cat after a calm salon groom',
                    beforeLabel: 'Before',
                    afterLabel: 'After',
                    caption: 'Nori · Domestic · Cat Calm Groom',
                },
            ],
        },
        reviews: {
            eyebrow: 'Neighbourhood love',
            title: 'Pets leave happier. Humans do too.',
            items: [
                {
                    quote: 'Luna used to hide under the desk after every groom elsewhere. At Wagz she trots out like she booked the appointment herself.',
                    name: 'Sanne V.',
                    pet: 'Luna · Cavapoo',
                    image: asset('review-1.jpg'),
                },
                {
                    quote: 'Clear prices, soft hands, and they texted a photo mid-appointment so I knew she was fine. Instant rebook.',
                    name: 'Jonas M.',
                    pet: 'Olive · Maine Coon',
                    image: asset('review-2.jpg'),
                },
                {
                    quote: 'The package calculator saved me from guessing. Giant breed + double coat + de-shedding — total matched the invoice exactly.',
                    name: 'Priya K.',
                    pet: 'Bear · Bernese',
                    image: asset('review-3.jpg'),
                },
            ],
        },
        ctaBand: {
            title: 'Ready for a fresh coat?',
            body: 'Pick a package, add the extras you actually need, and book with your pet’s name and temperament notes.',
            primary: 'Open the calculator',
            secondary: 'Book directly',
        },
    },

    services: {
        eyebrow: 'Services',
        title: 'Everything your pet needs — priced without the fog.',
        lede: 'From a quick bath to a full breed cut. Durations are estimates; nervous or heavy-coated pets get extra time built in.',
        heroImage: asset('services-hero.jpg'),
        heroAlt: 'Dog being carefully bathed during a grooming appointment',
        groups: [
            {
                id: 'dogs',
                title: 'For dogs',
                items: [
                    {
                        name: 'Bath & Brush',
                        detail: 'Shampoo, condition, blow-dry, brush-out, ears, nails optional.',
                        from: 45,
                        duration: '45–75 min',
                    },
                    {
                        name: 'Full Groom',
                        detail: 'Bath plus haircut to breed or lifestyle shape, sanitary, finish spray.',
                        from: 75,
                        duration: '90–150 min',
                    },
                    {
                        name: 'Puppy Intro (under 6 mo)',
                        detail: 'Gentle first visit — bath, light trim, nail intro, lots of praise.',
                        from: 55,
                        duration: '45–60 min',
                        image: asset('service-puppy.jpg'),
                    },
                    {
                        name: 'De-shedding Boost',
                        detail: 'High-velocity dry + undercoat rake for seasonal blowouts.',
                        from: 25,
                        duration: '+20–40 min',
                    },
                ],
            },
            {
                id: 'cats',
                title: 'For cats',
                items: [
                    {
                        name: 'Cat Calm Bath',
                        detail: 'Quiet room wash for cats who tolerate water — no forced drama.',
                        from: 55,
                        duration: '45–60 min',
                    },
                    {
                        name: 'Cat Calm Groom',
                        detail: 'Lion cut, sanitary, or tidy trim with soft towels and slow pacing.',
                        from: 65,
                        duration: '60–90 min',
                    },
                    {
                        name: 'Mat Rescue',
                        detail: 'Careful dematting or shave-down when coats have gone past brushing.',
                        from: 40,
                        duration: '+20–45 min',
                    },
                ],
            },
            {
                id: 'addons',
                title: 'Add-ons',
                items: [
                    { name: 'Nail trim', detail: 'Clip and file with calm handling.', from: 12, duration: '10 min' },
                    { name: 'Teeth wipe', detail: 'Enzymatic wipe + breath-friendly finish.', from: 10, duration: '5 min' },
                    { name: 'Ear clean', detail: 'Gentle cleanse and dry for floppy ears.', from: 10, duration: '8 min' },
                    { name: 'Paw balm', detail: 'Hydrating balm for cracked pads.', from: 8, duration: '5 min' },
                    { name: 'Anal gland express', detail: 'External express when needed.', from: 15, duration: '5 min' },
                    { name: 'Berry facial', detail: 'Tear-stain tidy and soft face wash.', from: 14, duration: '10 min' },
                ],
            },
        ],
        faq: [
            {
                q: 'Do you sedate pets?',
                a: 'Never. If a pet is too stressed for safe grooming, we pause, reschedule with more time, or suggest a vet consult — no ego, no force.',
            },
            {
                q: 'How often should we book?',
                a: 'Most dogs thrive every 4–8 weeks. Double coats and longhair cats often need seasonal de-sheds plus a tidy every 6–10 weeks.',
            },
            {
                q: 'What should we bring?',
                a: 'Vaccination notes on first visit, any preferred collar or harness, and a short temperament note in the booking form.',
            },
            {
                q: 'Can I wait in the salon?',
                a: 'Yes — we have a small waiting nook with coffee. For longer full grooms we often text when your pet is in the finish stage.',
            },
        ],
    },

    about: {
        eyebrow: 'About Wagz',
        title: 'A small salon with big soft towels.',
        lede: 'We opened on Twijnstraat to give Utrecht pets a calm, modern groom — mint walls, sunny accents, and groomers who actually like answering coat questions.',
        heroImage: asset('about-hero.jpg'),
        heroAlt: 'Happy dogs after a bright salon visit',
        story: {
            title: 'Built for real neighbourhood pets.',
            body: 'Wagz started when founder Mara got tired of salons that rushed nervous dogs and surprise-billed for “extra brushing.” We keep appointments paced, prices visible, and the dryer volume turned down whenever we can.',
            image: asset('salon.jpg'),
            alt: 'Friendly groomed dog representing the Wagz neighbourhood salon',
        },
        team: {
            eyebrow: 'The groomers',
            title: 'Hands you can trust with the scissors.',
            members: [
                {
                    name: 'Mara de Vries',
                    role: 'Founder · Senior stylist',
                    bio: 'Twelve years in breed cuts. Obsessed with double-coat seasons and honest timing estimates.',
                    image: asset('groomer-1.jpg'),
                    alt: 'Mara with a calm dog during a grooming session',
                },
                {
                    name: 'Tess Nguyen',
                    role: 'Dog stylist',
                    bio: 'Specialty in curly coats and puppy intros. Will bribe with freeze-dried chicken, ethically.',
                    image: asset('groomer-2.jpg'),
                    alt: 'Tess working with a pet in the salon',
                },
                {
                    name: 'Omar Hassan',
                    role: 'Cat & small-breed lead',
                    bio: 'Quiet-room specialist. Speaks fluent “I’d rather not, thanks” feline.',
                    image: asset('groomer-3.jpg'),
                    alt: 'Omar with a small pet after a careful groom',
                },
            ],
        },
        gallery: {
            eyebrow: 'Gallery',
            title: 'Fresh coats, real pets.',
            items: [
                { src: asset('gallery-1.jpg'), alt: 'Fluffy white dog mid joyful stride' },
                { src: asset('gallery-2.jpg'), alt: 'Friendly brown dog portrait' },
                { src: asset('gallery-3.jpg'), alt: 'Cute dog looking soft and clean' },
                { src: asset('gallery-4.jpg'), alt: 'Cat with bright eyes after a tidy groom' },
                { src: asset('gallery-5.jpg'), alt: 'Happy dog with a shiny short coat' },
                { src: asset('gallery-6.jpg'), alt: 'Curious cat ready for a calm salon visit' },
            ],
        },
    },

    packages: {
        eyebrow: 'Packages & pricing',
        title: 'Build a groom. Watch the total update live.',
        lede: 'Pick pet, size, coat, package, and add-ons. No cartoon animals — just real photo cards and a clear euro total you can book with one tap.',
        heroImage: asset('packages-hero.jpg'),
        heroAlt: 'Bright happy dog ready for a package groom',
        calculator: {
            pets: [
                { id: 'dog', label: 'Dog', hint: 'Baths, breed cuts, de-shed' },
                { id: 'cat', label: 'Cat', hint: 'Quiet-room calm grooms' },
            ],
            sizes: [
                {
                    id: 'toy',
                    label: 'Toy',
                    range: 'Under 5 kg',
                    image: asset('size-toy.jpg'),
                    alt: 'Small toy-size dog portrait',
                    multiplier: 0.85,
                },
                {
                    id: 'small',
                    label: 'Small',
                    range: '5–10 kg',
                    image: asset('size-small.jpg'),
                    alt: 'Small dog portrait',
                    multiplier: 1,
                },
                {
                    id: 'medium',
                    label: 'Medium',
                    range: '10–20 kg',
                    image: asset('size-medium.jpg'),
                    alt: 'Medium dog portrait',
                    multiplier: 1.2,
                },
                {
                    id: 'large',
                    label: 'Large',
                    range: '20–35 kg',
                    image: asset('size-large.jpg'),
                    alt: 'Large dog portrait',
                    multiplier: 1.45,
                },
                {
                    id: 'giant',
                    label: 'Giant',
                    range: '35 kg+',
                    image: asset('size-giant.jpg'),
                    alt: 'Giant breed dog portrait',
                    multiplier: 1.75,
                },
            ],
            coats: [
                {
                    id: 'short',
                    label: 'Short',
                    hint: 'Smooth, easy dry',
                    image: asset('coat-short.jpg'),
                    alt: 'Dog with a short smooth coat',
                    multiplier: 1,
                },
                {
                    id: 'curly',
                    label: 'Curly',
                    hint: 'Poodle mixes, doodles',
                    image: asset('coat-curly.jpg'),
                    alt: 'Dog with a curly fluffy coat',
                    multiplier: 1.25,
                },
                {
                    id: 'double',
                    label: 'Double coat',
                    hint: 'Seasonal undercoat',
                    image: asset('coat-double.jpg'),
                    alt: 'Dog with a thick double coat',
                    multiplier: 1.35,
                },
            ],
            packages: [
                {
                    id: 'bath',
                    label: 'Bath & Brush',
                    detail: 'Wash, dry, brush-out, ears',
                    baseDog: 45,
                    baseCat: 55,
                },
                {
                    id: 'full',
                    label: 'Full Groom',
                    detail: 'Bath + haircut + finish',
                    baseDog: 75,
                    baseCat: 65,
                },
                {
                    id: 'spa',
                    label: 'Spa Day',
                    detail: 'Full groom + facial + balm',
                    baseDog: 95,
                    baseCat: 85,
                },
            ],
            addons: [
                { id: 'nails', label: 'Nail trim', price: 12 },
                { id: 'teeth', label: 'Teeth wipe', price: 10 },
                { id: 'deshed', label: 'De-shedding', price: 25 },
                { id: 'ears', label: 'Ear clean', price: 10 },
                { id: 'balm', label: 'Paw balm', price: 8 },
            ],
        },
        notes: [
            'Prices are estimates for a typical coat condition. Heavy matting may need a rescue fee quoted before we start.',
            'Cats skip size cards — pricing uses coat + package only.',
            'Book this groom carries your selections into the booking form.',
        ],
    },

    book: {
        eyebrow: 'Book a visit',
        title: 'Tell us about your pet. We’ll handle the rest.',
        lede: 'Share name, breed, size, and temperament — we use it to match a groomer and block the right amount of time.',
        heroImage: asset('book-hero.jpg'),
        heroAlt: 'Soft freshly groomed dog ready for pick-up',
        temperaments: [
            { id: 'easy', label: 'Easygoing', hint: 'Happy with new people and dryers' },
            { id: 'curious', label: 'Curious but careful', hint: 'Needs a minute to settle' },
            { id: 'nervous', label: 'Nervous', hint: 'Prefers quiet, slow handling' },
            { id: 'spicy', label: 'A little spicy', hint: 'May grumble — we go extra gentle' },
        ],
        sizes: ['Toy', 'Small', 'Medium', 'Large', 'Giant'],
        success: {
            title: 'Request received — wag incoming.',
            body: 'We’ll confirm by email within one working day with time options and your estimated total.',
        },
    },

    footer: {
        note: 'Wagz · Pet grooming on Twijnstraat, Utrecht',
        legal: '© 2026 Wagz. Fresh coats only.',
    },
};
