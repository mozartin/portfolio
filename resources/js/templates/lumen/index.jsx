import { Head } from '@inertiajs/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Home from './pages/Home';
import Packages from './pages/Packages';
import About from './pages/About';
import Series from './pages/Series';
import Inquiry from './pages/Inquiry';
import { content } from './content';
import './styles.css';

const FONT_HREF =
    'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,700;1,6..96,700&family=Inter:wght@400;500;600&display=swap';

const ROUTES = {
    '/': Home,
    '/packages': Packages,
    '/about': About,
    '/series': Series,
    '/inquiry': Inquiry,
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
        series: params.get('series') || undefined,
    };
}

export default function LumenTemplate() {
    const [route, setRoute] = useState(() =>
        typeof window !== 'undefined' ? parseHash() : { path: '/', series: undefined },
    );
    const [menuOpen, setMenuOpen] = useState(false);
    const [pageKey, setPageKey] = useState(0);

    const navigate = useCallback((path, options = {}) => {
        const nextPath = path || '/';
        const params = new URLSearchParams();
        if (options.series) params.set('series', options.series);
        const query = params.toString();
        const hash = `#${nextPath === '/' ? '/' : nextPath}${query ? `?${query}` : ''}`;
        if (window.location.hash !== hash) {
            if (options.replace) {
                const url = `${window.location.pathname}${window.location.search}${hash}`;
                window.history.replaceState(null, '', url);
                setRoute({ path: nextPath, series: options.series });
                setMenuOpen(false);
                return;
            }
            window.location.hash = hash;
        } else {
            setRoute({ path: nextPath, series: options.series });
            if (!options.replace) setPageKey((k) => k + 1);
        }
        setMenuOpen(false);
        if (!options.replace) window.scrollTo({ top: 0, behavior: 'smooth' });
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
                    head-key="tpl-lumen-desc"
                    name="description"
                    content="Lumen is the studio of Elena Voss — editorial wedding, portrait, and commercial photography in Hackney, London."
                />
                <meta head-key="tpl-lumen-og" property="og:title" content={pageTitle} />
                <meta
                    head-key="tpl-lumen-ogd"
                    property="og:description"
                    content="Light, held still. Editorial photography for weddings, portraits, and brands."
                />
                <link head-key="tpl-lumen-preconnect" rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    head-key="tpl-lumen-gstatic"
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin=""
                />
                <link head-key="tpl-lumen-font" rel="stylesheet" href={FONT_HREF} />
                <link head-key="tpl-lumen-icon" rel="icon" href="/favicon.ico" />
            </Head>

            <div className="tpl-lumen">
                <div className="tpl-lumen-grain" aria-hidden />
                <CustomCursor />
                <div className="tpl-lumen-shell">
                    <a href="#lumen-main" className="tpl-lumen-skip">
                        Skip to content
                    </a>
                    <Header
                        path={route.path}
                        onNavigate={navigate}
                        menuOpen={menuOpen}
                        setMenuOpen={setMenuOpen}
                    />
                    <main id="lumen-main" className="tpl-lumen-main">
                        <Page
                            key={`${route.path}-${route.series || 'default'}-${pageKey}`}
                            onNavigate={navigate}
                            initialSeries={route.series}
                        />
                    </main>
                    <Footer onNavigate={navigate} />
                </div>
            </div>
        </>
    );
}
