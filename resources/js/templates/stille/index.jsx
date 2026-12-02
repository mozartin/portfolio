import { Head } from '@inertiajs/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import HowTherapyWorks from './pages/HowTherapyWorks';
import Book from './pages/Book';
import { content } from './content';
import './styles.css';

const FONT_HREF =
    'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Instrument+Sans:wght@400;500;600&display=swap';

const ROUTES = {
    '/': Home,
    '/services': Services,
    '/about': About,
    '/how-therapy-works': HowTherapyWorks,
    '/book': Book,
};

function parseHash() {
    const raw = window.location.hash.replace(/^#/, '') || '/';
    const [pathPart] = raw.split('?');
    let path = pathPart || '/';
    if (!path.startsWith('/')) path = `/${path}`;
    if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
    return ROUTES[path] ? path : '/';
}

function mixSky(weatherSky, scrollT) {
    // Dawn tones near top → calm daylight further down; weather soft-blends when set.
    const dawn = ['#f2e6d8', '#e8dcc8', '#f4efe8'];
    const day = ['#e8efe4', '#f0ebe3', '#f7f4ee'];
    const lerp = (a, b, t) => {
        const ah = a.replace('#', '').match(/\w\w/g).map((x) => parseInt(x, 16));
        const bh = b.replace('#', '').match(/\w\w/g).map((x) => parseInt(x, 16));
        const ch = ah.map((v, i) => Math.round(v + (bh[i] - v) * t));
        return `#${ch.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
    };
    const base = dawn.map((c, i) => lerp(c, day[i], scrollT));
    if (!weatherSky) return base;
    return base.map((c, i) => lerp(c, weatherSky[i], 0.55));
}

export default function StilleTemplate() {
    const [path, setPath] = useState(() =>
        typeof window !== 'undefined' ? parseHash() : '/',
    );
    const [menuOpen, setMenuOpen] = useState(false);
    const [pageKey, setPageKey] = useState(0);
    const [weatherSky, setWeatherSky] = useState(null);
    const [skyVars, setSkyVars] = useState({
        '--sky-1': '#f2e6d8',
        '--sky-2': '#e8efe4',
        '--sky-3': '#f4efe8',
    });

    const navigate = useCallback((nextPath) => {
        const target = nextPath || '/';
        const hash = `#${target === '/' ? '/' : target}`;
        if (window.location.hash !== hash) {
            window.location.hash = hash;
        } else {
            setPath(target);
            setPageKey((k) => k + 1);
        }
        setMenuOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    useEffect(() => {
        const onHash = () => {
            setPath(parseHash());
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
        const onScroll = () => {
            const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            const t = Math.min(1, Math.max(0, window.scrollY / max));
            const mixed = mixSky(weatherSky, t);
            setSkyVars({
                '--sky-1': mixed[0],
                '--sky-2': mixed[1],
                '--sky-3': mixed[2],
            });
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [weatherSky]);

    const Page = ROUTES[path] || Home;

    const pageTitle = useMemo(() => {
        const item = content.nav.find((n) => n.path === path);
        return item ? `${content.mark} · ${item.label}` : content.mark;
    }, [path]);

    return (
        <>
            <Head>
                <title>{pageTitle}</title>
                <meta
                    head-key="tpl-stille-desc"
                    name="description"
                    content="Stille is a calm psychological practice in Amsterdam — therapy for anxiety, relationships, burnout, and self-esteem, with thoughtful booking."
                />
                <meta head-key="tpl-stille-og" property="og:title" content={pageTitle} />
                <meta
                    head-key="tpl-stille-ogd"
                    property="og:description"
                    content="A quiet room for careful psychological work. Book individual or couples sessions, online or on Keizersgracht."
                />
                <link head-key="tpl-stille-preconnect" rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    head-key="tpl-stille-gstatic"
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin=""
                />
                <link head-key="tpl-stille-font" rel="stylesheet" href={FONT_HREF} />
                <link head-key="tpl-stille-icon" rel="icon" href="/favicon.ico" />
            </Head>

            <div className="tpl-stille">
                <div className="tpl-stille-sky" style={skyVars} aria-hidden />
                <div className="tpl-stille-blobs" aria-hidden>
                    <span className="tpl-stille-blob tpl-stille-blob-a" />
                    <span className="tpl-stille-blob tpl-stille-blob-b" />
                    <span className="tpl-stille-blob tpl-stille-blob-c" />
                </div>

                <div className="tpl-stille-shell">
                    <a href="#stille-main" className="tpl-stille-skip">
                        Skip to content
                    </a>
                    <Header
                        path={path}
                        onNavigate={navigate}
                        menuOpen={menuOpen}
                        setMenuOpen={setMenuOpen}
                    />
                    <main id="stille-main" className="tpl-stille-main">
                        <Page
                            key={`${path}-${pageKey}`}
                            onNavigate={navigate}
                            onWeatherSelect={(item) => setWeatherSky(item.sky)}
                        />
                    </main>
                    <Footer onNavigate={navigate} />
                </div>
            </div>
        </>
    );
}
