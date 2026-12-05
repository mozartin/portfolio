import { PawPrint } from 'lucide-react';
import { content } from '../content';

export default function Footer({ onNavigate }) {
    return (
        <footer className="tpl-wagz-footer">
            <div className="tpl-wagz-container tpl-wagz-footer-grid">
                <div>
                    <div className="tpl-wagz-wordmark is-footer">
                        <span className="tpl-wagz-mark-icon" aria-hidden>
                            <PawPrint size={20} strokeWidth={2.25} />
                        </span>
                        <span>
                            <strong>{content.mark}</strong>
                            <small>{content.tagline}</small>
                        </span>
                    </div>
                    <p className="tpl-wagz-body" style={{ marginTop: 16 }}>
                        Fresh, friendly grooming on Twijnstraat — mint walls, sunny accents, and packages you can price before you book.
                    </p>
                </div>
                <div>
                    <h3>Visit</h3>
                    <div className="tpl-wagz-footer-links">
                        <p>{content.address}</p>
                        <p>{content.hoursLabel}</p>
                        <a href={`tel:${content.phone.replace(/\s/g, '')}`}>{content.phone}</a>
                        <a href={`mailto:${content.email}`}>{content.email}</a>
                        <p>{content.instagram}</p>
                    </div>
                </div>
                <div>
                    <h3>Explore</h3>
                    <div className="tpl-wagz-footer-links">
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
            <div className="tpl-wagz-container tpl-wagz-footer-bottom">
                <span>{content.footer.note}</span>
                <span>{content.footer.legal}</span>
            </div>
        </footer>
    );
}
