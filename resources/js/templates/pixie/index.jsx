import { Head } from '@inertiajs/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import { StarProvider } from './components/StarHunt';
import Home from './pages/Home';
import Programs from './pages/Programs';
import About from './pages/About';
import Ages from './pages/Ages';
import Book from './pages/Book';
import { content } from './content';
import './styles.css';

const FONT_HREF =
    'https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap';

const ROUTES = {
    '/': Home,
    '/programs': Programs,
    '/about': About,
    '/ages': Ages,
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
        age: params.get('age') || undefined,
        program: params.get('program') || undefined,
        coupon: params.get('coupon') || undefined,
    };
}

export default function PixieTemplate() {
    const [route, setRoute] = useState(() =>
        typeof window !== 'undefined'
            ? parseHash()
            : { path: '/', age: undefined, program: undefined, coupon: undefined },
    );
    const [menuOpen, setMenuOpen] = useState(false);
    const [pageKey, setPageKey] = useState(0);
    const [transitioning, setTransitioning] = useState(false);

    const navigate = useCallback((path, options = {}) => {
        const nextPath = path || '/';
        const params = new URLSearchParams();
        if (options.age) params.set('age', options.age);
        if (options.program) params.set('program', options.program);
        if (options.coupon) params.set('coupon', options.coupon);
        const query = params.toString();
        const hash = `#${nextPath === '/' ? '/' : nextPath}${query ? `?${query}` : ''}`;

        const reduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const apply = () => {
            if (window.location.hash !== hash) {
                window.location.hash = hash;
            } else {
                setRoute({
                    path: nextPath,
                    age: options.age,
                    program: options.program,
                    coupon: options.coupon,
                });
                setPageKey((k) => k + 1);
            }
            setMenuOpen(false);
            window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
        };

        if (reduced) {
            apply();
            return;
        }

        setTransitioning(true);
        window.setTimeout(() => {
            apply();
            window.setTimeout(() => setTransitioning(false), 40);
        }, 180);
    }, []);

    useEffect(() => {
        const onHash = () => {
            setRoute(parseHash());
            setPageKey((k) => k + 1);
            setMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'auto' });
            setTransitioning(false);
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
                    head-key="tpl-pix-desc"
                    name="description"
                    content="Pixie — a sunny kids’ development centre and language school in Amsterdam. Language, art, robotics, music, and early play."
                />
                <meta head-key="tpl-pix-og" property="og:title" content={pageTitle} />
                <meta
                    head-key="tpl-pix-ogd"
                    property="og:description"
                    content="Where little minds light up. Book a free trial at Pixie, Amsterdam."
                />
                <link head-key="tpl-pix-preconnect" rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    head-key="tpl-pix-gstatic"
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin=""
                />
                <link head-key="tpl-pix-font" rel="stylesheet" href={FONT_HREF} />
                <link head-key="tpl-pix-icon" rel="icon" href="/favicon.ico" />
            </Head>

            <StarProvider onNavigate={navigate}>
                <div className="tpl-pix">
                    <div className="tpl-pix-shell">
                        <a href="#pix-main" className="tpl-pix-skip">
                            Skip to content
                        </a>
                        <Header
                            path={route.path}
                            onNavigate={navigate}
                            menuOpen={menuOpen}
                            setMenuOpen={setMenuOpen}
                        />
                        <main
                            id="pix-main"
                            className={`tpl-pix-main${transitioning ? ' is-leaving' : ' is-entering'}`}
                        >
                            <Page
                                key={`${route.path}-${route.age || 'x'}-${route.program || 'x'}-${pageKey}`}
                                onNavigate={navigate}
                                initialAge={route.age}
                                initialProgram={route.program}
                                initialCoupon={route.coupon}
                            />
                        </main>
                        <Footer onNavigate={navigate} />
                    </div>
                </div>
            </StarProvider>
        </>
    );
}
