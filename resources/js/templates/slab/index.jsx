import { Head } from '@inertiajs/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import GridTransition from './components/GridTransition';
import Home from './pages/Home';
import Services from './pages/Services';
import Studio from './pages/Studio';
import Projects from './pages/Projects';
import Project from './pages/Project';
import Brief from './pages/Brief';
import { content } from './content';
import './styles.css';

const FONT_HREF =
    'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400;100..125,500;100..125,600;100..125,700&family=IBM+Plex+Mono:wght@400;500;600&display=swap';

const CASE_SLUGS = Object.keys(content.caseStudies);

const ROUTES = {
    '/': Home,
    '/services': Services,
    '/studio': Studio,
    '/projects': Projects,
    '/brief': Brief,
};

function parseHash() {
    const raw = window.location.hash.replace(/^#/, '') || '/';
    const [pathPart] = raw.split('?');
    let path = pathPart || '/';
    if (!path.startsWith('/')) path = `/${path}`;
    if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);

    const projectMatch = path.match(/^\/projects\/([a-z0-9-]+)$/);
    if (projectMatch && CASE_SLUGS.includes(projectMatch[1])) {
        return { path: '/project', slug: projectMatch[1], navPath: '/projects' };
    }

    if (ROUTES[path]) {
        return { path, slug: undefined, navPath: path };
    }

    return { path: '/', slug: undefined, navPath: '/' };
}

export default function SlabTemplate() {
    const [route, setRoute] = useState(() =>
        typeof window !== 'undefined'
            ? parseHash()
            : { path: '/', slug: undefined, navPath: '/' },
    );
    const [menuOpen, setMenuOpen] = useState(false);
    const [pageKey, setPageKey] = useState(0);
    const [transitioning, setTransitioning] = useState(false);

    const navigate = useCallback((path, options = {}) => {
        const nextPath = path || '/';
        const hash = `#${nextPath === '/' ? '/' : nextPath}`;
        const reduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const apply = () => {
            if (window.location.hash !== hash) {
                window.location.hash = hash;
            } else {
                setRoute(parseHash());
                setPageKey((k) => k + 1);
            }
            setMenuOpen(false);
            window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
        };

        if (reduced || options.instant) {
            apply();
            return;
        }

        setTransitioning(true);
        window.setTimeout(() => {
            apply();
            window.setTimeout(() => setTransitioning(false), 420);
        }, 280);
    }, []);

    useEffect(() => {
        const onHash = () => {
            setRoute(parseHash());
            setPageKey((k) => k + 1);
            setMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'auto' });
        };
        window.addEventListener('hashchange', onHash);
        if (!window.location.hash) {
            window.location.replace('#/');
        } else {
            onHash();
        }
        return () => window.removeEventListener('hashchange', onHash);
    }, []);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [menuOpen]);

    useEffect(() => {
        const onResize = () => {
            if (window.innerWidth >= 960) setMenuOpen(false);
        };
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    const Page = route.path === '/project' ? Project : ROUTES[route.path] || Home;

    const pageTitle = useMemo(() => {
        if (route.path === '/project' && route.slug) {
            const study = content.caseStudies[route.slug];
            return study ? `${content.mark} · ${study.title}` : content.mark;
        }
        const item = content.nav.find((n) => n.path === route.navPath);
        return item ? `${content.mark} · ${item.label}` : content.mark;
    }, [route]);

    return (
        <>
            <Head>
                <title>{pageTitle}</title>
                <meta
                    head-key="tpl-slab-desc"
                    name="description"
                    content="Slab is an Amsterdam interior architecture studio. Brutalist-minimal residential and workplace design — concrete, timber, steel, measured to the millimetre."
                />
                <meta head-key="tpl-slab-og" property="og:title" content={pageTitle} />
                <meta
                    head-key="tpl-slab-ogd"
                    property="og:description"
                    content="Spaces built on evidence. Interior architecture by Slab Studio, Amsterdam."
                />
                <link head-key="tpl-slab-preconnect" rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    head-key="tpl-slab-gstatic"
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin=""
                />
                <link head-key="tpl-slab-font" rel="stylesheet" href={FONT_HREF} />
                <link head-key="tpl-slab-icon" rel="icon" href="/favicon.ico" />
            </Head>

            <div className="tpl-slab">
                <div className="tpl-slab-grid-bg" aria-hidden />
                <GridTransition active={transitioning} />
                <div className="tpl-slab-shell">
                    <a href="#slab-main" className="tpl-slab-skip">
                        Skip to content
                    </a>
                    <Header
                        path={route.navPath}
                        onNavigate={navigate}
                        menuOpen={menuOpen}
                        setMenuOpen={setMenuOpen}
                    />
                    <main id="slab-main" className="tpl-slab-main">
                        <Page
                            key={`${route.path}-${route.slug || 'default'}-${pageKey}`}
                            onNavigate={navigate}
                            slug={route.slug}
                        />
                    </main>
                    <Footer onNavigate={navigate} />
                </div>
            </div>
        </>
    );
}
