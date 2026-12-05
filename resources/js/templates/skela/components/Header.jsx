import { useEffect, useId, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Mail, Phone } from 'lucide-react';
import { content } from '../content';
import Logo from './Logo';

function getScrollY(scroller) {
    if (!scroller || scroller === document.documentElement || scroller === document.body) {
        return window.scrollY || document.documentElement.scrollTop || 0;
    }
    return scroller.scrollTop;
}

function getScrollParent(node) {
    let el = node?.parentElement;
    while (el) {
        const style = window.getComputedStyle(el);
        const overflowY = style.overflowY;
        if (
            (overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') &&
            el.scrollHeight > el.clientHeight + 1
        ) {
            return el;
        }
        el = el.parentElement;
    }
    return document.scrollingElement || document.documentElement;
}

export default function Header({
    path,
    serviceSlug,
    onNavigate,
    menuOpen,
    setMenuOpen,
    tone = 'dark',
}) {
    const [dienstenOpen, setDienstenOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const headerRef = useRef(null);
    const dropRef = useRef(null);
    const dropId = useId();
    const dienstenActive = path === '/diensten';

    useEffect(() => {
        const header = headerRef.current;
        if (!header) return undefined;

        const scroller = getScrollParent(header);
        const update = () => {
            setScrolled(getScrollY(scroller) > 28);
        };

        update();
        scroller.addEventListener('scroll', update, { passive: true });
        window.addEventListener('scroll', update, { passive: true });
        return () => {
            scroller.removeEventListener('scroll', update);
            window.removeEventListener('scroll', update);
        };
    }, [path]);

    useEffect(() => {
        if (!dienstenOpen) return undefined;

        const onPointer = (event) => {
            if (!dropRef.current?.contains(event.target)) {
                setDienstenOpen(false);
            }
        };
        const onKey = (event) => {
            if (event.key === 'Escape') setDienstenOpen(false);
        };

        document.addEventListener('pointerdown', onPointer);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('pointerdown', onPointer);
            document.removeEventListener('keydown', onKey);
        };
    }, [dienstenOpen]);

    useEffect(() => {
        setDienstenOpen(false);
    }, [path, serviceSlug, menuOpen]);

    const go = (target) => {
        setDienstenOpen(false);
        setMenuOpen(false);
        if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
        }
        onNavigate(target);
    };

    return (
        <>
            <header
                ref={headerRef}
                className={`tpl-skela-header is-${tone}${path === '/' ? ' is-home' : ''}${scrolled ? ' is-scrolled' : ''}`}
            >
                <div className="tpl-skela-header-inner">
                    <Logo onNavigate={onNavigate} variant="nav" />

                    <div className="tpl-skela-header-right">
                        <div className="tpl-skela-header-contact">
                            <span className="tpl-skela-header-contact-label">Direct contact:</span>
                            <a href={`mailto:${content.email}`}>
                                <Mail size={14} strokeWidth={2.25} aria-hidden />
                                {content.email}
                            </a>
                            <a href={content.phoneHref}>
                                <Phone size={14} strokeWidth={2.25} aria-hidden />
                                {content.phone}
                            </a>
                        </div>

                        <div className="tpl-skela-header-bar">
                            <nav className="tpl-skela-nav" aria-label="Hoofdnavigatie">
                                {content.nav.map((item) => {
                                    if (item.path === '/diensten') {
                                        return (
                                            <div
                                                key={item.path}
                                                className={`tpl-skela-nav-item has-drop${dienstenActive || dienstenOpen ? ' is-active' : ''}`}
                                                ref={dropRef}
                                                onMouseEnter={() => setDienstenOpen(true)}
                                                onMouseLeave={() => setDienstenOpen(false)}
                                            >
                                                <a
                                                    href="#/diensten"
                                                    className={`tpl-skela-nav-trigger${dienstenActive ? ' is-active' : ''}`}
                                                    aria-expanded={dienstenOpen}
                                                    aria-controls={dropId}
                                                    aria-haspopup="menu"
                                                    aria-current={
                                                        path === '/diensten' && !serviceSlug
                                                            ? 'page'
                                                            : undefined
                                                    }
                                                    onClick={(event) => {
                                                        event.preventDefault();
                                                        go('/diensten');
                                                    }}
                                                    onFocus={() => setDienstenOpen(true)}
                                                >
                                                    {item.label}
                                                    <ChevronDown
                                                        className="tpl-skela-nav-chevron"
                                                        size={15}
                                                        strokeWidth={2.25}
                                                        aria-hidden
                                                    />
                                                </a>
                                                <div
                                                    id={dropId}
                                                    className={`tpl-skela-nav-drop${dienstenOpen ? ' is-open' : ''}`}
                                                    role="menu"
                                                    aria-label="Diensten"
                                                >
                                                    {content.services.map((service) => (
                                                        <a
                                                            key={service.id}
                                                            href={`#${service.path}`}
                                                            role="menuitem"
                                                            className={
                                                                serviceSlug === service.slug
                                                                    ? 'is-active'
                                                                    : undefined
                                                            }
                                                            onClick={(event) => {
                                                                event.preventDefault();
                                                                go(service.path);
                                                            }}
                                                        >
                                                            {service.name}
                                                        </a>
                                                    ))}
                                                </div>
                                            </div>
                                        );
                                    }

                                    return (
                                        <a
                                            key={item.path}
                                            href={`#${item.path === '/' ? '/' : item.path}`}
                                            className={path === item.path ? 'is-active' : undefined}
                                            aria-current={path === item.path ? 'page' : undefined}
                                            onClick={(event) => {
                                                event.preventDefault();
                                                go(item.path);
                                            }}
                                        >
                                            {item.label}
                                        </a>
                                    );
                                })}
                            </nav>

                            <a
                                href={`#${content.ctaPath}`}
                                className="tpl-skela-btn tpl-skela-btn-primary tpl-skela-header-cta"
                                onClick={(event) => {
                                    event.preventDefault();
                                    go(content.ctaPath);
                                }}
                            >
                                {content.cta}
                                <ArrowUpRight className="tpl-skela-btn-arrow" size={18} strokeWidth={2} />
                            </a>

                            <button
                                type="button"
                                className={`tpl-skela-menu-toggle${menuOpen ? ' is-open' : ''}`}
                                aria-expanded={menuOpen}
                                aria-controls="skela-mobile-menu"
                                aria-label={menuOpen ? 'Menu sluiten' : 'Menu openen'}
                                onClick={() => setMenuOpen((open) => !open)}
                            >
                                <span />
                                <span />
                                <span />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {menuOpen ? (
                <div
                    id="skela-mobile-menu"
                    className="tpl-skela-mobile"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Menu"
                >
                    <nav className="tpl-skela-mobile-nav" aria-label="Mobiel">
                        {content.nav.map((item, index) => {
                            if (item.path === '/diensten') {
                                return (
                                    <div
                                        key={item.path}
                                        className="tpl-skela-mobile-group"
                                        style={{ animationDelay: `${80 + index * 50}ms` }}
                                    >
                                        <a
                                            href="#/diensten"
                                            className={dienstenActive && !serviceSlug ? 'is-active' : undefined}
                                            onClick={(event) => {
                                                event.preventDefault();
                                                go('/diensten');
                                            }}
                                        >
                                            <span>{String(index + 1).padStart(2, '0')}</span>
                                            {item.label}
                                        </a>
                                        <div className="tpl-skela-mobile-sub">
                                            {content.services.map((service) => (
                                                <a
                                                    key={service.id}
                                                    href={`#${service.path}`}
                                                    className={
                                                        serviceSlug === service.slug ? 'is-active' : undefined
                                                    }
                                                    onClick={(event) => {
                                                        event.preventDefault();
                                                        go(service.path);
                                                    }}
                                                >
                                                    {service.name}
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                );
                            }

                            return (
                                <a
                                    key={item.path}
                                    href={`#${item.path === '/' ? '/' : item.path}`}
                                    className={path === item.path ? 'is-active' : undefined}
                                    onClick={(event) => {
                                        event.preventDefault();
                                        go(item.path);
                                    }}
                                    style={{ animationDelay: `${80 + index * 50}ms` }}
                                >
                                    <span>{String(index + 1).padStart(2, '0')}</span>
                                    {item.label}
                                </a>
                            );
                        })}
                    </nav>
                    <a
                        href={`#${content.ctaPath}`}
                        className="tpl-skela-btn tpl-skela-btn-primary tpl-skela-mobile-cta"
                        onClick={(event) => {
                            event.preventDefault();
                            go(content.ctaPath);
                        }}
                    >
                        {content.cta}
                        <ArrowUpRight size={18} strokeWidth={2} />
                    </a>
                    <div className="tpl-skela-mobile-meta">
                        <p>{content.tagline}</p>
                        <p>www.skela.nl</p>
                    </div>
                </div>
            ) : null}
        </>
    );
}
