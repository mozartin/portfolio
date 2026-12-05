import { PawPrint } from 'lucide-react';
import { content } from '../content';

export default function Header({ path, onNavigate, menuOpen, setMenuOpen }) {
    return (
        <>
            <header className="tpl-wagz-header">
                <div className="tpl-wagz-header-inner">
                    <a
                        href="#/"
                        className="tpl-wagz-wordmark"
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/');
                        }}
                    >
                        <span className="tpl-wagz-mark-icon" aria-hidden>
                            <PawPrint size={22} strokeWidth={2.25} />
                        </span>
                        <span>
                            <strong>{content.mark}</strong>
                            <small>{content.tagline}</small>
                        </span>
                    </a>

                    <nav className="tpl-wagz-nav" aria-label="Primary">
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
                        className="tpl-wagz-btn tpl-wagz-btn-primary tpl-wagz-header-cta tpl-wagz-btn-wiggle"
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/book');
                        }}
                    >
                        {content.cta}
                    </a>

                    <button
                        type="button"
                        className={`tpl-wagz-menu-toggle${menuOpen ? ' is-open' : ''}`}
                        aria-expanded={menuOpen}
                        aria-controls="wagz-mobile-menu"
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
                    id="wagz-mobile-menu"
                    className="tpl-wagz-mobile"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Menu"
                >
                    <div className="tpl-wagz-mobile-bubbles" aria-hidden>
                        <span />
                        <span />
                        <span />
                        <span />
                    </div>
                    <nav className="tpl-wagz-mobile-nav" aria-label="Mobile">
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
                    </nav>
                    <a
                        href="#/book"
                        className="tpl-wagz-btn tpl-wagz-btn-primary tpl-wagz-btn-wiggle"
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/book');
                        }}
                    >
                        {content.cta}
                    </a>
                    <div className="tpl-wagz-mobile-meta">
                        <p>{content.address}</p>
                        <p>{content.hoursLabel}</p>
                        <a href={`tel:${content.phone.replace(/\s/g, '')}`}>{content.phone}</a>
                    </div>
                </div>
            ) : null}
        </>
    );
}
