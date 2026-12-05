import { useEffect, useState } from 'react';
import { content } from '../content';

export default function Header({ path, onNavigate, menuOpen, setMenuOpen }) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <>
            <header
                className={`tpl-pix-header${scrolled ? ' is-scrolled' : ''}${
                    path === '/' && !scrolled ? ' is-over-hero' : ''
                }`}
            >
                <div className="tpl-pix-header-inner">
                    <a
                        href="#/"
                        className="tpl-pix-wordmark"
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/');
                        }}
                    >
                        <span className="tpl-pix-mark-dot" aria-hidden />
                        <strong>{content.mark}</strong>
                    </a>

                    <nav className="tpl-pix-nav" aria-label="Primary">
                        {content.nav.map((item) => (
                            <a
                                key={item.path}
                                href={`#${item.path === '/' ? '/' : item.path}`}
                                className={path === item.path ? 'is-active' : undefined}
                                aria-current={path === item.path ? 'page' : undefined}
                                onClick={(event) => {
                                    event.preventDefault();
                                    onNavigate(item.path);
                                }}
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    <a
                        href="#/book"
                        className="tpl-pix-btn tpl-pix-btn-primary tpl-pix-header-cta"
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/book');
                        }}
                    >
                        {content.cta}
                    </a>

                    <button
                        type="button"
                        className={`tpl-pix-menu-toggle${menuOpen ? ' is-open' : ''}`}
                        aria-expanded={menuOpen}
                        aria-controls="pix-mobile-menu"
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                </div>
            </header>

            <div
                id="pix-mobile-menu"
                className={`tpl-pix-mobile${menuOpen ? ' is-open' : ''}`}
                role="dialog"
                aria-modal="true"
                aria-label="Menu"
                hidden={!menuOpen}
            >
                <div className="tpl-pix-mobile-inner">
                    <p className="tpl-pix-mobile-brand">{content.mark}</p>
                    {content.nav.map((item, index) => (
                        <a
                            key={item.path}
                            href={`#${item.path === '/' ? '/' : item.path}`}
                            className={path === item.path ? 'is-active' : undefined}
                            style={{ transitionDelay: menuOpen ? `${80 + index * 40}ms` : '0ms' }}
                            onClick={(event) => {
                                event.preventDefault();
                                onNavigate(item.path);
                            }}
                        >
                            {item.label}
                        </a>
                    ))}
                    <a
                        href="#/book"
                        className="tpl-pix-btn tpl-pix-btn-primary"
                        style={{ marginTop: 24, alignSelf: 'start' }}
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/book');
                        }}
                    >
                        {content.cta}
                    </a>
                    <div className="tpl-pix-mobile-meta">
                        <p>{content.address}</p>
                        <p>{content.hours}</p>
                        <p>{content.phone}</p>
                    </div>
                </div>
                <div className="tpl-pix-mobile-shapes" aria-hidden>
                    <span className="tpl-pix-shape tpl-pix-shape-circle is-yellow" />
                    <span className="tpl-pix-shape tpl-pix-shape-squircle is-sky" />
                    <span className="tpl-pix-shape tpl-pix-shape-ring is-coral" />
                </div>
            </div>
        </>
    );
}
