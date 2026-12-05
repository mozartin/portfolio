import { ArrowUpRight } from 'lucide-react';
import { content } from '../content';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import BuildFrame from '../components/BuildFrame';
import CtaBand from '../components/CtaBand';

export default function OverOns({ onNavigate }) {
    const page = content.overOns;

    return (
        <div className="tpl-skela-page">
            <PageHero
                eyebrow={page.eyebrow}
                title={page.title}
                lede={page.lede}
                image={page.heroImage}
                alt={page.heroAlt}
            />

            <section className="tpl-skela-section tpl-skela-about-story">
                <div className="tpl-skela-container">
                    <div className="tpl-skela-about-story-grid">
                        <Reveal className="tpl-skela-about-story-copy">
                            <p className="tpl-skela-eyebrow">{page.storyEyebrow}</p>
                            <h2>{page.storyTitle}</h2>
                            <div className="tpl-skela-about-story-body">
                                {page.story.map((block) => (
                                    <p
                                        key={block.html.slice(0, 40)}
                                        dangerouslySetInnerHTML={{ __html: block.html }}
                                    />
                                ))}
                            </div>

                            <div className="tpl-skela-actions tpl-skela-about-ctas">
                                <a
                                    href={`#${content.ctaPath}`}
                                    className="tpl-skela-btn tpl-skela-btn-primary"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onNavigate(content.ctaPath);
                                    }}
                                >
                                    Offerte aanvragen
                                    <ArrowUpRight className="tpl-skela-btn-arrow" size={18} strokeWidth={2} />
                                </a>
                                <a
                                    href="#/contact"
                                    className="tpl-skela-btn tpl-skela-btn-secondary"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onNavigate('/contact');
                                    }}
                                >
                                    Contact
                                </a>
                            </div>
                        </Reveal>

                        <BuildFrame
                            src={page.storyImage}
                            alt={page.storyImageAlt}
                            width={720}
                            height={960}
                            delay={70}
                        />
                    </div>
                </div>
            </section>

            <section className="tpl-skela-section is-light">
                <div className="tpl-skela-container">
                    <Reveal>
                        <p className="tpl-skela-eyebrow">Werkwijze</p>
                        <h2>Drie fasen op de bouwplaats</h2>
                    </Reveal>
                    <div className="tpl-skela-grid-3" style={{ marginTop: 40 }}>
                        {page.werkwijze.map((item, i) => (
                            <Reveal key={item.title} delay={i * 60}>
                                <article className="tpl-skela-card">
                                    <span
                                        className="tpl-skela-mono"
                                        style={{
                                            display: 'block',
                                            color: 'var(--blue)',
                                            fontFamily: 'var(--font-display)',
                                            fontWeight: 750,
                                            marginBottom: 12,
                                        }}
                                    >
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                    <h3>{item.title}</h3>
                                    <p>{item.text}</p>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-skela-section">
                <div className="tpl-skela-container tpl-skela-split tpl-skela-about-kwaliteit">
                    <BuildFrame
                        src={page.kwaliteitImage}
                        alt={page.kwaliteitImageAlt}
                        width={1200}
                        height={900}
                    />
                    <Reveal delay={70}>
                        <p className="tpl-skela-eyebrow">Kwaliteit & veiligheid</p>
                        <h2>Geen claims zonder bron</h2>
                        <p className="tpl-skela-lede">{page.kwaliteit}</p>
                        <p className="tpl-skela-note">
                            Te bevestigen door eigenaar: {content.ownerConfirm.slice(0, 6).join(', ')}.
                        </p>
                    </Reveal>
                </div>
            </section>

            <CtaBand onNavigate={onNavigate} />
        </div>
    );
}
