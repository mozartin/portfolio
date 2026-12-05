import { content } from '../content';

const VARIANTS = {
    nav: { width: 280, height: 110 },
    footer: { width: 140, height: 48 },
};

export default function Logo({ onNavigate, className = '', variant = 'nav' }) {
    const size = VARIANTS[variant] ?? VARIANTS.nav;

    return (
        <a
            href="#/"
            className={`tpl-skela-logo-plate is-${variant}${className ? ` ${className}` : ''}`}
            aria-label={`${content.mark} — ${content.tagline}`}
            onClick={(event) => {
                event.preventDefault();
                onNavigate('/');
            }}
        >
            <img
                src={content.logo}
                alt={content.logoAlt}
                width={size.width}
                height={size.height}
            />
        </a>
    );
}
