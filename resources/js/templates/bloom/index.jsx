import { Head } from '@inertiajs/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Builder from './pages/Builder';
import Book from './pages/Book';
import { content } from './content';
import './styles.css';

const FONT_HREF =
    'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Inter:wght@400;500;600&display=swap';

const ROUTES = {
    '/': Home,
    '/services': Services,
    '/about': About,
    '/builder': Builder,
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
        preset: params.get('preset') || undefined,
    };
}

export default function BloomTemplate() {
    const [route, setRoute] = useState(() =>
        typeof window !== 'undefined' ? parseHash() : { path: '/', preset: undefined },
    );
    const [menuOpen, setMenuOpen] = useState(false);
    const [pageKey, setPageKey] = useState(0);

    const navigate = useCallback((path, options = {}) => {
        const nextPath = path || '/';
        const hash =
            options.preset != null
                ? `#${nextPath === '/' ? '/' : nextPath}?preset=${encodeURIComponent(options.preset)}`
                : `#${nextPath === '/' ? '/' : nextPath}`;
        if (window.location.hash !== hash) {
            window.location.hash = hash;
        } else {
            setRoute({ path: nextPath, preset: options.preset });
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
                    head-key="tpl-bloom-desc"
                    name="description"
                    content="Bloom Nail Atelier in Amsterdam — soft glossy jelly sets, live Nail Art Builder, and thoughtful booking."
                />
                <link head-key="tpl-bloom-preconnect" rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    head-key="tpl-bloom-gstatic"
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin=""
                />
                <link head-key="tpl-bloom-font" rel="stylesheet" href={FONT_HREF} />
                <link head-key="tpl-bloom-icon" rel="icon" href="/favicon.ico" />
            </Head>

            <div className="tpl-bloom">
                <div className="tpl-bloom-blobs" aria-hidden>
                    <span className="tpl-bloom-blob tpl-bloom-blob-a" />
                    <span className="tpl-bloom-blob tpl-bloom-blob-b" />
                    <span className="tpl-bloom-blob tpl-bloom-blob-c" />
                </div>

                <div className="tpl-bloom-shell">
                    <a href="#bloom-main" className="tpl-bloom-skip">
                        Skip to content
                    </a>
                    <Header
                        path={route.path}
                        onNavigate={navigate}
                        menuOpen={menuOpen}
                        setMenuOpen={setMenuOpen}
                    />
                    <main id="bloom-main" className="tpl-bloom-main">
                        <Page
                            key={`${route.path}-${route.preset || 'default'}-${pageKey}`}
                            onNavigate={navigate}
                            presetId={route.preset}
                        />
                    </main>
                    <Footer onNavigate={navigate} />
                </div>
            </div>
        </>
    );
}
