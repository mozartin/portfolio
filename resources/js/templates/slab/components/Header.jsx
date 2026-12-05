import { content } from '../content';

export default function Header({ path, onNavigate, menuOpen, setMenuOpen }) {
    return (
        <>
            <header className="tpl-slab-header">
                <div className="tpl-slab-header-inner">
                    <a
                        href="#/"
                        className="tpl-slab-wordmark"
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/');
                        }}
                    >
                        <strong>{content.mark}</strong>
                        <small>{content.tagline}</small>
                    </a>

                    <nav className="tpl-slab-nav" aria-label="Primary">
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
                        href="#/brief"
                        className="tpl-slab-btn tpl-slab-btn-primary tpl-slab-header-cta"
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/brief');
                        }}
                    >
                        {content.cta}
                    </a>

                    <button
                        type="button"
                        className={`tpl-slab-menu-toggle${menuOpen ? ' is-open' : ''}`}
                        aria-expanded={menuOpen}
                        aria-controls="slab-mobile-menu"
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
                    id="slab-mobile-menu"
                    className="tpl-slab-mobile"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Menu"
                >
                    <div className="tpl-slab-mobile-grid" aria-hidden />
                    <nav className="tpl-slab-mobile-nav" aria-label="Mobile">
                        {content.nav.map((item, index) => (
                            <a
                                key={item.path}
                                href={`#${item.path === '/' ? '/' : item.path}`}
                                className={path === item.path ? 'is-active' : undefined}
                                onClick={(event) => {
                                    event.preventDefault();
                                    onNavigate(item.path);
                                }}
                                style={{ transitionDelay: `${80 + index * 40}ms` }}
                            >
                                <span className="tpl-slab-mono">
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                                {item.label}
                            </a>
                        ))}
                    </nav>
                    <div className="tpl-slab-mobile-meta">
                        <p className="tpl-slab-mono">{content.address}</p>
                        <p className="tpl-slab-mono">{content.email}</p>
                        <p className="tpl-slab-mono">{content.instagram}</p>
                    </div>
                </div>
            ) : null}
        </>
    );
}
