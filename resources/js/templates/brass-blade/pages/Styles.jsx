import { useMemo, useState } from 'react';
import Reveal from '../components/Reveal';
import { content, formatGbp } from '../content';

export default function Styles({ onNavigate }) {
    const { styles } = content;
    const [filter, setFilter] = useState('all');

    const looks = useMemo(() => {
        if (filter === 'all') return styles.looks;
        return styles.looks.filter((look) => look.style === filter);
    }, [filter, styles.looks]);

    return (
        <div className="tpl-brass-page">
            <section className="tpl-brass-page-hero">
                <div className="tpl-brass-container tpl-brass-page-hero-grid">
                    <div>
                        <p className="tpl-brass-eyebrow">{styles.eyebrow}</p>
                        <h1>{styles.title}</h1>
                        <p className="tpl-brass-lede">{styles.lede}</p>
                    </div>
                    <div className="tpl-brass-media tpl-brass-media-frame tpl-brass-media-wide">
                        <img src={styles.heroImage} alt={styles.heroAlt} width={1400} height={933} />
                    </div>
                </div>
            </section>

            <section className="tpl-brass-section">
                <div className="tpl-brass-container">
                    <Reveal>
                        <p className="tpl-brass-eyebrow">Gallery</p>
                        <h2>Filter the lookbook</h2>
                    </Reveal>

                    <div className="tpl-brass-filters" role="tablist" aria-label="Style filters">
                        {styles.filters.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                role="tab"
                                aria-selected={filter === item.id}
                                className={`tpl-brass-filter${filter === item.id ? ' is-active' : ''}`}
                                onClick={() => setFilter(item.id)}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>

                    {looks.length === 0 ? (
                        <div className="tpl-brass-empty" role="status">
                            No looks in this filter yet — try another style.
                        </div>
                    ) : (
                        <div className="tpl-brass-looks" key={filter}>
                            {looks.map((look) => (
                                <figure key={look.id} className="tpl-brass-look">
                                    <img
                                        src={look.image}
                                        alt={look.alt}
                                        loading="lazy"
                                        width={900}
                                        height={1200}
                                    />
                                    <figcaption>
                                        <span className="tpl-brass-look-tag">{look.style}</span>
                                        {look.title}
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <section className="tpl-brass-section" style={{ paddingTop: 0 }}>
                <div className="tpl-brass-container">
                    <Reveal>
                        <p className="tpl-brass-eyebrow">Memberships</p>
                        <h2>Keep the edge without the scramble</h2>
                        <p className="tpl-brass-lede">
                            Monthly plans for men who refuse the mid-month “do I look scruffy” spiral. Cancel
                            anytime before renewal.
                        </p>
                    </Reveal>
                    <div className="tpl-brass-memberships">
                        {styles.memberships.map((plan, index) => (
                            <Reveal key={plan.id} delay={index * 80}>
                                <article
                                    className={`tpl-brass-member${plan.featured ? ' is-featured' : ''}`}
                                >
                                    <p className="tpl-brass-eyebrow" style={{ margin: 0 }}>
                                        {plan.featured ? 'Most booked' : 'Plan'}
                                    </p>
                                    <h3 style={{ margin: 0 }}>{plan.name}</h3>
                                    <div className="tpl-brass-member-price">
                                        <strong>{formatGbp(plan.price)}</strong>
                                        <span className="tpl-brass-duration">{plan.cadence}</span>
                                    </div>
                                    <p className="tpl-brass-body">{plan.detail}</p>
                                    <ul>
                                        {plan.perks.map((perk) => (
                                            <li key={perk}>{perk}</li>
                                        ))}
                                    </ul>
                                    <button
                                        type="button"
                                        className={`tpl-brass-btn ${plan.featured ? 'tpl-brass-btn-primary' : 'tpl-brass-btn-secondary'}`}
                                        onClick={() => onNavigate('/book')}
                                    >
                                        Start {plan.name}
                                    </button>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
