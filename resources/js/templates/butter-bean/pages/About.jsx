import Reveal from '../components/Reveal';
import { content } from '../content';

export default function About() {
    const { about } = content;

    return (
        <div className="tpl-bb-page">
            <section className="tpl-bb-section tpl-bb-intro-split">
                <div className="tpl-bb-container">
                    <div className="tpl-bb-split">
                        <div className="tpl-bb-media tpl-bb-media-round">
                            <img
                                src={about.heroImage}
                                alt={about.heroAlt}
                                width={1200}
                                height={960}
                                fetchpriority="high"
                            />
                        </div>
                        <div className="tpl-bb-intro-copy">
                            <p className="tpl-bb-eyebrow">{about.eyebrow}</p>
                            <h1>{about.title}</h1>
                            <p className="tpl-bb-lede">{about.lede}</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="tpl-bb-section">
                <div className="tpl-bb-container tpl-bb-chapters">
                    {about.chapters.map((chapter, index) => (
                        <Reveal key={chapter.title} delay={index * 80}>
                            <article className={`tpl-bb-chapter${index % 2 ? ' is-flip' : ''}`}>
                                <div className="tpl-bb-media">
                                    <img
                                        src={chapter.image}
                                        alt={chapter.alt}
                                        loading="lazy"
                                        width={1000}
                                        height={800}
                                    />
                                </div>
                                <div>
                                    <p className="tpl-bb-eyebrow">Chapter {index + 1}</p>
                                    <h2>{chapter.title}</h2>
                                    <p className="tpl-bb-lede">{chapter.body}</p>
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </section>

            <section className="tpl-bb-section tpl-bb-section-cream">
                <div className="tpl-bb-container">
                    <Reveal>
                        <div className="tpl-bb-section-head">
                            <p className="tpl-bb-eyebrow">{about.team.eyebrow}</p>
                            <h2>{about.team.title}</h2>
                        </div>
                    </Reveal>
                    <div className="tpl-bb-team-grid">
                        {about.team.members.map((member, index) => (
                            <Reveal key={member.name} delay={index * 90}>
                                <article className="tpl-bb-team-card">
                                    <div className="tpl-bb-team-media">
                                        <img
                                            src={member.image}
                                            alt={member.alt}
                                            loading="lazy"
                                            width={640}
                                            height={800}
                                        />
                                    </div>
                                    <h3>{member.name}</h3>
                                    <p className="tpl-bb-team-role">{member.role}</p>
                                    <p>{member.bio}</p>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-bb-section">
                <div className="tpl-bb-container">
                    <div className="tpl-bb-values">
                        {about.values.map((value, index) => (
                            <Reveal key={value.title} delay={index * 80}>
                                <article className="tpl-bb-value-card">
                                    <span className="tpl-bb-sticker" style={{ '--rot': `${-4 + index * 4}deg` }}>
                                        0{index + 1}
                                    </span>
                                    <h3>{value.title}</h3>
                                    <p>{value.body}</p>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
