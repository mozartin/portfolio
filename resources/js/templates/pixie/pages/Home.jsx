import { useEffect, useMemo, useRef, useState } from 'react';
import Reveal from '../components/Reveal';
import FloatingShapes from '../components/FloatingShapes';
import AgeSelector from '../components/AgeSelector';
import ProgramBlobCard from '../components/ProgramBlobCard';
import FaqList from '../components/FaqList';
import { HiddenStar, StarMeter } from '../components/StarHunt';
import { content } from '../content';

export default function Home({ onNavigate }) {
    const { home } = content;
    const [age, setAge] = useState('all');
    const [filtering, setFiltering] = useState(false);
    const heroRef = useRef(null);
    const mediaRef = useRef(null);

    const programs = useMemo(() => {
        if (age === 'all') return content.programs;
        return content.programs.filter((p) => p.ages.includes(age));
    }, [age]);

    const onAgeChange = (next) => {
        setFiltering(true);
        setAge(next);
        window.setTimeout(() => setFiltering(false), 420);
    };

    useEffect(() => {
        const media = mediaRef.current;
        const hero = heroRef.current;
        if (!media || !hero) return undefined;

        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) return undefined;

        const onScroll = () => {
            const rect = hero.getBoundingClientRect();
            const progress = Math.min(1, Math.max(0, -rect.top / Math.max(rect.height, 1)));
            media.style.transform = `translate3d(0, ${progress * 36}px, 0) scale(${1.04 - progress * 0.02})`;
        };

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <div className="tpl-pix-page">
            <section className="tpl-pix-home-hero" ref={heroRef}>
                <FloatingShapes variant="hero" />
                <div className="tpl-pix-home-hero-media" ref={mediaRef}>
                    <img
                        src={home.heroImage}
                        alt={home.heroAlt}
                        width={1800}
                        height={1200}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-pix-home-hero-veil" aria-hidden />
                <div className="tpl-pix-container tpl-pix-home-hero-inner">
                    <div className="tpl-pix-home-copy">
                        <p className="tpl-pix-brand-hero">{content.mark}</p>
                        <p className="tpl-pix-eyebrow">{home.eyebrow}</p>
                        <h1>{home.title}</h1>
                        <p className="tpl-pix-lede">{home.lede}</p>
                        <div className="tpl-pix-actions">
                            <a
                                href="#/programs"
                                className="tpl-pix-btn tpl-pix-btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/programs');
                                }}
                            >
                                {home.primary}
                            </a>
                            <a
                                href="#/book"
                                className="tpl-pix-btn tpl-pix-btn-secondary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/book');
                                }}
                            >
                                {home.secondary}
                            </a>
                        </div>
                    </div>
                </div>
                <HiddenStar id="hero" className="tpl-pix-star-pos-hero" />
            </section>

            <section className="tpl-pix-section" id="programs">
                <div className="tpl-pix-container">
                    <Reveal>
                        <div className="tpl-pix-section-head">
                            <div>
                                <p className="tpl-pix-eyebrow">{home.programsEyebrow}</p>
                                <h2>{home.programsTitle}</h2>
                                <p className="tpl-pix-lede">{home.programsLede}</p>
                            </div>
                            <HiddenStar id="programs" className="tpl-pix-star-inline" />
                        </div>
                    </Reveal>
                    <div className="tpl-pix-filter-bar">
                        <p className="tpl-pix-filter-label">{home.filterHint}</p>
                        <AgeSelector value={age} onChange={onAgeChange} />
                    </div>
                    <div className={`tpl-pix-program-grid${filtering ? ' is-filtering' : ''}`}>
                        {content.programs.map((program, index) => {
                            const visible = age === 'all' || program.ages.includes(age);
                            return (
                                <ProgramBlobCard
                                    key={program.id}
                                    program={program}
                                    index={index}
                                    visible={visible}
                                    onSelect={() => onNavigate('/ages', { age: program.ages[0] })}
                                />
                            );
                        })}
                    </div>
                    {programs.length === 0 ? (
                        <p className="tpl-pix-empty">No programs in this band — try another age.</p>
                    ) : null}
                </div>
            </section>

            <section className="tpl-pix-section tpl-pix-section-tint">
                <div className="tpl-pix-container tpl-pix-split">
                    <Reveal>
                        <div className="tpl-pix-media tpl-pix-media-round">
                            <img
                                src={home.approachImage}
                                alt={home.approachAlt}
                                loading="lazy"
                                width={1200}
                                height={900}
                            />
                        </div>
                    </Reveal>
                    <Reveal delay={80}>
                        <div>
                            <p className="tpl-pix-eyebrow">{home.approachEyebrow}</p>
                            <h2>{home.approachTitle}</h2>
                            <p className="tpl-pix-lede">{home.approachLede}</p>
                            <ul className="tpl-pix-point-list">
                                {home.approachPoints.map((point) => (
                                    <li key={point.title}>
                                        <strong>{point.title}</strong>
                                        <span>{point.body}</span>
                                    </li>
                                ))}
                            </ul>
                            <HiddenStar id="approach" className="tpl-pix-star-inline" />
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-pix-section">
                <div className="tpl-pix-container">
                    <Reveal>
                        <p className="tpl-pix-eyebrow">{home.reviewsEyebrow}</p>
                        <h2>{home.reviewsTitle}</h2>
                    </Reveal>
                    <div className="tpl-pix-review-grid">
                        {home.reviews.map((review, index) => (
                            <Reveal key={review.name} delay={index * 70}>
                                <blockquote className="tpl-pix-review">
                                    <p>“{review.quote}”</p>
                                    <footer>
                                        <strong>{review.name}</strong>
                                        <span>{review.meta}</span>
                                    </footer>
                                </blockquote>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-pix-section tpl-pix-section-tint">
                <div className="tpl-pix-container tpl-pix-star-layout">
                    <Reveal>
                        <StarMeter />
                    </Reveal>
                    <Reveal delay={90}>
                        <div>
                            <p className="tpl-pix-eyebrow">{home.faqEyebrow}</p>
                            <h2>{home.faqTitle}</h2>
                            <FaqList items={home.faq} />
                            <HiddenStar id="faq" className="tpl-pix-star-inline" />
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-pix-cta-band">
                <FloatingShapes variant="cta" />
                <div className="tpl-pix-container">
                    <div className="tpl-pix-cta-inner">
                        <h2>{home.ctaBand.title}</h2>
                        <p className="tpl-pix-lede">{home.ctaBand.body}</p>
                        <div className="tpl-pix-actions">
                            <a
                                href="#/book"
                                className="tpl-pix-btn tpl-pix-btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/book');
                                }}
                            >
                                {home.ctaBand.primary}
                            </a>
                            <a
                                href="#/ages"
                                className="tpl-pix-btn tpl-pix-btn-ghost"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/ages');
                                }}
                            >
                                {home.ctaBand.secondary}
                            </a>
                        </div>
                        <HiddenStar id="cta" className="tpl-pix-star-pos-cta" />
                    </div>
                </div>
            </section>
        </div>
    );
}
