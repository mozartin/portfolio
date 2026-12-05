import { content } from '../content';

export default function Header({ path, onNavigate, menuOpen, setMenuOpen }) {
    return (
        <>
            <header className="tpl-meridian-header">
                <div className="tpl-meridian-header-inner">
                    <a
                        href="#/"
                        className="tpl-meridian-wordmark"
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/');
                        }}
                    >
                        <strong>{content.mark}</strong>
                        <small>{content.tagline}</small>
                    </a>

                    <nav className="tpl-meridian-nav" aria-label="Primary">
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
                        href="#/consult"
                        className="tpl-meridian-btn tpl-meridian-btn-primary tpl-meridian-header-cta"
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/consult');
                        }}
                    >
                        {content.cta}
                    </a>

                    <button
                        type="button"
                        className={`tpl-meridian-menu-toggle${menuOpen ? ' is-open' : ''}`}
                        aria-expanded={menuOpen}
                        aria-controls="meridian-mobile-menu"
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
                    id="meridian-mobile-menu"
                    className="tpl-meridian-mobile"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Menu"
                >
                    <nav className="tpl-meridian-mobile-nav" aria-label="Mobile">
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
                        href="#/consult"
                        className="tpl-meridian-btn tpl-meridian-btn-primary"
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/consult');
                        }}
                    >
                        {content.cta}
                    </a>
                    <div className="tpl-meridian-mobile-meta">
                        <p>{content.address}</p>
                        <p>{content.hoursLabel}</p>
                        <a href={`tel:${content.phone.replace(/\s/g, '')}`}>{content.phone}</a>
                        <a href={`mailto:${content.email}`}>{content.email}</a>
                    </div>
                </div>
            ) : null}
        </>
    );
}
