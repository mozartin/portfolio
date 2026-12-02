import { useEffect, useState } from 'react';
import { content } from '../content';

export default function Header({ path, onNavigate, menuOpen, setMenuOpen }) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <>
            <header
                className={`tpl-sol-header${scrolled ? ' is-scrolled' : ''}${
                    path === '/' && !scrolled ? ' is-over-hero' : ''
                }`}
            >
                <div className="tpl-sol-header-inner">
                    <a
                        href="#/"
                        className="tpl-sol-wordmark"
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/');
                        }}
                    >
                        <strong>{content.mark}</strong>
                        <small>{content.tagline}</small>
                    </a>

                    <nav className="tpl-sol-nav" aria-label="Primary">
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
                        className="tpl-sol-btn tpl-sol-btn-primary tpl-sol-header-cta"
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/book');
                        }}
                    >
                        {content.cta}
                    </a>

                    <button
                        type="button"
                        className={`tpl-sol-menu-toggle${menuOpen ? ' is-open' : ''}`}
                        aria-expanded={menuOpen}
                        aria-controls="sol-mobile-menu"
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                </div>
            </header>

            {menuOpen ? (
                <div
                    id="sol-mobile-menu"
                    className="tpl-sol-mobile"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Menu"
                >
                    {content.nav.map((item) => (
                        <a
                            key={item.path}
                            href={`#${item.path === '/' ? '/' : item.path}`}
                            className={path === item.path ? 'is-active' : undefined}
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
                        className="tpl-sol-btn tpl-sol-btn-primary"
                        style={{ marginTop: 16, alignSelf: 'start' }}
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/book');
                        }}
                    >
                        {content.cta}
                    </a>
                    <div className="tpl-sol-mobile-meta">
                        <p>{content.address}</p>
                        <p>{content.hours}</p>
                        <p>{content.phone}</p>
                        <p>{content.instagram}</p>
                    </div>
                </div>
            ) : null}
        </>
    );
}
