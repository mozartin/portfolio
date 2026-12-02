const asset = (name) => `/images/templates/butter-bean/${name}`;

export const content = {
    mark: 'Butter & Bean',
    tagline: 'Café & Bakery',
    city: 'Utrecht',
    phone: '+31 30 555 2140',
    email: 'hello@butterandbean.nl',
    address: 'Twijnstraat 48, Utrecht',
    hours: [
        { day: 'Mon–Fri', time: '07:30–17:00' },
        { day: 'Saturday', time: '08:00–17:00' },
        { day: 'Sunday', time: '09:00–15:00' },
    ],
    hoursShort: 'Mon–Fri 07:30–17:00 · Sat 08–17 · Sun 09–15',
    instagram: '@butterandbean',
    openHours: {
        // Local time windows for live open badge (24h)
        weekdays: { open: 7.5, close: 17 },
        saturday: { open: 8, close: 17 },
        sunday: { open: 9, close: 15 },
    },

    nav: [
        { label: 'Home', path: '/' },
        { label: 'Menu & Pre-orders', path: '/menu' },
        { label: 'Our story', path: '/about' },
        { label: 'Catering', path: '/catering' },
        { label: 'Visit', path: '/contact' },
    ],

    cta: 'Pre-order breakfast',

    home: {
        eyebrow: 'Neighbourhood bakery · Twijnstraat',
        title: 'Butter on the counter. Beans in the hopper.',
        lede: 'Butter & Bean is a specialty café and bakery where laminated dough meets carefully roasted coffee. Warm rolls at 8, sticky buns at 10, and a table by the window whenever you need one.',
        primary: 'Build your breakfast',
        secondary: 'See today’s menu',
        heroImage: asset('hero.jpg'),
        heroAlt: 'Latte art coffee and pastry on a warm wooden café table',
        badge: 'Fresh every morning',
        specials: {
            eyebrow: 'Oven notes',
            title: 'Today’s specials',
            items: [
                {
                    name: 'Brown-butter cinnamon bun',
                    detail: 'Soft swirl, thick glaze, a little sea salt.',
                    price: 4.8,
                    image: asset('cinnamon.jpg'),
                    alt: 'Glazed cinnamon bun on parchment',
                    tag: 'Limited',
                },
                {
                    name: 'Honey ricotta toast',
                    detail: 'Sourdough, whipped ricotta, wildflower honey, pistachio.',
                    price: 8.5,
                    image: asset('eggs.jpg'),
                    alt: 'Open-faced toast with cream and toppings',
                    tag: 'Until 11:30',
                },
                {
                    name: 'Single-origin flat white',
                    detail: 'Ethiopia Guji — bergamot, peach, milk chocolate.',
                    price: 4.2,
                    image: asset('flatwhite.jpg'),
                    alt: 'Flat white coffee with fine foam',
                    tag: 'Roastery',
                },
            ],
        },
        storyTeaser: {
            eyebrow: 'From scratch',
            title: 'Two ovens, one espresso machine, and a soft spot for laminated dough.',
            body: 'We opened on Twijnstraat because we wanted a place that smelled like butter by 7 a.m. and still had a free stool at 3. Everything on the counter is baked here — no wholesalers, no shortcuts.',
            image: asset('interior.jpg'),
            alt: 'Bright café interior with wooden tables and plants',
            cta: 'Read our story',
        },
        gallery: {
            eyebrow: 'From the shop',
            title: 'A little of what we bake, pour, and plate.',
            items: [
                { image: asset('gallery-1.jpg'), alt: 'Coffee cup on a café table in morning light' },
                { image: asset('gallery-2.jpg'), alt: 'Espresso being poured into a ceramic cup' },
                { image: asset('gallery-3.jpg'), alt: 'Golden croissants on a cooling rack' },
                { image: asset('gallery-4.jpg'), alt: 'Breakfast plate with eggs and toast' },
                { image: asset('gallery-5.jpg'), alt: 'Café dining room with soft daylight' },
                { image: asset('gallery-6.jpg'), alt: 'Pastries arranged for a table service' },
            ],
        },
        loyalty: {
            eyebrow: 'Bean card',
            title: 'Nine stamps. The tenth coffee is on us.',
            body: 'Ask for a digital stamp with every drink. Tap to feel the press — then watch your card fill up toward a free flat white.',
        },
        reviews: [
            {
                quote: 'The pain au chocolat actually shatters. I have strong opinions about pastry and this place earns them.',
                name: 'Mila R.',
                meta: 'Regular · Saturday mornings',
            },
            {
                quote: 'Pre-ordered breakfast for a client meeting — collected hot, looked beautiful, nobody waited in line.',
                name: 'Jonas T.',
                meta: 'Catering pickup',
            },
        ],
    },

    menu: {
        eyebrow: 'Counter & kitchen',
        title: 'Menu & pre-orders',
        lede: 'Hover a dish to see it float. Build a breakfast below and we’ll have it warm for your pickup time.',
        heroImage: asset('menu-hero.jpg'),
        heroAlt: 'Fresh bread and pastries on a bakery counter',
        categories: [
            {
                id: 'pastries',
                label: 'Pastries',
                items: [
                    {
                        id: 'croissant',
                        name: 'Butter croissant',
                        detail: '72-hour laminated dough. Crackly, deep gold.',
                        price: 3.6,
                        image: asset('croissant.jpg'),
                        alt: 'Golden butter croissant close-up',
                    },
                    {
                        id: 'pain-chocolat',
                        name: 'Pain au chocolat',
                        detail: 'Two batons of dark chocolate, shatter crust.',
                        price: 3.9,
                        image: asset('pain-chocolat.jpg'),
                        alt: 'Pain au chocolat on linen',
                    },
                    {
                        id: 'cinnamon',
                        name: 'Cinnamon bun',
                        detail: 'Brown butter glaze, soft centre.',
                        price: 4.8,
                        image: asset('cinnamon.jpg'),
                        alt: 'Cinnamon bun with icing',
                    },
                    {
                        id: 'scone',
                        name: 'Berry buttermilk scone',
                        detail: 'Served with whipped butter and jam.',
                        price: 4.2,
                        image: asset('scone.jpg'),
                        alt: 'Berry scone with jam',
                    },
                    {
                        id: 'muffin',
                        name: 'Banana walnut muffin',
                        detail: 'Brown sugar top, still warm at 9.',
                        price: 3.8,
                        image: asset('muffin.jpg'),
                        alt: 'Banana walnut muffin',
                    },
                    {
                        id: 'cookie',
                        name: 'Sea salt chocolate cookie',
                        detail: 'Thick, fudgy, baked twice daily.',
                        price: 3.4,
                        image: asset('cookie.jpg'),
                        alt: 'Chocolate chip cookie with sea salt',
                    },
                ],
            },
            {
                id: 'breakfast',
                label: 'Breakfast plates',
                items: [
                    {
                        id: 'avo',
                        name: 'Avocado toast',
                        detail: 'Sourdough, chilli oil, soft herbs, lemon.',
                        price: 9.5,
                        image: asset('avocado-toast.jpg'),
                        alt: 'Avocado toast on ceramic plate',
                    },
                    {
                        id: 'eggs',
                        name: 'Soft scrambled eggs',
                        detail: 'On toast with chives and cultured butter.',
                        price: 9.0,
                        image: asset('eggs.jpg'),
                        alt: 'Breakfast eggs on toast',
                    },
                    {
                        id: 'granola',
                        name: 'House granola bowl',
                        detail: 'Yogurt, roasted fruit, honey drizzle.',
                        price: 8.5,
                        image: asset('granola.jpg'),
                        alt: 'Granola bowl with yogurt and fruit',
                    },
                    {
                        id: 'yogurt',
                        name: 'Labneh & honey',
                        detail: 'Pistachio, olive oil, warm flatbread.',
                        price: 8.0,
                        image: asset('yogurt.jpg'),
                        alt: 'Yogurt bowl with honey and toppings',
                    },
                    {
                        id: 'quiche',
                        name: 'Seasonal quiche slice',
                        detail: 'Ask the counter — changes with the market.',
                        price: 7.5,
                        image: asset('quiche.jpg'),
                        alt: 'Slice of vegetable quiche',
                    },
                    {
                        id: 'sandwich',
                        name: 'Ham & butter sandwich',
                        detail: 'Soft roll, salted butter, aged ham.',
                        price: 7.8,
                        image: asset('sandwich.jpg'),
                        alt: 'Ham sandwich cut in half',
                    },
                ],
            },
            {
                id: 'drinks',
                label: 'Coffee & drinks',
                items: [
                    {
                        id: 'espresso',
                        name: 'Espresso',
                        detail: 'Short, sweet, syrupy.',
                        price: 2.6,
                        image: asset('espresso.jpg'),
                        alt: 'Espresso in a small cup',
                    },
                    {
                        id: 'flatwhite',
                        name: 'Flat white',
                        detail: 'Our house milk drink. Silky.',
                        price: 4.2,
                        image: asset('flatwhite.jpg'),
                        alt: 'Flat white with latte art',
                    },
                    {
                        id: 'latte',
                        name: 'Café latte',
                        detail: 'Larger cup, same careful foam.',
                        price: 4.5,
                        image: asset('latte.jpg'),
                        alt: 'Latte in a tall ceramic cup',
                    },
                    {
                        id: 'cappuccino',
                        name: 'Cappuccino',
                        detail: 'Equal parts, classic foam.',
                        price: 4.0,
                        image: asset('cappuccino.jpg'),
                        alt: 'Cappuccino with fine foam',
                    },
                    {
                        id: 'iced',
                        name: 'Iced coffee',
                        detail: 'Cold brew concentrate over ice.',
                        price: 4.4,
                        image: asset('iced-coffee.jpg'),
                        alt: 'Iced coffee in a glass',
                    },
                    {
                        id: 'matcha',
                        name: 'Ceremonial matcha latte',
                        detail: 'Whisked to order, oat or dairy.',
                        price: 5.2,
                        image: asset('matcha.jpg'),
                        alt: 'Matcha latte in a ceramic cup',
                    },
                    {
                        id: 'oj',
                        name: 'Fresh orange juice',
                        detail: 'Pressed when you ask.',
                        price: 4.8,
                        image: asset('orange-juice.jpg'),
                        alt: 'Fresh orange juice in a glass',
                    },
                ],
            },
            {
                id: 'sweet',
                label: 'Cakes & loaves',
                items: [
                    {
                        id: 'cake',
                        name: 'Olive oil citrus cake',
                        detail: 'By the slice. Candied peel.',
                        price: 5.5,
                        image: asset('cake.jpg'),
                        alt: 'Slice of citrus cake',
                    },
                    {
                        id: 'bread',
                        name: 'Country sourdough loaf',
                        detail: 'Take-home. Bake days Tue–Sat.',
                        price: 6.5,
                        image: asset('bread.jpg'),
                        alt: 'Rustic sourdough loaf',
                    },
                    {
                        id: 'pastries-box',
                        name: 'Mixed pastry box (6)',
                        detail: 'Chef’s pick — croissants, buns, cookies.',
                        price: 22.0,
                        image: asset('pastries.jpg'),
                        alt: 'Assorted pastries in a box',
                    },
                ],
            },
        ],
        builder: {
            eyebrow: 'Pre-order',
            title: 'Build your breakfast',
            lede: 'Pick a pastry, a drink, and any extras. Your receipt updates live — choose a pickup time and we’ll have it ready.',
            pastries: [
                { id: 'b-croissant', name: 'Butter croissant', price: 3.6, image: asset('croissant.jpg'), alt: 'Butter croissant' },
                { id: 'b-pain', name: 'Pain au chocolat', price: 3.9, image: asset('pain-chocolat.jpg'), alt: 'Pain au chocolat' },
                { id: 'b-cinnamon', name: 'Cinnamon bun', price: 4.8, image: asset('cinnamon.jpg'), alt: 'Cinnamon bun' },
                { id: 'b-scone', name: 'Berry scone', price: 4.2, image: asset('scone.jpg'), alt: 'Berry scone' },
                { id: 'b-muffin', name: 'Banana muffin', price: 3.8, image: asset('muffin.jpg'), alt: 'Banana muffin' },
            ],
            drinks: [
                { id: 'b-flat', name: 'Flat white', price: 4.2, image: asset('flatwhite.jpg'), alt: 'Flat white' },
                { id: 'b-latte', name: 'Café latte', price: 4.5, image: asset('latte.jpg'), alt: 'Latte' },
                { id: 'b-capp', name: 'Cappuccino', price: 4.0, image: asset('cappuccino.jpg'), alt: 'Cappuccino' },
                { id: 'b-filter', name: 'Batch brew', price: 3.5, image: asset('coffee-pour.jpg'), alt: 'Poured filter coffee' },
                { id: 'b-oj', name: 'Orange juice', price: 4.8, image: asset('orange-juice.jpg'), alt: 'Orange juice' },
            ],
            extras: [
                { id: 'x-butter', name: 'Extra butter', price: 0.8, image: asset('butter.jpg'), alt: 'Cultured butter' },
                { id: 'x-jam', name: 'House jam', price: 1.2, image: asset('jam.jpg'), alt: 'Jar of house jam' },
                { id: 'x-oat', name: 'Oat milk', price: 0.6, image: asset('oatmilk.jpg'), alt: 'Oat milk carton pour' },
                { id: 'x-honey', name: 'Honey drizzle', price: 0.9, image: asset('honey.jpg'), alt: 'Honey jar' },
                { id: 'x-cookie', name: 'Add a cookie', price: 3.4, image: asset('cookie.jpg'), alt: 'Chocolate cookie' },
            ],
            pickupSlots: ['07:45', '08:15', '08:45', '09:15', '09:45', '10:15', '10:45', '11:15', '11:45', '12:15'],
        },
        cateringNote: {
            title: 'Feeding a table?',
            body: 'Pastry boxes, coffee urns, and breakfast boards for offices and gatherings — from 8 people up.',
            cta: 'Request catering',
        },
    },

    about: {
        eyebrow: 'Our story',
        title: 'Started with a mixer, a rented deck oven, and a stubborn love of butter.',
        lede: 'Butter & Bean is run by a baker and a barista who wanted one counter where both crafts get equal respect.',
        heroImage: asset('about-hero.jpg'),
        heroAlt: 'Baker shaping dough in a sunlit kitchen',
        chapters: [
            {
                title: 'The bake',
                body: 'Laminated dough rests overnight. Bread starts before dawn. We mill some of our flour and buy the rest from a mill an hour away. Nothing arrives frozen.',
                image: asset('baker.jpg'),
                alt: 'Hands shaping bread dough',
            },
            {
                title: 'The bean',
                body: 'We roast with a small Utrecht partner and dial in every milk drink daily. Espresso is short and sweet; filter is bright. Ask what’s in the hopper — we’ll tell you the farm.',
                image: asset('coffee-pour.jpg'),
                alt: 'Coffee being poured into a cup',
            },
            {
                title: 'The room',
                body: 'Cream walls, maple counters, a little tomato-red on the stools. Bring a laptop or a neighbour — we keep the music low and the butter dish full.',
                image: asset('interior.jpg'),
                alt: 'Café seating with warm light',
            },
        ],
        team: {
            eyebrow: 'Behind the counter',
            title: 'The people who make the smell of the place.',
            members: [
                {
                    name: 'Nora Vermeer',
                    role: 'Head baker',
                    bio: 'Trained in Paris, obsessed with butter temperature. Opens the oven at 5:10.',
                    image: asset('baker.jpg'),
                    alt: 'Baker Nora at work',
                },
                {
                    name: 'Samir El-Hassan',
                    role: 'Head of coffee',
                    bio: 'Former roastery cupper. Will talk extraction if you let him.',
                    image: asset('espresso.jpg'),
                    alt: 'Espresso pulled by Samir',
                },
                {
                    name: 'Floor Bakker',
                    role: 'Floor & hospitality',
                    bio: 'Knows regulars by drink order. Keeps the loyalty stamps honest.',
                    image: asset('team.jpg'),
                    alt: 'Floor smiling in the café kitchen',
                },
            ],
        },
        values: [
            { title: 'Bake daily', body: 'If it isn’t fresh, it isn’t on the counter.' },
            { title: 'Source close', body: 'Dairy, eggs, and flour from Dutch producers we can visit.' },
            { title: 'Waste less', body: 'Day-old loaves become panzanella or breadcrumbs — never the bin first.' },
        ],
    },

    catering: {
        eyebrow: 'Catering & events',
        title: 'Breakfast boards, pastry boxes, and coffee that travels well.',
        lede: 'From desk-side morning meetings to weekend gatherings — we pack for beauty and temperature.',
        heroImage: asset('catering-hero.jpg'),
        heroAlt: 'Beautifully plated food for a shared table',
        packages: [
            {
                name: 'Pastry box',
                people: '8–12 people',
                price: 48,
                detail: 'A mixed dozen of croissants, buns, and cookies with napkins and a little jam pot.',
                image: asset('pastries.jpg'),
                alt: 'Assorted pastries ready for catering',
            },
            {
                name: 'Breakfast board',
                people: '10–14 people',
                price: 95,
                detail: 'Sourdough, soft cheese, jam, fruit, boiled eggs, and mini pastries on a reusable board.',
                image: asset('catering.jpg'),
                alt: 'Catered breakfast spread',
            },
            {
                name: 'Coffee urn + cups',
                people: '12–20 cups',
                price: 55,
                detail: 'Batch brew or drip urn, oat and dairy on the side, sugar, stirrers, compostable cups.',
                image: asset('coffee-pour.jpg'),
                alt: 'Coffee service for a group',
            },
            {
                name: 'Full morning set',
                people: '15–20 people',
                price: 185,
                detail: 'Board + pastry box + coffee urn. Delivery in Utrecht centre included before 9:30.',
                image: asset('bakery-shelf.jpg'),
                alt: 'Bakery shelves stocked for an order',
            },
        ],
        addons: [
            { name: 'Fresh juice carafes (1L)', price: 12 },
            { name: 'Seasonal fruit bowls', price: 28 },
            { name: 'Gluten-free pastry swap (6)', price: 18 },
            { name: 'Branded stickers on boxes', price: 8 },
        ],
        faq: [
            {
                q: 'How far ahead should we order?',
                a: 'Three working days for most packages. Same-week pastry boxes are often possible if you message before noon.',
            },
            {
                q: 'Do you deliver?',
                a: 'Yes within Utrecht centre for orders over €80. Pickup from Twijnstraat is always free.',
            },
            {
                q: 'Can you handle dietary needs?',
                a: 'We label nuts, dairy, gluten and eggs clearly. Vegan and gluten-free options are available with notice.',
            },
            {
                q: 'What about weekends?',
                a: 'Saturday delivery until 11:00. Sunday is pickup-only for catering.',
            },
        ],
        formTitle: 'Request a catering quote',
        formLede: 'Tell us the date, headcount, and what you’d like on the table. We’ll reply within one working day.',
    },

    contact: {
        eyebrow: 'Visit us',
        title: 'Find us on Twijnstraat — butter in the air by 7:30.',
        lede: 'Walk-ins welcome. Pre-orders skip the queue. Questions about catering, allergies, or private hire? Write below.',
        heroImage: asset('contact-hero.jpg'),
        heroAlt: 'Coffee beans and cup in warm café light',
        mapNote: 'Two minutes from the tip of Twijnstraat, opposite the flower stall. Bike racks out front.',
        formTitle: 'Send a note',
        formLede: 'Bookings for tables of 6+, catering questions, or just to say hello.',
        subjects: ['General question', 'Table for 6+', 'Catering', 'Private hire', 'Press / collaboration'],
    },

    ticker: [
        'Brown-butter cinnamon buns — just out',
        'Batch brew: Ethiopia Guji',
        'Sourdough loaves cooling on rack 2',
        'Berry scones with whipped butter',
        'Pain au chocolat — second bake at 10:30',
        'Soft scrambled until 11:30',
    ],

    footer: {
        note: 'Baked and brewed on Twijnstraat, Utrecht.',
        legal: '© Butter & Bean. All rights reserved.',
    },
};

export function formatEur(value) {
    return new Intl.NumberFormat('nl-NL', {
        style: 'currency',
        currency: 'EUR',
    }).format(value);
}

export function isOpenNow(date = new Date()) {
    const day = date.getDay(); // 0 Sun
    const hours = date.getHours() + date.getMinutes() / 60;
    const { openHours } = content;
    let window;
    if (day === 0) window = openHours.sunday;
    else if (day === 6) window = openHours.saturday;
    else window = openHours.weekdays;
    return hours >= window.open && hours < window.close;
}
