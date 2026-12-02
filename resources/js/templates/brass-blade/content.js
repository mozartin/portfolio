const asset = (name) => `/images/templates/brass-blade/${name}`;

export const formatGbp = (value) =>
    new Intl.NumberFormat('en-GB', {
        style: 'currency',
        currency: 'GBP',
        maximumFractionDigits: 0,
    }).format(value);

export const content = {
    mark: 'Brass & Blade',
    tagline: 'Barbershop',
    city: 'Shoreditch, London',
    phone: '+44 20 7946 0188',
    email: 'book@brassandblade.co.uk',
    address: '14 Redchurch Street, London E2 7DD',
    addressShort: '14 Redchurch St · E2',
    instagram: '@brassandblade',
    hoursLabel: 'Mon–Sat 09:00–19:00 · Sun closed',
    hours: {
        mon: { open: 9, close: 19 },
        tue: { open: 9, close: 19 },
        wed: { open: 9, close: 19 },
        thu: { open: 9, close: 19 },
        fri: { open: 9, close: 19 },
        sat: { open: 9, close: 19 },
        sun: null,
    },
    timezone: 'Europe/London',

    nav: [
        { label: 'Home', path: '/' },
        { label: 'Services', path: '/services' },
        { label: 'Barbers', path: '/about' },
        { label: 'Styles', path: '/styles' },
        { label: 'Book', path: '/book' },
    ],

    cta: 'Book a chair',

    home: {
        eyebrow: 'Est. 2016 · Redchurch Street',
        title: 'Cuts that hold their edge.',
        lede: 'Brass & Blade is a dark, deliberate barbershop for men who want precision fades, classic weight, and a ticket that still feels like ceremony.',
        primary: 'Find your cut',
        secondary: 'View the list',
        heroImage: asset('hero.jpg'),
        heroAlt: 'Barber chair and brass fixtures in a dark vintage barbershop',
        highlights: [
            { label: 'Chairs', value: 'Three masters' },
            { label: 'Wait', value: 'Same-week slots' },
            { label: 'Finish', value: 'Hot towel included' },
        ],
        story: {
            eyebrow: 'The shop',
            title: 'Vintage bones. Modern edge.',
            body: 'We rebuilt a Redchurch Street storefront around brass fittings, bone leather, and quiet music — then filled it with barbers who treat every outline like architecture.',
            image: asset('shop.jpg'),
            alt: 'Barber working a precise cut under warm shop lighting',
        },
        moments: [
            {
                image: asset('cut-action.jpg'),
                alt: 'Close-up of a clean tapered haircut',
                caption: 'Line work first.',
            },
            {
                image: asset('tools.jpg'),
                alt: 'Barber tools and hot towel shave setup',
                caption: 'Steel, steam, brass.',
            },
            {
                image: asset('shave.jpg'),
                alt: 'Classic straight-razor shave detail',
                caption: 'The quiet finish.',
            },
        ],
        reviews: [
            {
                quote: 'Walked in with a vague Pinterest save. Walked out with a skin fade that actually suits my jaw.',
                name: 'Marcus T.',
                meta: 'Skin fade · Marcus chair',
            },
            {
                quote: 'The ticket animation is cute — the cut is deadly serious. Best beard line in Shoreditch.',
                name: 'Jonah R.',
                meta: 'Beard sculpt · Theo chair',
            },
            {
                quote: 'Membership paid for itself in three weeks. No more Sunday-night “do I look scruffy” spiral.',
                name: 'Eli K.',
                meta: 'Monthly member',
            },
        ],
    },

    services: {
        eyebrow: 'The list',
        title: 'Services priced without the theatre.',
        lede: 'Every appointment includes consultation, precise cut, and a hot-towel finish. Add-ons stack cleanly — no surprise line items at the till.',
        heroImage: asset('services-hero.jpg'),
        heroAlt: 'Barber tools laid out on dark wood',
        categories: [
            {
                id: 'cuts',
                name: 'Cuts',
                items: [
                    {
                        name: 'Signature cut',
                        detail: 'Consultation, scissors & clipper work, finish, and style advice for the week ahead.',
                        duration: '45 min',
                        price: 42,
                    },
                    {
                        name: 'Skin fade',
                        detail: 'Tight blend to skin with crisp outline. Our most-requested chair work.',
                        duration: '50 min',
                        price: 48,
                    },
                    {
                        name: 'Classic taper',
                        detail: 'Weight through the top, soft taper at the sides — boardroom-ready without looking corporate.',
                        duration: '45 min',
                        price: 44,
                    },
                    {
                        name: 'Long-form cut',
                        detail: 'Shape and texture for hair past the collar. Scissors-led, no rushed clippers.',
                        duration: '60 min',
                        price: 52,
                    },
                ],
            },
            {
                id: 'beard',
                name: 'Beard & shave',
                items: [
                    {
                        name: 'Beard sculpt',
                        detail: 'Line, length, and density balanced to your face shape — not a generic box outline.',
                        duration: '30 min',
                        price: 28,
                    },
                    {
                        name: 'Hot towel shave',
                        detail: 'Steam, straight razor, and brass-bowl finish. Old ritual, modern hygiene.',
                        duration: '40 min',
                        price: 38,
                    },
                    {
                        name: 'Cut + beard',
                        detail: 'Full head and beard in one sitting. The Monday-morning reset.',
                        duration: '70 min',
                        price: 62,
                    },
                ],
            },
            {
                id: 'extras',
                name: 'Extras',
                items: [
                    {
                        name: 'Grey blend',
                        detail: 'Subtle tone work that softens salt without looking dyed.',
                        duration: '25 min',
                        price: 32,
                    },
                    {
                        name: 'Kids cut (under 12)',
                        detail: 'Patient scissors work. Weekday mornings only.',
                        duration: '30 min',
                        price: 28,
                    },
                    {
                        name: 'Head massage add-on',
                        detail: 'Five minutes of scalp work with our house tonic.',
                        duration: '5 min',
                        price: 12,
                    },
                ],
            },
        ],
        faq: [
            {
                q: 'Do you take walk-ins?',
                a: 'Limited chairs for walk-ins after 4pm on weekdays. Booking is the reliable route — especially Fridays.',
            },
            {
                q: 'How early should I arrive?',
                a: 'Five minutes is enough. We keep chairs turning on time so your slot stays yours.',
            },
            {
                q: 'What if I need to reschedule?',
                a: 'Message us 12 hours ahead and we will move you without charge. Same-day no-shows forfeit the deposit.',
            },
            {
                q: 'Do you style for events?',
                a: 'Yes — note “wedding”, “shoot”, or “stage” in booking notes and we will extend the finish.',
            },
        ],
    },

    about: {
        eyebrow: 'The chairs',
        title: 'Three barbers. One standard.',
        lede: 'We hire for hand speed and taste — then train until the outlines match. Pick a barber for their specialty, or leave it to the desk.',
        heroImage: asset('about-hero.jpg'),
        heroAlt: 'Dark barbershop interior with brass fixtures and leather chairs',
        barbers: [
            {
                id: 'marcus',
                name: 'Marcus Hale',
                role: 'Founder · Fade specialist',
                bio: 'Twelve years in East London chairs. Obsessive about skin fades and quiet confidence — never trendy for trend’s sake.',
                specialty: 'Skin fades & sharp outlines',
                image: asset('barber-1.jpg'),
                alt: 'Portrait of Marcus Hale, founder barber',
            },
            {
                id: 'theo',
                name: 'Theo Okonkwo',
                role: 'Senior barber · Beard & classic',
                bio: 'Quiet hands, sharp lines. Theo’s beard sculpture and classic tapers are why regulars refuse any other chair.',
                specialty: 'Beard sculpt & classic weight',
                image: asset('barber-2.jpg'),
                alt: 'Portrait of Theo Okonkwo, senior barber',
            },
            {
                id: 'julian',
                name: 'Julian Frost',
                role: 'Barber · Texture & long form',
                bio: 'Former fashion assistant who traded fittings for scissors. Best with longer hair, soft layers, and lived-in texture.',
                specialty: 'Long-form & textured finishes',
                image: asset('barber-3.jpg'),
                alt: 'Portrait of Julian Frost, texture barber',
            },
        ],
        values: [
            {
                title: 'No rushed chairs',
                body: 'Forty-five minutes means forty-five. We do not stack clients to inflate the day.',
            },
            {
                title: 'Consultation first',
                body: 'We ask about your week, your collar, and your face shape before the first clipper pass.',
            },
            {
                title: 'Tools that earn brass',
                body: 'Sterilised steel, fresh blades, and products we would put on our own hair.',
            },
        ],
    },

    styles: {
        eyebrow: 'Lookbook',
        title: 'Styles worth booking for.',
        lede: 'Filter by the work we actually put in the chair — fades, classic cuts, beard sculpture, and longer forms. Membership keeps the look maintained.',
        heroImage: asset('styles-hero.jpg'),
        heroAlt: 'Fresh haircut detail in warm barbershop light',
        filters: [
            { id: 'all', label: 'All' },
            { id: 'fade', label: 'Fade' },
            { id: 'classic', label: 'Classic' },
            { id: 'beard', label: 'Beard' },
            { id: 'long', label: 'Long' },
        ],
        looks: [
            {
                id: 'l1',
                style: 'fade',
                title: 'High skin fade',
                image: asset('look-1.jpg'),
                alt: 'High skin fade with textured top',
            },
            {
                id: 'l2',
                style: 'classic',
                title: 'Side part taper',
                image: asset('look-2.jpg'),
                alt: 'Classic side part with soft taper',
            },
            {
                id: 'l3',
                style: 'fade',
                title: 'Crop with mid fade',
                image: asset('look-3.jpg'),
                alt: 'Textured crop with mid fade',
            },
            {
                id: 'l4',
                style: 'classic',
                title: 'Boardroom short',
                image: asset('look-4.jpg'),
                alt: 'Clean short classic haircut',
            },
            {
                id: 'l5',
                style: 'beard',
                title: 'Sculpted full beard',
                image: asset('look-5.jpg'),
                alt: 'Full beard with precise cheek and neck lines',
            },
            {
                id: 'l6',
                style: 'beard',
                title: 'Light beard line',
                image: asset('look-6.jpg'),
                alt: 'Light beard with a clean cheek line',
            },
            {
                id: 'l7',
                style: 'long',
                title: 'Collar-length layers',
                image: asset('look-7.jpg'),
                alt: 'Longer layered haircut past the ears',
            },
            {
                id: 'l8',
                style: 'long',
                title: 'Soft fringe texture',
                image: asset('look-8.jpg'),
                alt: 'Medium-length textured fringe style',
            },
        ],
        memberships: [
            {
                id: 'blade',
                name: 'Blade',
                price: 68,
                cadence: '/ month',
                detail: 'One signature cut every four weeks. Priority booking window opens Sunday nights.',
                perks: ['1 cut / month', 'Priority slots', '10% off extras'],
            },
            {
                id: 'brass',
                name: 'Brass',
                price: 98,
                cadence: '/ month',
                detail: 'Cut plus beard sculpt. For men who refuse the mid-month scramble.',
                perks: ['Cut + beard', 'Hot towel finish', '15% off products'],
                featured: true,
            },
            {
                id: 'founders',
                name: 'Founders',
                price: 148,
                cadence: '/ month',
                detail: 'Two visits, any services stacking under 90 minutes. Named chair preference locked.',
                perks: ['2 visits / month', 'Named barber', 'Guest pass / quarter'],
            },
        ],
    },

    faceShapes: [
        {
            id: 'oval',
            name: 'Oval',
            hint: 'Balanced proportions — most cuts work; we refine the outline.',
            image: asset('face-oval.jpg'),
            alt: 'Portrait showing an oval face shape',
            cuts: [
                {
                    name: 'Textured crop',
                    service: 'Signature cut',
                    serviceId: 'signature',
                    image: asset('cut-oval-1.jpg'),
                    alt: 'Textured crop haircut',
                },
                {
                    name: 'Mid fade + fringe',
                    service: 'Skin fade',
                    serviceId: 'skin-fade',
                    image: asset('cut-oval-2.jpg'),
                    alt: 'Mid fade with soft fringe',
                },
                {
                    name: 'Classic side part',
                    service: 'Classic taper',
                    serviceId: 'classic',
                    image: asset('cut-oval-3.jpg'),
                    alt: 'Classic side part haircut',
                },
            ],
        },
        {
            id: 'square',
            name: 'Square',
            hint: 'Strong jaw — soft height on top keeps the face from reading hard.',
            image: asset('face-square.jpg'),
            alt: 'Portrait showing a square face shape',
            cuts: [
                {
                    name: 'Soft crop',
                    service: 'Signature cut',
                    serviceId: 'signature',
                    image: asset('cut-square-1.jpg'),
                    alt: 'Soft crop for square face',
                },
                {
                    name: 'Low taper',
                    service: 'Classic taper',
                    serviceId: 'classic',
                    image: asset('cut-square-2.jpg'),
                    alt: 'Low taper haircut',
                },
                {
                    name: 'Beard-forward fade',
                    service: 'Cut + beard',
                    serviceId: 'cut-beard',
                    image: asset('cut-square-3.jpg'),
                    alt: 'Fade paired with structured beard',
                },
            ],
        },
        {
            id: 'round',
            name: 'Round',
            hint: 'Add height and angularity — avoid bulk at the sides.',
            image: asset('face-round.jpg'),
            alt: 'Portrait showing a round face shape',
            cuts: [
                {
                    name: 'High fade + volume',
                    service: 'Skin fade',
                    serviceId: 'skin-fade',
                    image: asset('cut-round-1.jpg'),
                    alt: 'High fade with volume on top',
                },
                {
                    name: 'Quiff taper',
                    service: 'Signature cut',
                    serviceId: 'signature',
                    image: asset('cut-round-2.jpg'),
                    alt: 'Quiff with tapered sides',
                },
                {
                    name: 'Defined stubble',
                    service: 'Beard sculpt',
                    serviceId: 'beard',
                    image: asset('cut-round-3.jpg'),
                    alt: 'Defined stubble beard outline',
                },
            ],
        },
        {
            id: 'heart',
            name: 'Heart',
            hint: 'Wider forehead — balance with soft fringe or fuller beard weight.',
            image: asset('face-heart.jpg'),
            alt: 'Portrait showing a heart face shape',
            cuts: [
                {
                    name: 'Curtain fringe',
                    service: 'Long-form cut',
                    serviceId: 'long',
                    image: asset('cut-heart-1.jpg'),
                    alt: 'Curtain fringe longer cut',
                },
                {
                    name: 'Soft layers',
                    service: 'Long-form cut',
                    serviceId: 'long',
                    image: asset('cut-heart-2.jpg'),
                    alt: 'Soft layered medium haircut',
                },
                {
                    name: 'Beard balance',
                    service: 'Beard sculpt',
                    serviceId: 'beard',
                    image: asset('cut-heart-3.jpg'),
                    alt: 'Beard that balances a heart face shape',
                },
            ],
        },
    ],

    compare: {
        eyebrow: 'Proof of hand',
        title: 'Before / after',
        lede: 'Drag the brass handle. Grown-out weight on the left, cleaned structure on the right — the difference a proper chair makes.',
        before: asset('before.jpg'),
        after: asset('after.jpg'),
        beforeAlt: 'Grown-out hair before a structured cut',
        afterAlt: 'Clean structured haircut after barbering',
        beforeLabel: 'Before',
        afterLabel: 'After',
    },

    book: {
        eyebrow: 'Reserve a chair',
        title: 'Book your cut.',
        lede: 'Choose a barber, a service, and a slot. Your confirmation arrives as a brass-numbered barber ticket — keep it or screenshot it.',
        heroImage: asset('book-hero.jpg'),
        heroAlt: 'Fresh cut detail ready for booking inspiration',
        services: [
            { id: 'signature', label: 'Signature cut', price: 42, duration: 45 },
            { id: 'skin-fade', label: 'Skin fade', price: 48, duration: 50 },
            { id: 'classic', label: 'Classic taper', price: 44, duration: 45 },
            { id: 'long', label: 'Long-form cut', price: 52, duration: 60 },
            { id: 'beard', label: 'Beard sculpt', price: 28, duration: 30 },
            { id: 'shave', label: 'Hot towel shave', price: 38, duration: 40 },
            { id: 'cut-beard', label: 'Cut + beard', price: 62, duration: 70 },
        ],
        barbers: [
            { id: 'any', name: 'First available', note: 'Fastest slot' },
            { id: 'marcus', name: 'Marcus Hale', note: 'Fades' },
            { id: 'theo', name: 'Theo Okonkwo', note: 'Beard & classic' },
            { id: 'julian', name: 'Julian Frost', note: 'Texture & long' },
        ],
        slots: [
            'Tue 10:00',
            'Tue 11:30',
            'Wed 14:00',
            'Wed 16:30',
            'Thu 09:30',
            'Thu 18:00',
            'Fri 12:00',
            'Fri 17:30',
            'Sat 10:00',
            'Sat 13:00',
        ],
        success: {
            title: 'You’re on the list.',
            body: 'We sent a confirmation email. Bring the ticket number — or just your name.',
        },
    },

    contact: {
        mapNote: 'Two minutes from Shoreditch High Street Overground. Ring the brass bell if the door is latched.',
    },

    footer: {
        note: 'Brass & Blade · Shoreditch',
        legal: '© 2026 Brass & Blade. Cuts by appointment.',
    },
};

/** Live open/closed badge based on Europe/London wall clock. */
export function getShopStatus(now = new Date()) {
    const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: content.timezone,
        weekday: 'short',
        hour: 'numeric',
        minute: 'numeric',
        hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === 'weekday')?.value?.toLowerCase() ?? '';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
    const mins = hour * 60 + minute;

    const keyMap = {
        mon: 'mon',
        tue: 'tue',
        wed: 'wed',
        thu: 'thu',
        fri: 'fri',
        sat: 'sat',
        sun: 'sun',
    };
    const key = keyMap[weekday.slice(0, 3)];
    const day = key ? content.hours[key] : null;

    if (!day) {
        return { open: false, label: 'Closed', detail: 'Opens Monday 09:00' };
    }

    const openMins = day.open * 60;
    const closeMins = day.close * 60;
    if (mins >= openMins && mins < closeMins) {
        return {
            open: true,
            label: 'Open now',
            detail: `Until ${String(day.close).padStart(2, '0')}:00`,
        };
    }

    if (mins < openMins) {
        return {
            open: false,
            label: 'Closed',
            detail: `Opens ${String(day.open).padStart(2, '0')}:00`,
        };
    }

    return { open: false, label: 'Closed', detail: 'Opens tomorrow 09:00' };
}
