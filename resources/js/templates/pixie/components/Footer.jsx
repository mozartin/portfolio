import { content } from '../content';

export default function Footer({ onNavigate }) {
    return (
        <footer className="tpl-pix-footer">
            <div className="tpl-pix-container tpl-pix-footer-grid">
                <div>
                    <div className="tpl-pix-wordmark tpl-pix-wordmark-footer">
                        <span className="tpl-pix-mark-dot" aria-hidden />
                        <strong>{content.mark}</strong>
                    </div>
                    <p className="tpl-pix-body" style={{ marginTop: 16, maxWidth: '36ch' }}>
                        A sunny kids’ development centre and language school on the Prinsengracht —
                        language, art, robotics, music, and early play.
                    </p>
                </div>
                <div>
                    <h3>Visit</h3>
                    <div className="tpl-pix-footer-links">
                        <p>{content.address}</p>
                        <p>{content.hours}</p>
                        <a href={`tel:${content.phone.replace(/\s/g, '')}`}>{content.phone}</a>
                        <a href={`mailto:${content.email}`}>{content.email}</a>
                    </div>
                </div>
                <div>
                    <h3>Explore</h3>
                    <div className="tpl-pix-footer-links">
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
            <div className="tpl-pix-container tpl-pix-footer-bottom">
                <span>{content.footer.note}</span>
                <span>
                    {content.footer.legal} · {content.footer.privacy}
                </span>
            </div>
        </footer>
    );
}
