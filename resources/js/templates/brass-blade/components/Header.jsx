import { content } from '../content';

export default function Header({ path, onNavigate, menuOpen, setMenuOpen }) {
    return (
        <>
            <header className="tpl-brass-header">
                <div className="tpl-brass-header-inner">
                    <a
                        href="#/"
                        className="tpl-brass-wordmark"
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/');
                        }}
                    >
                        <strong>{content.mark}</strong>
                        <small>{content.tagline}</small>
                    </a>

                    <nav className="tpl-brass-nav" aria-label="Primary">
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
                        className="tpl-brass-btn tpl-brass-btn-primary tpl-brass-header-cta"
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/book');
                        }}
                    >
                        {content.cta}
                    </a>

                    <button
                        type="button"
                        className={`tpl-brass-menu-toggle${menuOpen ? ' is-open' : ''}`}
                        aria-expanded={menuOpen}
                        aria-controls="brass-mobile-menu"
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
                    id="brass-mobile-menu"
                    className="tpl-brass-mobile"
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
                        className="tpl-brass-btn tpl-brass-btn-primary"
                        style={{ marginTop: 16, alignSelf: 'start' }}
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/book');
                        }}
                    >
                        {content.cta}
                    </a>
                    <div className="tpl-brass-mobile-meta">
                        <p>{content.address}</p>
                        <p>{content.hoursLabel}</p>
                        <p>{content.phone}</p>
                    </div>
                </div>
            ) : null}
        </>
    );
}
