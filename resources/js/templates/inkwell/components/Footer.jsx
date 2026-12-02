import { content } from '../content';

export default function Footer({ onNavigate }) {
    return (
        <footer className="tpl-ink-footer">
            <div className="tpl-ink-container tpl-ink-footer-grid">
                <div>
                    <div className="tpl-ink-wordmark">
                        <strong>{content.mark}</strong>
                        <small>{content.tagline}</small>
                    </div>
                    <p className="tpl-ink-body" style={{ marginTop: 16 }}>
                        Custom tattoos and ready flash on Kingsland Road. Four artists, sterile stations, and
                        sessions that start when they say they will.
                    </p>
                </div>
                <div>
                    <h3>Visit</h3>
                    <div className="tpl-ink-footer-links">
                        <p>{content.address}</p>
                        <p>{content.hoursLabel}</p>
                        <a href={`tel:${content.phone.replace(/\s/g, '')}`}>{content.phone}</a>
                        <a href={`mailto:${content.email}`}>{content.email}</a>
                        <p>{content.instagram}</p>
                    </div>
                </div>
                <div>
                    <h3>Explore</h3>
                    <div className="tpl-ink-footer-links">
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
            <div className="tpl-ink-container tpl-ink-footer-bottom">
                <span>{content.footer.note}</span>
                <span>{content.footer.legal}</span>
            </div>
        </footer>
    );
}
