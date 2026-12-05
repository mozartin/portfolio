import { content } from '../content';

export default function Footer({ onNavigate }) {
    return (
        <footer className="tpl-eclat-footer">
            <div className="tpl-eclat-container tpl-eclat-footer-grid">
                <div>
                    <div className="tpl-eclat-wordmark">
                        <strong>{content.mark}</strong>
                        <small>{content.tagline}</small>
                    </div>
                    <p className="tpl-eclat-body" style={{ marginTop: 16, color: 'rgba(251,248,243,0.72)' }}>
                        Quiet luxury skincare on the Keizersgracht — barrier-first protocols, portrait-led
                        results, and rituals you will actually keep.
                    </p>
                </div>
                <div>
                    <h3>Visit</h3>
                    <div className="tpl-eclat-footer-links">
                        <p>{content.address}</p>
                        <p>{content.hoursLabel}</p>
                        <a href={`tel:${content.phone.replace(/\s/g, '')}`}>{content.phone}</a>
                        <a href={`mailto:${content.email}`}>{content.email}</a>
                        <p>{content.instagram}</p>
                    </div>
                </div>
                <div>
                    <h3>Explore</h3>
                    <div className="tpl-eclat-footer-links">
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
            <div className="tpl-eclat-container tpl-eclat-footer-bottom">
                <span>{content.footer.note}</span>
                <span>{content.footer.legal}</span>
            </div>
        </footer>
    );
}
