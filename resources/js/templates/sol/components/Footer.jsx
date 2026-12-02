import { content } from '../content';

export default function Footer({ onNavigate }) {
    return (
        <footer className="tpl-sol-footer">
            <div className="tpl-sol-container tpl-sol-footer-grid">
                <div>
                    <div className="tpl-sol-wordmark">
                        <strong>{content.mark}</strong>
                        <small>{content.tagline}</small>
                    </div>
                    <p className="tpl-sol-body" style={{ marginTop: 16 }}>
                        A yoga and pilates studio in Lisbon, tuned to the arc of the day — from
                        sunrise breath to moonlit restore.
                    </p>
                </div>
                <div>
                    <h3>Visit</h3>
                    <div className="tpl-sol-footer-links">
                        <p>{content.address}</p>
                        <p>{content.hours}</p>
                        <a href={`tel:${content.phone.replace(/\s/g, '')}`}>{content.phone}</a>
                        <a href={`mailto:${content.email}`}>{content.email}</a>
                    </div>
                </div>
                <div>
                    <h3>Explore</h3>
                    <div className="tpl-sol-footer-links">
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
            <div className="tpl-sol-container tpl-sol-footer-bottom">
                <span>{content.footer.note}</span>
                <span>
                    {content.footer.legal} · {content.footer.privacy}
                </span>
            </div>
        </footer>
    );
}
