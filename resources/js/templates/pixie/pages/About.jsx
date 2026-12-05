import Reveal from '../components/Reveal';
import FloatingShapes from '../components/FloatingShapes';
import { ShieldCheck, HeartHandshake, Users } from 'lucide-react';
import { content } from '../content';

const safetyIcons = [ShieldCheck, HeartHandshake, Users];

export default function About({ onNavigate }) {
    const page = content.about;

    return (
        <div className="tpl-pix-page">
            <section className="tpl-pix-page-hero">
                <FloatingShapes variant="page" />
                <div className="tpl-pix-container tpl-pix-page-hero-grid">
                    <div>
                        <p className="tpl-pix-eyebrow">{page.eyebrow}</p>
                        <h1>{page.title}</h1>
                        <p className="tpl-pix-lede">{page.lede}</p>
                    </div>
                    <div className="tpl-pix-media tpl-pix-media-blob">
                        <img
                            src={page.heroImage}
                            alt={page.heroAlt}
                            width={1400}
                            height={1000}
                            fetchpriority="high"
                        />
                    </div>
                </div>
            </section>

            <section className="tpl-pix-section">
                <div className="tpl-pix-container">
                    <div className="tpl-pix-story">
                    <Reveal>
                        <h2>{page.storyTitle}</h2>
                    </Reveal>
                    {page.storyBody.map((para, index) => (
                        <Reveal key={para.slice(0, 24)} delay={index * 60}>
                            <p className="tpl-pix-body tpl-pix-prose">{para}</p>
                        </Reveal>
                    ))}
                    <div className="tpl-pix-value-row">
                        {page.values.map((value) => (
                            <div key={value.label} className="tpl-pix-value">
                                <span className="tpl-pix-sticker tpl-pix-sticker-static">{value.label}</span>
                                <p>{value.body}</p>
                            </div>
                        ))}
                    </div>
                    </div>
                </div>
            </section>

            <section className="tpl-pix-section tpl-pix-section-tint">
                <div className="tpl-pix-container tpl-pix-split">
                    <Reveal>
                        <div>
                            <p className="tpl-pix-eyebrow">{page.safetyEyebrow}</p>
                            <h2>{page.safetyTitle}</h2>
                            <ul className="tpl-pix-safety-list">
                                {page.safetyPoints.map((point, index) => {
                                    const Icon = safetyIcons[index] || ShieldCheck;
                                    return (
                                        <li key={point.title}>
                                            <span className="tpl-pix-icon-wrap" aria-hidden>
                                                <Icon size={22} strokeWidth={2.2} />
                                            </span>
                                            <div>
                                                <strong>{point.title}</strong>
                                                <p>{point.body}</p>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </Reveal>
                    <Reveal delay={80}>
                        <div className="tpl-pix-media tpl-pix-media-round">
                            <img
                                src={page.safetyImage}
                                alt={page.safetyAlt}
                                loading="lazy"
                                width={1200}
                                height={900}
                            />
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-pix-section">
                <div className="tpl-pix-container">
                    <Reveal>
                        <p className="tpl-pix-eyebrow">{page.teamEyebrow}</p>
                        <h2>{page.teamTitle}</h2>
                        <p className="tpl-pix-lede">{page.teamLede}</p>
                    </Reveal>
                    <div className="tpl-pix-team-grid">
                        {page.teachers.map((teacher, index) => (
                            <Reveal key={teacher.name} delay={index * 60}>
                                <article className="tpl-pix-teacher">
                                    <div className="tpl-pix-teacher-photo">
                                        <img
                                            src={teacher.image}
                                            alt={teacher.alt}
                                            loading="lazy"
                                            width={640}
                                            height={800}
                                        />
                                    </div>
                                    <div className="tpl-pix-teacher-body">
                                        <p className="tpl-pix-program-badge">{teacher.focus}</p>
                                        <h3>{teacher.name}</h3>
                                        <p className="tpl-pix-teacher-role">{teacher.role}</p>
                                        <p className="tpl-pix-body">{teacher.bio}</p>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                    <div className="tpl-pix-actions" style={{ marginTop: 48 }}>
                        <button
                            type="button"
                            className="tpl-pix-btn tpl-pix-btn-primary"
                            onClick={() => onNavigate('/book')}
                        >
                            Meet us at a trial
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
