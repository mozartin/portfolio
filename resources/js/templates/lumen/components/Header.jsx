import { content } from '../content';

export default function Header({ path, onNavigate, menuOpen, setMenuOpen }) {
    return (
        <>
            <header className="tpl-lumen-header">
                <div className="tpl-lumen-header-inner">
                    <a
                        href="#/"
                        className="tpl-lumen-wordmark"
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/');
                        }}
                    >
                        <strong>{content.mark}</strong>
                        <small>{content.tagline}</small>
                    </a>

                    <nav className="tpl-lumen-nav" aria-label="Primary">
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
                        href="#/inquiry"
                        className="tpl-lumen-btn tpl-lumen-btn-primary tpl-lumen-header-cta"
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/inquiry');
                        }}
                    >
                        Inquiry
                    </a>

                    <button
                        type="button"
                        className={`tpl-lumen-menu-toggle${menuOpen ? ' is-open' : ''}`}
                        aria-expanded={menuOpen}
                        aria-controls="lumen-mobile-menu"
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
                    id="lumen-mobile-menu"
                    className="tpl-lumen-mobile"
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
                    <div className="tpl-lumen-mobile-meta">
                        <p>{content.address}</p>
                        <p>{content.email}</p>
                        <p>{content.instagram}</p>
                    </div>
                </div>
            ) : null}
        </>
    );
}
