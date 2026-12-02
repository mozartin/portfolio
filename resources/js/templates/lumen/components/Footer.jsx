import { content } from '../content';

export default function Footer({ onNavigate }) {
    return (
        <footer className="tpl-lumen-footer">
            <div className="tpl-lumen-container tpl-lumen-footer-grid">
                <div>
                    <div className="tpl-lumen-wordmark">
                        <strong>{content.mark}</strong>
                        <small>{content.tagline}</small>
                    </div>
                    <p className="tpl-lumen-body" style={{ marginTop: 16 }}>
                        Editorial photography for weddings, portraits, and brands — light held still in Hackney,
                        London.
                    </p>
                </div>
                <div>
                    <h3>Visit</h3>
                    <div className="tpl-lumen-footer-links">
                        <p>{content.address}</p>
                        <p>{content.hoursLabel}</p>
                        <a href={`tel:${content.phone.replace(/\s/g, '')}`}>{content.phone}</a>
                        <a href={`mailto:${content.email}`}>{content.email}</a>
                        <p>{content.instagram}</p>
                    </div>
                </div>
                <div>
                    <h3>Explore</h3>
                    <div className="tpl-lumen-footer-links">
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
            <div className="tpl-lumen-container tpl-lumen-footer-bottom">
                <span>{content.footer.note}</span>
                <span>{content.footer.legal}</span>
            </div>
        </footer>
    );
}
