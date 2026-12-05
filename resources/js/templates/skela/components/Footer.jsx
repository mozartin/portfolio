import { content } from '../content';
import Logo from './Logo';

export default function Footer({ onNavigate }) {
    return (
        <footer className="tpl-skela-footer">
            <div className="tpl-skela-container">
                <div className="tpl-skela-footer-grid">
                    <div>
                        <Logo onNavigate={onNavigate} variant="footer" />
                        <p style={{ marginTop: 20 }}>{content.footer.blurb}</p>
                        {(content.phone || content.email) && (
                            <p style={{ marginTop: 12, fontSize: 15 }}>
                                {content.phone ? (
                                    <a href={content.phoneHref}>{content.phone}</a>
                                ) : null}
                                {content.phone && content.email ? ' · ' : null}
                                {content.email ? (
                                    <a href={`mailto:${content.email}`}>{content.email}</a>
                                ) : null}
                            </p>
                        )}
                        <p style={{ marginTop: 12, fontSize: 14 }}>{content.footer.confirmNote}</p>
                    </div>
                    <div>
                        <h4>Sitemap</h4>
                        <ul>
                            {content.nav.map((item) => (
                                <li key={item.path}>
                                    <a
                                        href={`#${item.path === '/' ? '/' : item.path}`}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            onNavigate(item.path);
                                        }}
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                            <li>
                                <a
                                    href={`#${content.ctaPath}`}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onNavigate(content.ctaPath);
                                    }}
                                >
                                    {content.cta}
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4>Diensten</h4>
                        <ul>
                            {content.services.map((service) => (
                                <li key={service.id}>
                                    <a
                                        href={`#${service.path}`}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            onNavigate(service.path);
                                        }}
                                    >
                                        {service.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="tpl-skela-footer-bottom">
                    <span>
                        © {content.copyrightYear}–{new Date().getFullYear()} {content.mark}
                    </span>
                    <span>{content.tagline}</span>
                </div>
            </div>
        </footer>
    );
}
