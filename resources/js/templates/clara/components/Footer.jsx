import { content } from '../content';

export default function Footer({ onNavigate }) {
    return (
        <footer className="tpl-clara-footer">
            <div className="tpl-clara-container tpl-clara-footer-grid">
                <div>
                    <div className="tpl-clara-wordmark">
                        <strong>{content.mark}</strong>
                        <small>{content.tagline}</small>
                    </div>
                    <p className="tpl-clara-body" style={{ marginTop: 16 }}>
                        Calm, bright dentistry on the Herengracht — digital planning, honest pricing, and a team that never rushes your questions.
                    </p>
                </div>
                <div>
                    <h3>Visit</h3>
                    <div className="tpl-clara-footer-links">
                        <p>{content.address}</p>
                        <p>{content.hoursLabel}</p>
                        <a href={`tel:${content.phone.replace(/\s/g, '')}`}>{content.phone}</a>
                        <a href={`mailto:${content.email}`}>{content.email}</a>
                        <p>{content.instagram}</p>
                    </div>
                </div>
                <div>
                    <h3>Explore</h3>
                    <div className="tpl-clara-footer-links">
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
            <div className="tpl-clara-container tpl-clara-footer-bottom">
                <span>{content.footer.note}</span>
                <span>{content.footer.legal}</span>
            </div>
        </footer>
    );
}
