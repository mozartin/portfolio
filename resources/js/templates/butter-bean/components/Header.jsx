import { content } from '../content';

export default function Header({ path, onNavigate, menuOpen, setMenuOpen }) {
    return (
        <>
            <header className="tpl-bb-header">
                <div className="tpl-bb-header-inner">
                    <a
                        href="#/"
                        className="tpl-bb-wordmark"
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/');
                        }}
                    >
                        <strong>Butter &amp; Bean</strong>
                        <small>{content.tagline}</small>
                    </a>

                    <nav className="tpl-bb-nav" aria-label="Primary">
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
                        href="#/menu"
                        className="tpl-bb-btn tpl-bb-btn-primary tpl-bb-header-cta"
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/menu');
                        }}
                    >
                        {content.cta}
                    </a>

                    <button
                        type="button"
                        className={`tpl-bb-menu-toggle${menuOpen ? ' is-open' : ''}`}
                        aria-expanded={menuOpen}
                        aria-controls="bb-mobile-menu"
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
                id="bb-mobile-menu"
                className={`tpl-bb-mobile${menuOpen ? ' is-open' : ''}`}
                role="dialog"
                aria-modal={menuOpen}
                aria-label="Menu"
                hidden={!menuOpen}
            >
                <div className="tpl-bb-mobile-inner">
                    <p className="tpl-bb-mobile-brand">Butter &amp; Bean</p>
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
                        href="#/menu"
                        className="tpl-bb-btn tpl-bb-btn-primary"
                        onClick={(event) => {
                            event.preventDefault();
                            onNavigate('/menu');
                        }}
                    >
                        {content.cta}
                    </a>
                    <div className="tpl-bb-mobile-meta">
                        <p>{content.address}</p>
                        <p>{content.hoursShort}</p>
                        <p>{content.phone}</p>
                    </div>
                </div>
            </div>
        </>
    );
}
