/**
 * One entry per template. The gallery and /templates/{slug} both read this list.
 * To add a template: create a folder with index.jsx, content.js, and styles.css,
 * then append an entry here. The folder's index.jsx must default-export the page.
 */
export const templates = [
    {
        slug: 'clara',
        name: 'Clara',
        blurb: 'Modern dental clinic. Smile Studio with before/after, whitening shade guide, and treatment finder.',
        previewColor: '#EEF6FB',
        load: () => import('./clara'),
    },
    {
        slug: 'butter-bean',
        name: 'Butter & Bean',
        blurb: 'Specialty café & bakery. Cursor-follow menu, breakfast builder receipt, loyalty stamps, fresh ticker.',
        previewColor: '#FFF8EC',
        load: () => import('./butter-bean'),
    },
    {
        slug: 'lumen',
        name: 'Lumen',
        blurb: 'Monochrome editorial photographer portfolio. Darkroom develops, film-strip reel, contact-sheet lightbox.',
        previewColor: '#FAFAFA',
        load: () => import('./lumen'),
    },
    {
        slug: 'bloom',
        name: 'Bloom',
        blurb: 'Soft glossy jelly luxury nail atelier. Live Nail Art Builder on tip swatches.',
        previewColor: '#FFF6F1',
        load: () => import('./bloom'),
    },
    {
        slug: 'stille',
        name: 'Stille',
        blurb: 'Calm psychologist practice. Breathing circle, inner weather, dawn-to-daylight scroll.',
        previewColor: '#F4EFE8',
        load: () => import('./stille'),
    },
    {
        slug: 'brass-blade',
        name: 'Brass & Blade',
        blurb: 'Dark vintage-modern barbershop. Find-your-cut picker, before/after slider, brass ticket booking.',
        previewColor: '#0E0E0E',
        load: () => import('./brass-blade'),
    },
    {
        slug: 'sol',
        name: 'Sól',
        blurb: 'Yoga & pilates studio. Sun-path scroll, sunrise-to-moon timetable, warm earthy minimalism.',
        previewColor: '#FBF5EC',
        load: () => import('./sol'),
    },
    {
        slug: 'maison-olive',
        name: 'Maison Olive',
        blurb: 'Warm bistro serif on cream paper. A neighbourhood table.',
        previewColor: '#f6efe6',
        load: () => import('./maison-olive'),
    },
    {
        slug: 'nightshift',
        name: 'Nightshift',
        blurb: 'After-dark auto atelier. Signal yellow on midnight black.',
        previewColor: '#0b0b0c',
        load: () => import('./nightshift'),
    },
    {
        slug: 'inkwell',
        name: 'Inkwell',
        blurb: 'Dark artistic tattoo studio. Ink-wipe reveals, flash-sheet stickers, placement picker, style-filtered portfolios.',
        previewColor: '#0C0C0C',
        load: () => import('./inkwell'),
    },
    {
        slug: 'pixie',
        name: 'Pixie',
        blurb: 'Kids’ development centre & language school. Blob program cards, age filter, collect-stars trial game.',
        previewColor: '#FFFDF7',
        load: () => import('./pixie'),
    },
    {
        slug: 'eclat',
        name: 'Éclat',
        blurb: 'Quiet luxury aesthetic clinic. Skin Ritual quiz, cursor light on textures, mask hero, before/after gallery.',
        previewColor: '#F1E7DA',
        load: () => import('./eclat'),
    },
    {
        slug: 'wagz',
        name: 'Wagz',
        blurb: 'Fresh pet grooming salon. Live price calculator, wash-cycle bubbles, before/after sliders, temperament booking.',
        previewColor: '#FFFCF5',
        load: () => import('./wagz'),
    },
    {
        slug: 'slab',
        name: 'Slab',
        blurb: 'Brutalist-minimal interior architecture. Hotspot project showcase, cursor-follow index, before/after material case studies.',
        previewColor: '#D9D7D2',
        load: () => import('./slab'),
    },
    {
        slug: 'meridian',
        name: 'Meridian',
        blurb: 'Authoritative law boutique. Case-file folders, redacted reveals, verdict stamps, and a four-step case triage.',
        previewColor: '#F7F4EE',
        load: () => import('./meridian'),
    },
    {
        slug: 'skela',
        name: 'Skela',
        blurb: 'Premium Dutch gevelmontage. Panel-grid hero, scroll-driven process, accordion services, offerte flow.',
        previewColor: '#F2F4F5',
        load: () => import('./skela'),
    },
];

export function findTemplate(slug) {
    return templates.find((template) => template.slug === slug) ?? null;
}
