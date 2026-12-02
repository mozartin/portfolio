import { content } from '../content';
import StatusBadge from './StatusBadge';

export default function Footer({ onNavigate }) {
    return (
        <footer className="tpl-brass-footer">
            <div className="tpl-brass-container tpl-brass-footer-grid">
                <div>
                    <div className="tpl-brass-wordmark">
                        <strong>{content.mark}</strong>
                        <small>{content.tagline}</small>
                    </div>
                    <p className="tpl-brass-body" style={{ marginTop: 16 }}>
                        Precision fades and classic weight on Redchurch Street. Brass fittings, bone leather, and
                        chairs that run on time.
                    </p>
                    <div style={{ marginTop: 16 }}>
                        <StatusBadge />
                    </div>
                </div>
                <div>
                    <h3>Visit</h3>
                    <div className="tpl-brass-footer-links">
                        <p>{content.address}</p>
                        <p>{content.hoursLabel}</p>
                        <a href={`tel:${content.phone.replace(/\s/g, '')}`}>{content.phone}</a>
                        <a href={`mailto:${content.email}`}>{content.email}</a>
                        <p>{content.instagram}</p>
                    </div>
                </div>
                <div>
                    <h3>Explore</h3>
                    <div className="tpl-brass-footer-links">
                        {content.nav.map((item) => (
                            <a
                                key={item.path}
                                href={`#${item.path === '/' ? '/' : item.path}`}
                                onClick={(event) => {
                                    event.preventDefault();
                                    onNavigate(item.path);
                                }}
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
            <div className="tpl-brass-container tpl-brass-footer-bottom">
                <span>{content.footer.note}</span>
                <span>{content.footer.legal}</span>
            </div>
        </footer>
    );
}
