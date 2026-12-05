import { content } from '../content';

export default function Footer({ onNavigate }) {
    return (
        <footer className="tpl-slab-footer">
            <div className="tpl-slab-container">
                <div className="tpl-slab-footer-top">
                    <div className="tpl-slab-footer-brand">
                        <p className="tpl-slab-wordmark-footer">
                            <strong>{content.mark}</strong>
                        </p>
                        <p className="tpl-slab-footer-tag">{content.tagline}</p>
                        <p className="tpl-slab-mono">{content.addressShort}</p>
                    </div>
                    <nav className="tpl-slab-footer-nav" aria-label="Footer">
                        {content.footer.links.map((link) => (
                            <a
                                key={link.path}
                                href={`#${link.path}`}
                                onClick={(event) => {
                                    event.preventDefault();
                                    onNavigate(link.path);
                                }}
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>
                    <div className="tpl-slab-footer-contact">
                        <a href={`mailto:${content.email}`}>{content.email}</a>
                        <a href={`tel:${content.phone.replace(/\s/g, '')}`}>{content.phone}</a>
                        <p className="tpl-slab-mono">{content.instagram}</p>
                    </div>
                </div>
                <div className="tpl-slab-footer-bottom">
                    <p>{content.footer.note}</p>
                    <p className="tpl-slab-mono">© {new Date().getFullYear()} Slab Studio</p>
                </div>
            </div>
        </footer>
    );
}
