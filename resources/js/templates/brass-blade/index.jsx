import { Head } from '@inertiajs/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Styles from './pages/Styles';
import Book from './pages/Book';
import { content } from './content';
import './styles.css';

const FONT_HREF =
    'https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@400;500;600;700&display=swap';

const ROUTES = {
    '/': Home,
    '/services': Services,
    '/about': About,
    '/styles': Styles,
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
        shape: params.get('shape') || undefined,
    };
}

export default function BrassBladeTemplate() {
    const [route, setRoute] = useState(() =>
        typeof window !== 'undefined' ? parseHash() : { path: '/', service: undefined, shape: undefined },
    );
    const [menuOpen, setMenuOpen] = useState(false);
    const [pageKey, setPageKey] = useState(0);

    const navigate = useCallback((path, options = {}) => {
        const nextPath = path || '/';
        const params = new URLSearchParams();
        if (options.service) params.set('service', options.service);
        if (options.shape) params.set('shape', options.shape);
        const query = params.toString();
        const hash = `#${nextPath === '/' ? '/' : nextPath}${query ? `?${query}` : ''}`;
        if (window.location.hash !== hash) {
            window.location.hash = hash;
        } else {
            setRoute({ path: nextPath, service: options.service, shape: options.shape });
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
                    head-key="tpl-brass-desc"
                    name="description"
                    content="Brass & Blade — a dark vintage-modern barbershop on Redchurch Street, Shoreditch. Precision fades, classic cuts, and membership chairs."
                />
                <meta head-key="tpl-brass-og" property="og:title" content={pageTitle} />
                <meta
                    head-key="tpl-brass-ogd"
                    property="og:description"
                    content="Cuts that hold their edge. Book a chair at Brass & Blade, Shoreditch."
                />
                <link head-key="tpl-brass-preconnect" rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    head-key="tpl-brass-gstatic"
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin=""
                />
                <link head-key="tpl-brass-font" rel="stylesheet" href={FONT_HREF} />
                <link head-key="tpl-brass-icon" rel="icon" href="/favicon.ico" />
            </Head>

            <div className="tpl-brass">
                <div className="tpl-brass-grain" aria-hidden />
                <div className="tpl-brass-shell">
                    <a href="#brass-main" className="tpl-brass-skip">
                        Skip to content
                    </a>
                    <Header
                        path={route.path}
                        onNavigate={navigate}
                        menuOpen={menuOpen}
                        setMenuOpen={setMenuOpen}
                    />
                    <main id="brass-main" className="tpl-brass-main">
                        <Page
                            key={`${route.path}-${route.service || 'default'}-${route.shape || 'noshape'}-${pageKey}`}
                            onNavigate={navigate}
                            initialService={route.service}
                            initialShape={route.shape}
                        />
                    </main>
                    <Footer onNavigate={navigate} />
                </div>
            </div>
        </>
    );
}
