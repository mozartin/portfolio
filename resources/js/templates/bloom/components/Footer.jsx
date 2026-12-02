import { content } from '../content';

export default function Footer({ onNavigate }) {
    return (
        <footer className="tpl-bloom-footer">
            <div className="tpl-bloom-container tpl-bloom-footer-grid">
                <div>
                    <div className="tpl-bloom-wordmark">
                        <strong>{content.mark}</strong>
                        <small>{content.tagline}</small>
                    </div>
                    <p className="tpl-bloom-body" style={{ marginTop: 16 }}>
                        Soft glossy sets on Prinsengracht. Build your design, book your chair, leave with light on your nails.
                    </p>
                </div>
                <div>
                    <h3>Visit</h3>
                    <div className="tpl-bloom-footer-links">
                        <p>{content.address}</p>
                        <p>{content.hours}</p>
                        <a href={`tel:${content.phone.replace(/\s/g, '')}`}>{content.phone}</a>
                        <a href={`mailto:${content.email}`}>{content.email}</a>
                        <p>{content.instagram}</p>
                    </div>
                </div>
                <div>
                    <h3>Explore</h3>
                    <div className="tpl-bloom-footer-links">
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
            <div className="tpl-bloom-container tpl-bloom-footer-bottom">
                <span>{content.footer.note}</span>
                <span>{content.footer.legal}</span>
            </div>
        </footer>
    );
}
