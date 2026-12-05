import { Head } from '@inertiajs/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import Footer from './components/Footer';
import Header from './components/Header';
import About from './pages/About';
import Consult from './pages/Consult';
import Home from './pages/Home';
import HowWeWork from './pages/HowWeWork';
import Practice from './pages/Practice';
import { content } from './content';
import './styles.css';

const FONT_HREF =
    'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&display=swap';

const ROUTES = {
    '/': Home,
    '/how-we-work': HowWeWork,
    '/about': About,
    '/practice': Practice,
    '/consult': Consult,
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
        topic: params.get('topic') || undefined,
        triage: params.get('triage') === '1',
    };
}

export default function MeridianTemplate() {
    const [route, setRoute] = useState(() =>
        typeof window !== 'undefined'
            ? parseHash()
            : { path: '/', topic: undefined, triage: false },
    );
    const [menuOpen, setMenuOpen] = useState(false);
    const [pageKey, setPageKey] = useState(0);

    const navigate = useCallback((path, options = {}) => {
        const nextPath = path || '/';
        const params = new URLSearchParams();
        if (options.topic) params.set('topic', options.topic);
        if (options.triage) params.set('triage', '1');
        const query = params.toString();
        const hash = `#${nextPath === '/' ? '/' : nextPath}${query ? `?${query}` : ''}`;
        if (window.location.hash !== hash) {
            window.location.hash = hash;
        } else {
            setRoute({
                path: nextPath,
                topic: options.topic,
                triage: Boolean(options.triage),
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
                    head-key="tpl-meridian-desc"
                    name="description"
                    content="Meridian Counsel — boutique commercial law and advisory in Amsterdam. Partner-led strategy, transparent fees, and measured advocacy."
                />
                <meta head-key="tpl-meridian-og" property="og:title" content={pageTitle} />
                <meta
                    head-key="tpl-meridian-ogd"
                    property="og:description"
                    content="Clarity when the stakes are high. Practice areas, results, and confidential consultation with Meridian Counsel."
                />
                <link head-key="tpl-meridian-preconnect" rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    head-key="tpl-meridian-gstatic"
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin=""
                />
                <link head-key="tpl-meridian-font" rel="stylesheet" href={FONT_HREF} />
                <link head-key="tpl-meridian-icon" rel="icon" href="/favicon.ico" />
            </Head>

            <div className="tpl-meridian">
                <div className="tpl-meridian-shell">
                    <a href="#meridian-main" className="tpl-meridian-skip">
                        Skip to content
                    </a>
                    <Header
                        path={route.path}
                        onNavigate={navigate}
                        menuOpen={menuOpen}
                        setMenuOpen={setMenuOpen}
                    />
                    <main id="meridian-main" className="tpl-meridian-main">
                        <div
                            key={`${route.path}-${route.topic || 'default'}-${pageKey}`}
                            className="tpl-meridian-page-enter"
                        >
                            <Page
                                onNavigate={navigate}
                                initialTopic={route.topic}
                                startTriage={route.triage}
                            />
                        </div>
                    </main>
                    <Footer onNavigate={navigate} />
                </div>
            </div>
        </>
    );
}
