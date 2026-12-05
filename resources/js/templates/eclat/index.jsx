import { Head } from '@inertiajs/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import Footer from './components/Footer';
import Header from './components/Header';
import About from './pages/About';
import Book from './pages/Book';
import Home from './pages/Home';
import SkinRitual from './pages/SkinRitual';
import Treatments from './pages/Treatments';
import { content } from './content';
import './styles.css';

const FONT_HREF =
    'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Marcellus&display=swap';

const ROUTES = {
    '/': Home,
    '/treatments': Treatments,
    '/about': About,
    '/skin-ritual': SkinRitual,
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
    };
}

export default function EclatTemplate() {
    const [route, setRoute] = useState(() =>
        typeof window !== 'undefined' ? parseHash() : { path: '/', service: undefined },
    );
    const [menuOpen, setMenuOpen] = useState(false);
    const [pageKey, setPageKey] = useState(0);

    const navigate = useCallback((path, options = {}) => {
        const nextPath = path || '/';
        const params = new URLSearchParams();
        if (options.service) params.set('service', options.service);
        const query = params.toString();
        const hash = `#${nextPath === '/' ? '/' : nextPath}${query ? `?${query}` : ''}`;
        if (window.location.hash !== hash) {
            window.location.hash = hash;
        } else {
            setRoute({ path: nextPath, service: options.service });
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
                    head-key="tpl-eclat-desc"
                    name="description"
                    content="Éclat Aesthetic Clinic in Amsterdam — quiet luxury skincare rituals, personalized Skin Ritual quiz, and refined facial treatments on the Keizersgracht."
                />
                <meta head-key="tpl-eclat-og" property="og:title" content={pageTitle} />
                <meta
                    head-key="tpl-eclat-ogd"
                    property="og:description"
                    content="Skin that reads as light. Book a consultation at Éclat — barrier-first protocols, portrait-led results, champagne calm."
                />
                <link head-key="tpl-eclat-preconnect" rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    head-key="tpl-eclat-gstatic"
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin=""
                />
                <link head-key="tpl-eclat-font" rel="stylesheet" href={FONT_HREF} />
                <link head-key="tpl-eclat-icon" rel="icon" href="/favicon.ico" />
            </Head>

            <div className="tpl-eclat">
                <div className="tpl-eclat-shell">
                    <a href="#eclat-main" className="tpl-eclat-skip">
                        Skip to content
                    </a>
                    <Header
                        path={route.path}
                        onNavigate={navigate}
                        menuOpen={menuOpen}
                        setMenuOpen={setMenuOpen}
                    />
                    <main id="eclat-main" className="tpl-eclat-main">
                        <div
                            key={`${route.path}-${route.service || 'default'}-${pageKey}`}
                            className="tpl-eclat-page-enter"
                        >
                            <Page onNavigate={navigate} initialService={route.service} />
                        </div>
                    </main>
                    <Footer onNavigate={navigate} />
                </div>
            </div>
        </>
    );
}
