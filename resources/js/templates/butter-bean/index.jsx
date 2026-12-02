import { Head } from '@inertiajs/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Catering from './pages/Catering';
import Contact from './pages/Contact';
import { content } from './content';
import './styles.css';

const FONT_HREF =
    'https://fonts.googleapis.com/css2?family=Work+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Young+Serif&display=swap';

const ROUTES = {
    '/': Home,
    '/menu': Menu,
    '/about': About,
    '/catering': Catering,
    '/contact': Contact,
};

function parseHash() {
    const raw = window.location.hash.replace(/^#/, '') || '/';
    const [pathPart] = raw.split('?');
    let path = pathPart || '/';
    if (!path.startsWith('/')) path = `/${path}`;
    if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
    return { path: ROUTES[path] ? path : '/' };
}

export default function ButterBeanTemplate() {
    const [route, setRoute] = useState(() =>
        typeof window !== 'undefined' ? parseHash() : { path: '/' },
    );
    const [menuOpen, setMenuOpen] = useState(false);
    const [pageKey, setPageKey] = useState(0);

    const navigate = useCallback((path) => {
        const nextPath = path || '/';
        const hash = `#${nextPath === '/' ? '/' : nextPath}`;
        if (window.location.hash !== hash) {
            window.location.hash = hash;
        } else {
            setRoute({ path: nextPath });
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
                    head-key="tpl-bb-desc"
                    name="description"
                    content="Butter & Bean is a specialty café and bakery on Twijnstraat, Utrecht — laminated dough, careful espresso, and breakfast you can pre-order."
                />
                <meta head-key="tpl-bb-og" property="og:title" content={pageTitle} />
                <meta
                    head-key="tpl-bb-ogd"
                    property="og:description"
                    content="Warm rolls at 8, sticky buns at 10. Build your breakfast and pick it up fresh."
                />
                <link head-key="tpl-bb-preconnect" rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    head-key="tpl-bb-gstatic"
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin=""
                />
                <link head-key="tpl-bb-font" rel="stylesheet" href={FONT_HREF} />
                <link head-key="tpl-bb-icon" rel="icon" href="/favicon.ico" />
            </Head>

            <div className="tpl-bb">
                <div className="tpl-bb-grain" aria-hidden />
                <div className="tpl-bb-blobs" aria-hidden>
                    <span className="tpl-bb-blob tpl-bb-blob-a" />
                    <span className="tpl-bb-blob tpl-bb-blob-b" />
                </div>

                <div className="tpl-bb-shell">
                    <a href="#bb-main" className="tpl-bb-skip">
                        Skip to content
                    </a>
                    <Header
                        path={route.path}
                        onNavigate={navigate}
                        menuOpen={menuOpen}
                        setMenuOpen={setMenuOpen}
                    />
                    <main id="bb-main" className="tpl-bb-main">
                        <div key={`${route.path}-${pageKey}`} className="tpl-bb-page-enter">
                            <Page onNavigate={navigate} />
                        </div>
                    </main>
                    <Footer onNavigate={navigate} />
                </div>
            </div>
        </>
    );
}
