import { Head } from '@inertiajs/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import SunPath from './components/SunPath';
import Home from './pages/Home';
import Pricing from './pages/Pricing';
import Teachers from './pages/Teachers';
import Schedule from './pages/Schedule';
import Book from './pages/Book';
import { content } from './content';
import './styles.css';

const FONT_HREF =
    'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=DM+Serif+Display:ital@0;1&display=swap';

const ROUTES = {
    '/': Home,
    '/pricing': Pricing,
    '/teachers': Teachers,
    '/schedule': Schedule,
    '/book': Book,
};

function parseHash() {
    const raw = window.location.hash.replace(/^#/, '') || '/';
    const [pathPart, queryPart = ''] = raw.split('?');
    let path = pathPart || '/';
    if (!path.startsWith('/')) path = `/${path}`;
    if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);

    const params = new URLSearchParams(queryPart);
    return {
        path: ROUTES[path] ? path : '/',
        classId: params.get('classId') || undefined,
    };
}

function lerpChannel(a, b, t) {
    return Math.round(a + (b - a) * t);
}

function hexToRgb(hex) {
    const h = hex.replace('#', '');
    return [
        parseInt(h.slice(0, 2), 16),
        parseInt(h.slice(2, 4), 16),
        parseInt(h.slice(4, 6), 16),
    ];
}

function lerpHex(a, b, t) {
    const A = hexToRgb(a);
    const B = hexToRgb(b);
    const rgb = A.map((v, i) => lerpChannel(v, B[i], t));
    return `#${rgb.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

/**
 * Quiet day arc: soft sunrise peach → midday cream → warm late-day blush.
 * Stays light end-to-end so body text always keeps contrast.
 */
function skyFromProgress(t) {
    const dawn = ['#f6e4d0', '#fbf5ec', '#f3eadc'];
    const noon = ['#f3eadc', '#fbf5ec', '#f0ebe2'];
    const dusk = ['#f0dcc8', '#f7efe4', '#ebe4d6'];

    if (t < 0.5) {
        const u = t / 0.5;
        return dawn.map((c, i) => lerpHex(c, noon[i], u));
    }
    const u = (t - 0.5) / 0.5;
    return noon.map((c, i) => lerpHex(c, dusk[i], Math.min(1, u)));
}

export default function SolTemplate() {
    const [route, setRoute] = useState(() =>
        typeof window !== 'undefined' ? parseHash() : { path: '/', classId: undefined },
    );
    const [menuOpen, setMenuOpen] = useState(false);
    const [pageKey, setPageKey] = useState(0);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [skyVars, setSkyVars] = useState({
        '--sky-1': '#f6e4d0',
        '--sky-2': '#fbf5ec',
        '--sky-3': '#f3eadc',
    });

    const navigate = useCallback((path, options = {}) => {
        const nextPath = path || '/';
        const params = new URLSearchParams();
        if (options.classId) params.set('classId', options.classId);
        const query = params.toString();
        const hash = `#${nextPath === '/' ? '/' : nextPath}${query ? `?${query}` : ''}`;
        if (window.location.hash !== hash) {
            window.location.hash = hash;
        } else {
            setRoute({ path: nextPath, classId: options.classId });
            setPageKey((k) => k + 1);
        }
        setMenuOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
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
        let frame = 0;
        const onScroll = () => {
            if (frame) return;
            frame = window.requestAnimationFrame(() => {
                frame = 0;
                const max = Math.max(
                    1,
                    document.documentElement.scrollHeight - window.innerHeight,
                );
                const t = Math.min(1, Math.max(0, window.scrollY / max));
                setScrollProgress(t);
                const mixed = skyFromProgress(t);
                setSkyVars({
                    '--sky-1': mixed[0],
                    '--sky-2': mixed[1],
                    '--sky-3': mixed[2],
                });
            });
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (frame) window.cancelAnimationFrame(frame);
        };
    }, [route.path, pageKey]);

    // Soft parallax on home hero media
    useEffect(() => {
        const reduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced || route.path !== '/') return undefined;

        const onScroll = () => {
            const img = document.querySelector('.tpl-sol-home-hero-media img');
            if (!img) return;
            const y = Math.min(48, window.scrollY * 0.14);
            img.style.transform = `scale(1.06) translate3d(0, ${y}px, 0)`;
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [route.path, pageKey]);

    const Page = ROUTES[route.path] || Home;

    const pageTitle = useMemo(() => {
        const item = content.nav.find((n) => n.path === route.path);
        return item ? `${content.mark} · ${item.label}` : content.mark;
    }, [route.path]);

    return (
        <>
            <Head>
                <title>{pageTitle}</title>
                <meta
                    head-key="tpl-sol-desc"
                    name="description"
                    content="Sól is a yoga and pilates studio in Lisbon — sunrise to moonlight classes, thoughtful teachers, and a warm earthy room."
                />
                <meta head-key="tpl-sol-og" property="og:title" content={pageTitle} />
                <meta
                    head-key="tpl-sol-ogd"
                    property="og:description"
                    content="Move with the light. Yoga and pilates timed to the arc of the day in Santos, Lisbon."
                />
                <link head-key="tpl-sol-preconnect" rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    head-key="tpl-sol-gstatic"
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin=""
                />
                <link head-key="tpl-sol-font" rel="stylesheet" href={FONT_HREF} />
                <link head-key="tpl-sol-icon" rel="icon" href="/favicon.ico" />
            </Head>

            <div className="tpl-sol">
                <div className="tpl-sol-sky" style={skyVars} aria-hidden />
                <div className="tpl-sol-grain" aria-hidden />
                <SunPath progress={scrollProgress} />

                <div className="tpl-sol-shell">
                    <a href="#sol-main" className="tpl-sol-skip">
                        Skip to content
                    </a>
                    <Header
                        path={route.path}
                        onNavigate={navigate}
                        menuOpen={menuOpen}
                        setMenuOpen={setMenuOpen}
                    />
                    <main id="sol-main" className="tpl-sol-main">
                        <Page
                            key={`${route.path}-${route.classId || 'default'}-${pageKey}`}
                            onNavigate={navigate}
                            presetClassId={route.classId}
                        />
                    </main>
                    <Footer onNavigate={navigate} />
                </div>
            </div>
        </>
    );
}
