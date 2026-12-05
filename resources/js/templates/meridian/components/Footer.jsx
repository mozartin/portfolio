import { content } from '../content';

export default function Footer({ onNavigate }) {
    return (
        <footer className="tpl-meridian-footer">
            <div className="tpl-meridian-container tpl-meridian-footer-grid">
                <div>
                    <div className="tpl-meridian-wordmark">
                        <strong>{content.mark}</strong>
                        <small>{content.tagline}</small>
                    </div>
                    <p className="tpl-meridian-body" style={{ marginTop: 16, color: 'rgba(247,244,238,0.65)' }}>
                        Boutique commercial counsel for founders, boards, and family offices —
                        partner-led strategy and measured advocacy from Amsterdam.
                    </p>
                </div>
                <div>
                    <h3>Visit</h3>
                    <div className="tpl-meridian-footer-links">
                        <p>{content.address}</p>
                        <p>{content.hoursLabel}</p>
                        <a href={`tel:${content.phone.replace(/\s/g, '')}`}>{content.phone}</a>
                        <a href={`mailto:${content.email}`}>{content.email}</a>
                        <p>{content.linkedin}</p>
                    </div>
                </div>
                <div>
                    <h3>Explore</h3>
                    <div className="tpl-meridian-footer-links">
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
            <div className="tpl-meridian-container tpl-meridian-footer-bottom">
                <span>{content.footer.note}</span>
                <span>{content.footer.legal}</span>
            </div>
        </footer>
    );
}
