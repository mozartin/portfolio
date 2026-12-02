import { content } from '../content';

export default function Header({ path, onNavigate, menuOpen, setMenuOpen }) {
    return (
        <>
            <header className="tpl-bloom-header">
                <div className="tpl-bloom-header-inner">
                    <a
                        href="#/"
                        className="tpl-bloom-wordmark"
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/');
                        }}
                    >
                        <strong>{content.mark}</strong>
                        <small>{content.tagline}</small>
                    </a>

                    <nav className="tpl-bloom-nav" aria-label="Primary">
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
                        className="tpl-bloom-btn tpl-bloom-btn-primary tpl-bloom-header-cta"
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/book');
                        }}
                    >
                        {content.cta}
                    </a>

                    <button
                        type="button"
                        className={`tpl-bloom-menu-toggle${menuOpen ? ' is-open' : ''}`}
                        aria-expanded={menuOpen}
                        aria-controls="bloom-mobile-menu"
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
                <div id="bloom-mobile-menu" className="tpl-bloom-mobile is-open" role="dialog" aria-modal="true" aria-label="Menu">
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
                        className="tpl-bloom-btn tpl-bloom-btn-primary"
                        style={{ marginTop: 16, alignSelf: 'start' }}
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/book');
                        }}
                    >
                        {content.cta}
                    </a>
                    <div className="tpl-bloom-mobile-meta">
                        <p>{content.address}</p>
                        <p>{content.hours}</p>
                        <p>{content.phone}</p>
                    </div>
                </div>
            ) : null}
        </>
    );
}
