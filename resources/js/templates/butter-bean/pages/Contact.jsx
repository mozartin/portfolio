import ContactForm from '../components/ContactForm';
import OpenBadge from '../components/OpenBadge';
import Reveal from '../components/Reveal';
import { content } from '../content';

export default function Contact() {
    const { contact } = content;

    return (
        <div className="tpl-bb-page">
            <section className="tpl-bb-page-hero">
                <div className="tpl-bb-page-hero-media">
                    <img
                        src={contact.heroImage}
                        alt={contact.heroAlt}
                        width={1600}
                        height={900}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-bb-container tpl-bb-page-hero-copy">
                    <p className="tpl-bb-eyebrow">{contact.eyebrow}</p>
                    <h1>{contact.title}</h1>
                    <p className="tpl-bb-lede">{contact.lede}</p>
                </div>
            </section>

            <section className="tpl-bb-section">
                <div className="tpl-bb-container tpl-bb-split">
                    <Reveal>
                        <div className="tpl-bb-visit-card">
                            <div className="tpl-bb-visit-top">
                                <p className="tpl-bb-eyebrow">Location &amp; hours</p>
                                <OpenBadge />
                            </div>
                            <h2>{content.address}</h2>
                            <p className="tpl-bb-lede">{contact.mapNote}</p>
                            <ul className="tpl-bb-hours">
                                {content.hours.map((row) => (
                                    <li key={row.day}>
                                        <span>{row.day}</span>
                                        <strong>{row.time}</strong>
                                    </li>
                                ))}
                            </ul>
                            <div className="tpl-bb-visit-links">
                                <a href={`tel:${content.phone.replace(/\s/g, '')}`}>{content.phone}</a>
                                <a href={`mailto:${content.email}`}>{content.email}</a>
                                <p>{content.instagram}</p>
                            </div>
                            <div className="tpl-bb-media tpl-bb-media-round" style={{ marginTop: 32 }}>
                                <img
                                    src="/images/templates/butter-bean/interior.jpg"
                                    alt="Café interior on Twijnstraat"
                                    loading="lazy"
                                    width={900}
                                    height={700}
                                />
                            </div>
                        </div>
                    </Reveal>
                    <Reveal delay={100}>
                        <div className="tpl-bb-form-panel">
                            <h2>{contact.formTitle}</h2>
                            <p className="tpl-bb-lede">{contact.formLede}</p>
                            <ContactForm />
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
