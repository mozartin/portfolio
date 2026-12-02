import Reveal from '../components/Reveal';
import { content } from '../content';

export default function Teachers({ onNavigate }) {
    const { teachers } = content;

    return (
        <div className="tpl-sol-page">
            <section className="tpl-sol-page-hero">
                <div className="tpl-sol-container tpl-sol-page-hero-grid">
                    <div>
                        <p className="tpl-sol-eyebrow">{teachers.eyebrow}</p>
                        <h1>{teachers.title}</h1>
                        <p className="tpl-sol-lede">{teachers.lede}</p>
                    </div>
                    <div className="tpl-sol-media tpl-sol-arch">
                        <img
                            src={teachers.heroImage}
                            alt={teachers.heroAlt}
                            width={1200}
                            height={960}
                            fetchpriority="high"
                        />
                    </div>
                </div>
            </section>

            <section className="tpl-sol-section" style={{ paddingTop: 0 }}>
                <div className="tpl-sol-container">
                    <Reveal>
                        <div className="tpl-sol-grid-2">
                            <div className="tpl-sol-media tpl-sol-arch">
                                <img
                                    src={teachers.storyImage}
                                    alt={teachers.storyAlt}
                                    loading="lazy"
                                    width={1100}
                                    height={880}
                                />
                            </div>
                            <div>
                                <p className="tpl-sol-eyebrow">{teachers.storyEyebrow}</p>
                                <h2>{teachers.storyTitle}</h2>
                                <p className="tpl-sol-lede" style={{ marginTop: 12 }}>
                                    {teachers.storyBody}
                                </p>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-sol-section tpl-sol-team-section" style={{ paddingTop: 0 }}>
                <div className="tpl-sol-container">
                    <Reveal>
                        <p className="tpl-sol-eyebrow">{teachers.listEyebrow}</p>
                        <h2>{teachers.listTitle}</h2>
                    </Reveal>
                    <div className="tpl-sol-grid-4 tpl-sol-team-grid">
                        {teachers.people.map((person, index) => (
                            <Reveal key={person.id} delay={index * 70}>
                                <article className="tpl-sol-teacher">
                                    <div className="tpl-sol-media tpl-sol-arch tpl-sol-teacher-photo">
                                        <img
                                            src={person.image}
                                            alt={person.alt}
                                            loading="lazy"
                                            width={800}
                                            height={1000}
                                        />
                                    </div>
                                    <div className="tpl-sol-teacher-body">
                                        <h3>{person.name}</h3>
                                        <p className="tpl-sol-teacher-role">{person.role}</p>
                                        <p className="tpl-sol-teacher-bio">{person.bio}</p>
                                        <span className="tpl-sol-signature">
                                            Signature · {person.signature}
                                        </span>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-sol-section" style={{ paddingTop: 0 }}>
                <div className="tpl-sol-container">
                    <Reveal>
                        <p className="tpl-sol-eyebrow">{teachers.valuesEyebrow}</p>
                        <h2>{teachers.valuesTitle}</h2>
                    </Reveal>
                    <div className="tpl-sol-grid-3" style={{ marginTop: 32 }}>
                        {teachers.values.map((value, index) => (
                            <Reveal key={value.title} delay={index * 70}>
                                <article className="tpl-sol-value">
                                    <h3>{value.title}</h3>
                                    <p className="tpl-sol-body">{value.body}</p>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                    <div className="tpl-sol-actions">
                        <a
                            href="#/schedule"
                            className="tpl-sol-btn tpl-sol-btn-primary"
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate('/schedule');
                            }}
                        >
                            See who teaches when
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
