import { Head } from '@inertiajs/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Artists from './pages/Artists';
import Book from './pages/Book';
import { content } from './content';
import './styles.css';

const FONT_HREF =
    'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800&family=Space+Mono:wght@400;700&display=swap';

const ROUTES = {
    '/': Home,
    '/services': Services,
    '/about': About,
    '/artists': Artists,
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
        service: params.get('service') || undefined,
        flash: params.get('flash') || undefined,
        artist: params.get('artist') || undefined,
        placement: params.get('placement') || undefined,
    };
}

export default function InkwellTemplate() {
    const [route, setRoute] = useState(() =>
        typeof window !== 'undefined'
            ? parseHash()
            : { path: '/', service: undefined, flash: undefined, artist: undefined, placement: undefined },
    );
    const [menuOpen, setMenuOpen] = useState(false);
    const [pageKey, setPageKey] = useState(0);

    const navigate = useCallback((path, options = {}) => {
        const nextPath = path || '/';
        const params = new URLSearchParams();
        if (options.service) params.set('service', options.service);
        if (options.flash) params.set('flash', options.flash);
        if (options.artist) params.set('artist', options.artist);
        if (options.placement) params.set('placement', options.placement);
        const query = params.toString();
        const hash = `#${nextPath === '/' ? '/' : nextPath}${query ? `?${query}` : ''}`;
        if (window.location.hash !== hash) {
            window.location.hash = hash;
        } else {
            setRoute({
                path: nextPath,
                service: options.service,
                flash: options.flash,
                artist: options.artist,
                placement: options.placement,
            });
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
                    head-key="tpl-ink-desc"
                    name="description"
                    content="Inkwell — a dark, deliberate tattoo studio on Kingsland Road, Dalston. Custom work, ready flash, four artists."
                />
                <meta head-key="tpl-ink-og" property="og:title" content={pageTitle} />
                <meta
                    head-key="tpl-ink-ogd"
                    property="og:description"
                    content="Ink with intention. Book flash or custom sessions at Inkwell, Dalston."
                />
                <link head-key="tpl-ink-preconnect" rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    head-key="tpl-ink-gstatic"
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin=""
                />
                <link head-key="tpl-ink-font" rel="stylesheet" href={FONT_HREF} />
                <link head-key="tpl-ink-icon" rel="icon" href="/favicon.ico" />
            </Head>

            <div className="tpl-ink">
                <div className="tpl-ink-grain" aria-hidden />
                <div className="tpl-ink-shell">
                    <a href="#ink-main" className="tpl-ink-skip">
                        Skip to content
                    </a>
                    <Header
                        path={route.path}
                        onNavigate={navigate}
                        menuOpen={menuOpen}
                        setMenuOpen={setMenuOpen}
                    />
                    <main id="ink-main" className="tpl-ink-main">
                        <Page
                            key={`${route.path}-${route.flash || 'x'}-${route.artist || 'x'}-${pageKey}`}
                            onNavigate={navigate}
                            initialService={route.service}
                            initialFlash={route.flash}
                            initialArtist={route.artist}
                            initialPlacement={route.placement}
                        />
                    </main>
                    <Footer onNavigate={navigate} />
                </div>
            </div>
        </>
    );
}
