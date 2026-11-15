<?php

$siteName = env('APP_NAME', 'Olena Beliavska');
// Large logo card (1200×630). Title/description come from meta text - not baked into the image.
// Versioned filename (no ?v=) - Telegram often fails on query strings in og:image.
$defaultImage = '/images/og-card-v3.jpg';
$defaultDescription = 'Web developer Olena Beliavska - designing and building modern, memorable websites. Design · Code · Experience.';

return [
    'site_name' => $siteName,
    'image_version' => null,
    'image_width' => 1200,
    'image_height' => 630,
    // Large preview for Facebook / LinkedIn / WhatsApp / X.
    'twitter_card' => 'summary_large_image',
    'default' => [
        'title' => $siteName.' · Web Developer',
        'description' => $defaultDescription,
        'image' => $defaultImage,
    ],
    'pages' => [
        'home' => [
            'title' => $siteName.' · Web Developer',
            'description' => 'From idea to a website worth remembering. Olena Beliavska designs and builds modern, responsive websites - Design · Code · Experience.',
            'image' => $defaultImage,
            'priority' => '1.0',
            'changefreq' => 'weekly',
        ],
        'about' => [
            'title' => 'About · '.$siteName,
            'description' => 'Full-stack web developer Olena Beliavska - building modern, responsive websites and web apps from concept and design through to code and deployment.',
            'image' => $defaultImage,
            'priority' => '0.8',
            'changefreq' => 'monthly',
        ],
        'services' => [
            'title' => 'Services · '.$siteName,
            'description' => 'Websites built from a clear base, optional modules, and a monthly hosting subscription - estimate your project and get in touch.',
            'image' => $defaultImage,
            'priority' => '0.8',
            'changefreq' => 'monthly',
        ],
        'contact' => [
            'title' => 'Contact · '.$siteName,
            'description' => 'Have a project in mind? Get in touch with Olena Beliavska to talk about your next website or web application.',
            'image' => $defaultImage,
            'priority' => '0.6',
            'changefreq' => 'yearly',
        ],
        'templates' => [
            'title' => 'Templates · '.$siteName,
            'description' => 'Starting points for a client site. Each template keeps its own type, color, and layout.',
            'image' => $defaultImage,
            'priority' => '0.7',
            'changefreq' => 'monthly',
        ],
        'showcase' => [
            'title' => 'Work · '.$siteName,
            'description' => 'Selected projects by Olena Beliavska - client sites and full-stack web apps designed and built from the ground up.',
            'image' => $defaultImage,
            'priority' => '0.9',
            'changefreq' => 'weekly',
        ],
        'showcase.freelancehub' => [
            'title' => 'FreelanceHub · Case Study · '.$siteName,
            'description' => 'A freelance marketplace built with React and Laravel - browse jobs, send proposals, and manage work with role-based dashboards.',
            'image' => $defaultImage,
            'priority' => '0.7',
            'changefreq' => 'monthly',
        ],
        'showcase.poprock' => [
            'title' => 'Pop/Rock Avenue · Case Study · '.$siteName,
            'description' => 'A high-energy booking site for an 8-piece cover band - dark neon UI, multilingual content, and clear calls to check availability.',
            'image' => $defaultImage,
            'priority' => '0.7',
            'changefreq' => 'monthly',
        ],
        'showcase.beautymango' => [
            'title' => 'Beauty Mango · Case Study · '.$siteName,
            'description' => 'A premium multilingual site for a Rotterdam laser studio - editorial brand UI, Filament CMS, Altegio booking, and an OpenAI Ask assistant.',
            'image' => '/images/showcase/beautymango-hero.jpg',
            'priority' => '0.7',
            'changefreq' => 'monthly',
        ],
        'showcase.pampam' => [
            'title' => 'PamPam Workshop · Case Study · '.$siteName,
            'description' => 'An artisan storefront for hand-carved wooden jewelry - light and dark themes, faceted shop filters, Filament CMS, and Etsy-integrated checkout.',
            'image' => '/images/showcase/pampam-hero-light.jpg',
            'priority' => '0.7',
            'changefreq' => 'monthly',
        ],
    ],
];


