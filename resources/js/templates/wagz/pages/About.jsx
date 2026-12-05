import Reveal from '../components/Reveal';
import { content } from '../content';

export default function About({ onNavigate }) {
    const { about } = content;

    return (
        <div className="tpl-wagz-page">
            <section className="tpl-wagz-hero tpl-wagz-hero-page">
                <div className="tpl-wagz-hero-media">
                    <img
                        src={about.heroImage}
                        alt={about.heroAlt}
                        width={1800}
                        height={1100}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-wagz-hero-shade" aria-hidden />
                <div className="tpl-wagz-container tpl-wagz-hero-copy">
                    <p className="tpl-wagz-eyebrow is-on-dark">{about.eyebrow}</p>
                    <h1>{about.title}</h1>
                    <p className="tpl-wagz-lede is-on-dark">{about.lede}</p>
                </div>
            </section>

            <section className="tpl-wagz-section">
                <div className="tpl-wagz-container">
                    <Reveal>
                        <div className="tpl-wagz-split is-reverse">
                            <div className="tpl-wagz-media tpl-wagz-media-round">
                                <img
                                    src={about.story.image}
                                    alt={about.story.alt}
                                    loading="lazy"
                                    width={1600}
                                    height={1100}
                                />
                            </div>
                            <div>
                                <p className="tpl-wagz-eyebrow">Our story</p>
                                <h2>{about.story.title}</h2>
                                <p className="tpl-wagz-lede">{about.story.body}</p>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-wagz-section tpl-wagz-section-mint">
                <div className="tpl-wagz-container">
                    <Reveal>
                        <div className="tpl-wagz-section-head">
                            <p className="tpl-wagz-eyebrow">{about.team.eyebrow}</p>
                            <h2>{about.team.title}</h2>
                        </div>
                    </Reveal>
                    <div className="tpl-wagz-team-grid">
                        {about.team.members.map((member, index) => (
                            <Reveal key={member.name} delay={index * 80}>
                                <article className="tpl-wagz-team-card">
                                    <div className="tpl-wagz-team-media">
                                        <img
                                            src={member.image}
                                            alt={member.alt}
                                            loading="lazy"
                                            width={900}
                                            height={1100}
                                        />
                                    </div>
                                    <h3>{member.name}</h3>
                                    <p className="tpl-wagz-team-role">{member.role}</p>
                                    <p>{member.bio}</p>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-wagz-section">
                <div className="tpl-wagz-container">
                    <Reveal>
                        <div className="tpl-wagz-section-head">
                            <p className="tpl-wagz-eyebrow">{about.gallery.eyebrow}</p>
                            <h2>{about.gallery.title}</h2>
                        </div>
                    </Reveal>
                    <div className="tpl-wagz-gallery">
                        {about.gallery.items.map((item, index) => (
                            <Reveal key={item.src} delay={(index % 3) * 60} className="tpl-wagz-gallery-item">
                                <img src={item.src} alt={item.alt} loading="lazy" width={1000} height={1000} />
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-wagz-section tpl-wagz-section-sun">
                <div className="tpl-wagz-container tpl-wagz-hours-grid">
                    <Reveal>
                        <div>
                            <p className="tpl-wagz-eyebrow">Visit us</p>
                            <h2>Location & hours</h2>
                            <p className="tpl-wagz-lede">{content.address}</p>
                            <p className="tpl-wagz-lede">{content.phone}</p>
                            <button
                                type="button"
                                className="tpl-wagz-btn tpl-wagz-btn-primary tpl-wagz-btn-wiggle"
                                onClick={() => onNavigate('/book')}
                            >
                                Book with the team
                            </button>
                        </div>
                    </Reveal>
                    <Reveal delay={80}>
                        <ul className="tpl-wagz-hours">
                            {content.hours.map((row) => (
                                <li key={row.day}>
                                    <span>{row.day}</span>
                                    <strong>{row.time}</strong>
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
