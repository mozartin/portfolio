import { Head } from '@inertiajs/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import EmergencyBar from './components/EmergencyBar';
import Footer from './components/Footer';
import Header from './components/Header';
import About from './pages/About';
import Book from './pages/Book';
import Home from './pages/Home';
import SmileStudio from './pages/SmileStudio';
import Treatments from './pages/Treatments';
import { content } from './content';
import './styles.css';

const FONT_HREF =
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap';

const ROUTES = {
    '/': Home,
    '/treatments': Treatments,
    '/about': About,
    '/smile-studio': SmileStudio,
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

export default function ClaraTemplate() {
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
                    head-key="tpl-clara-desc"
                    name="description"
                    content="Clara Dental Clinic in Amsterdam — calm, bright dentistry with Smile Studio previews, honest pricing, and gentle care on the Herengracht."
                />
                <meta head-key="tpl-clara-og" property="og:title" content={pageTitle} />
                <meta
                    head-key="tpl-clara-ogd"
                    property="og:description"
                    content="Zero fear, maximum trust. Book Clara Dental Clinic — digital planning, whitening shade previews, and transparent care."
                />
                <link head-key="tpl-clara-preconnect" rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    head-key="tpl-clara-gstatic"
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin=""
                />
                <link head-key="tpl-clara-font" rel="stylesheet" href={FONT_HREF} />
                <link head-key="tpl-clara-icon" rel="icon" href="/favicon.ico" />
            </Head>

            <div className="tpl-clara">
                <div className="tpl-clara-glow" aria-hidden />
                <div className="tpl-clara-shell">
                    <a href="#clara-main" className="tpl-clara-skip">
                        Skip to content
                    </a>
                    <EmergencyBar />
                    <Header
                        path={route.path}
                        onNavigate={navigate}
                        menuOpen={menuOpen}
                        setMenuOpen={setMenuOpen}
                    />
                    <main id="clara-main" className="tpl-clara-main">
                        <div
                            key={`${route.path}-${route.service || 'default'}-${pageKey}`}
                            className="tpl-clara-page-enter"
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
