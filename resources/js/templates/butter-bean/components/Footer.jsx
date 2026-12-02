import { content } from '../content';

export default function Footer({ onNavigate }) {
    return (
        <footer className="tpl-bb-footer">
            <div className="tpl-bb-container tpl-bb-footer-grid">
                <div>
                    <div className="tpl-bb-wordmark">
                        <strong>Butter &amp; Bean</strong>
                        <small>{content.tagline}</small>
                    </div>
                    <p className="tpl-bb-body tpl-bb-footer-lede">
                        Specialty café and bakery on Twijnstraat. Laminated dough, careful espresso, and a
                        free stool when you need one.
                    </p>
                </div>
                <div>
                    <h3>Visit</h3>
                    <div className="tpl-bb-footer-links">
                        <p>{content.address}</p>
                        <p>{content.hoursShort}</p>
                        <a href={`tel:${content.phone.replace(/\s/g, '')}`}>{content.phone}</a>
                        <a href={`mailto:${content.email}`}>{content.email}</a>
                        <p>{content.instagram}</p>
                    </div>
                </div>
                <div>
                    <h3>Explore</h3>
                    <div className="tpl-bb-footer-links">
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
            <div className="tpl-bb-container tpl-bb-footer-bottom">
                <span>{content.footer.note}</span>
                <span>{content.footer.legal}</span>
            </div>
        </footer>
    );
}
