/**
 * One entry per template. The gallery and /templates/{slug} both read this list.
 * To add a template: create a folder with index.jsx, content.js, and styles.css,
 * then append an entry here. The folder's index.jsx must default-export the page.
 */
export const templates = [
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
];

export function findTemplate(slug) {
    return templates.find((template) => template.slug === slug) ?? null;
}
