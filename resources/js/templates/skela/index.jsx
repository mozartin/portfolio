import { Head } from '@inertiajs/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import GridTransition from './components/GridTransition';
import Home from './pages/Home';
import Diensten from './pages/Diensten';
import Service from './pages/Service';
import Projecten from './pages/Projecten';
import Project from './pages/Project';
import OverOns from './pages/OverOns';
import Contact from './pages/Contact';
import Offerte from './pages/Offerte';
import { content, getService, getProject } from './content';
import './styles.css';

const FONT_HREF =
    'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Syne:wght@600;700;800&display=swap';

const SERVICE_SLUGS = content.services.map((s) => s.slug);
const PROJECT_SLUGS = content.projects.map((p) => p.slug);

const ROUTES = {
    '/': Home,
    '/diensten': Diensten,
    '/projecten': Projecten,
    '/over-ons': OverOns,
    '/contact': Contact,
    '/offerte': Offerte,
};

function parseHash() {
    const raw = window.location.hash.replace(/^#/, '') || '/';
    const [pathPart] = raw.split('?');
    let path = pathPart || '/';
    if (!path.startsWith('/')) path = `/${path}`;
    if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);

    const serviceMatch = path.match(/^\/diensten\/([a-z0-9-]+)$/);
    if (serviceMatch && SERVICE_SLUGS.includes(serviceMatch[1])) {
        return {
            path: '/service',
            slug: serviceMatch[1],
            navPath: '/diensten',
        };
    }

    const projectMatch = path.match(/^\/projecten\/([a-z0-9-]+)$/);
    if (projectMatch && PROJECT_SLUGS.includes(projectMatch[1])) {
        return {
            path: '/project',
            slug: projectMatch[1],
            navPath: '/projecten',
        };
    }

    if (ROUTES[path]) {
        return { path, slug: undefined, navPath: path };
    }

    return { path: '/', slug: undefined, navPath: '/' };
}

export default function SkelaTemplate() {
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

    useEffect(() => {
        document.documentElement.lang = 'nl';
    }, []);

    const service = route.path === '/service' ? getService(route.slug) : null;
    const project = route.path === '/project' ? getProject(route.slug) : null;

    let Page = ROUTES[route.path] || Home;
    if (route.path === '/service') Page = Service;
    if (route.path === '/project') Page = Project;

    const pageTitle = useMemo(() => {
        if (service) return `${content.mark} · ${service.name}`;
        if (project) return `${content.mark} · ${project.title}`;
        const item = content.nav.find((n) => n.path === route.navPath);
        if (route.path === '/offerte') return `${content.mark} · Offerte aanvragen`;
        return item ? `${content.mark} · ${item.label}` : content.meta.title;
    }, [route, service, project]);

    const description = useMemo(() => {
        if (service) return service.summary;
        if (project) return project.summary;
        return content.meta.description;
    }, [service, project]);

    return (
        <>
            <Head>
                <html lang="nl" />
                <title>{pageTitle}</title>
                <meta head-key="tpl-skela-desc" name="description" content={description} />
                <meta head-key="tpl-skela-og" property="og:title" content={pageTitle} />
                <meta
                    head-key="tpl-skela-ogd"
                    property="og:description"
                    content={content.meta.ogDescription}
                />
                <meta head-key="tpl-skela-ogl" property="og:locale" content="nl_NL" />
                <meta head-key="tpl-skela-ogt" property="og:type" content="website" />
                <link head-key="tpl-skela-preconnect" rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    head-key="tpl-skela-gstatic"
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin=""
                />
                <link head-key="tpl-skela-font" rel="stylesheet" href={FONT_HREF} />
                <link head-key="tpl-skela-icon" rel="icon" href="/favicon.ico" />
            </Head>

            <div className="tpl-skela">
                <GridTransition active={transitioning} />
                <div className="tpl-skela-shell">
                    <a href="#skela-main" className="tpl-skela-skip">
                        Ga naar inhoud
                    </a>
                    <Header
                        path={route.navPath}
                        serviceSlug={route.path === '/service' ? route.slug : undefined}
                        onNavigate={navigate}
                        menuOpen={menuOpen}
                        setMenuOpen={setMenuOpen}
                        tone={route.path === '/contact' ? 'light' : 'dark'}
                    />
                    <main id="skela-main" className="tpl-skela-main">
                        <Page
                            key={`${route.path}-${route.slug || 'default'}-${pageKey}`}
                            onNavigate={navigate}
                            slug={route.slug}
                            service={service}
                        />
                    </main>
                    <Footer onNavigate={navigate} />
                </div>
            </div>
        </>
    );
}
