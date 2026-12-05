import { Head } from '@inertiajs/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import Footer from './components/Footer';
import Header from './components/Header';
import About from './pages/About';
import Book from './pages/Book';
import Home from './pages/Home';
import Packages from './pages/Packages';
import Services from './pages/Services';
import { content } from './content';
import './styles.css';

const FONT_HREF =
    'https://fonts.googleapis.com/css2?family=Bagel+Fat+One&family=Nunito+Sans:ital,opsz,wght@0,6..12,400;0,6..12,500;0,6..12,600;0,6..12,700;0,6..12,800;1,6..12,400&display=swap';

const ROUTES = {
    '/': Home,
    '/services': Services,
    '/about': About,
    '/packages': Packages,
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
        booking: {
            pet: params.get('pet') || undefined,
            size: params.get('size') || undefined,
            coat: params.get('coat') || undefined,
            package: params.get('package') || undefined,
            addons: params.get('addons') || undefined,
            total: params.get('total') || undefined,
        },
    };
}

export default function WagzTemplate() {
    const [route, setRoute] = useState(() =>
        typeof window !== 'undefined'
            ? parseHash()
            : { path: '/', booking: {} },
    );
    const [menuOpen, setMenuOpen] = useState(false);
    const [pageKey, setPageKey] = useState(0);

    const navigate = useCallback((path, options = {}) => {
        const nextPath = path || '/';
        const params = new URLSearchParams();
        Object.entries(options).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '') {
                params.set(key, String(value));
            }
        });
        const query = params.toString();
        const hash = `#${nextPath === '/' ? '/' : nextPath}${query ? `?${query}` : ''}`;
        if (window.location.hash !== hash) {
            window.location.hash = hash;
        } else {
            setRoute({
                path: nextPath,
                booking: {
                    pet: options.pet,
                    size: options.size,
                    coat: options.coat,
                    package: options.package,
                    addons: options.addons,
                    total: options.total,
                },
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
                    head-key="tpl-wagz-desc"
                    name="description"
                    content="Wagz pet grooming in Utrecht — fresh coats, calm handlers, live package calculator, and before/after glow-ups on Twijnstraat."
                />
                <meta head-key="tpl-wagz-og" property="og:title" content={pageTitle} />
                <meta
                    head-key="tpl-wagz-ogd"
                    property="og:description"
                    content="Fresh, friendly modern grooming with a price calculator, wash-cycle bubbles, and booking that asks about temperament."
                />
                <link head-key="tpl-wagz-preconnect" rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    head-key="tpl-wagz-gstatic"
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin=""
                />
                <link head-key="tpl-wagz-font" rel="stylesheet" href={FONT_HREF} />
                <link head-key="tpl-wagz-icon" rel="icon" href="/favicon.ico" />
            </Head>

            <div className="tpl-wagz">
                <div className="tpl-wagz-glow" aria-hidden />
                <div className="tpl-wagz-shell">
                    <a href="#wagz-main" className="tpl-wagz-skip">
                        Skip to content
                    </a>
                    <Header
                        path={route.path}
                        onNavigate={navigate}
                        menuOpen={menuOpen}
                        setMenuOpen={setMenuOpen}
                    />
                    <main id="wagz-main" className="tpl-wagz-main">
                        <div
                            key={`${route.path}-${pageKey}`}
                            className="tpl-wagz-page-enter"
                        >
                            <Page onNavigate={navigate} initialBooking={route.booking} />
                        </div>
                    </main>
                    <Footer onNavigate={navigate} />
                </div>
            </div>
        </>
    );
}
