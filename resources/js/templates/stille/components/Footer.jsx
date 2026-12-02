import { content } from '../content';

export default function Footer({ onNavigate }) {
    return (
        <footer className="tpl-stille-footer">
            <div className="tpl-stille-container tpl-stille-footer-grid">
                <div>
                    <div className="tpl-stille-wordmark">
                        <strong>{content.mark}</strong>
                        <small>{content.tagline}</small>
                    </div>
                    <p className="tpl-stille-body" style={{ marginTop: 16 }}>
                        A calm psychological practice on Keizersgracht — for anxiety, relationships,
                        burnout, and the quieter work of self-worth.
                    </p>
                </div>
                <div>
                    <h3>Visit</h3>
                    <div className="tpl-stille-footer-links">
                        <p>{content.address}</p>
                        <p>{content.hours}</p>
                        <a href={`tel:${content.phone.replace(/\s/g, '')}`}>{content.phone}</a>
                        <a href={`mailto:${content.email}`}>{content.email}</a>
                    </div>
                </div>
                <div>
                    <h3>Explore</h3>
                    <div className="tpl-stille-footer-links">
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
            <div className="tpl-stille-container tpl-stille-footer-bottom">
                <span>{content.footer.note}</span>
                <span>
                    {content.footer.legal} · {content.footer.privacy}
                </span>
            </div>
        </footer>
    );
}
