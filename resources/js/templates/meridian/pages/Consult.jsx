import { useEffect, useRef } from 'react';
import BookingForm from '../components/BookingForm';
import Reveal from '../components/Reveal';
import TriageForm from '../components/TriageForm';
import { content } from '../content';

export default function Consult({ onNavigate, initialTopic, startTriage }) {
    const page = content.consult;
    const triageRef = useRef(null);

    useEffect(() => {
        if (startTriage && triageRef.current) {
            window.setTimeout(() => {
                triageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 180);
        }
    }, [startTriage]);

    return (
        <div className="tpl-meridian-page">
            <section className="tpl-meridian-hero tpl-meridian-hero-page">
                <div className="tpl-meridian-hero-media">
                    <img
                        src={page.heroImage}
                        alt={page.heroAlt}
                        width={1600}
                        height={900}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-meridian-hero-shade" aria-hidden />
                <div className="tpl-meridian-container tpl-meridian-hero-copy">
                    <p className="tpl-meridian-hero-brand">Meridian</p>
                    <p className="tpl-meridian-eyebrow is-on-dark">{page.eyebrow}</p>
                    <h1>{page.title}</h1>
                    <p className="tpl-meridian-lede is-on-dark">{page.lede}</p>
                </div>
            </section>

            <section
                ref={triageRef}
                id="triage"
                className="tpl-meridian-section tpl-meridian-section-soft"
            >
                <div className="tpl-meridian-container">
                    <Reveal>
                        <div className="tpl-meridian-section-intro">
                            <p className="tpl-meridian-eyebrow">{page.triage.eyebrow}</p>
                            <h2>{page.triage.title}</h2>
                        </div>
                    </Reveal>
                    <Reveal delay={60}>
                        <TriageForm onNavigate={onNavigate} />
                    </Reveal>
                </div>
            </section>

            <section className="tpl-meridian-section">
                <div className="tpl-meridian-container">
                    <Reveal>
                        <div className="tpl-meridian-section-intro">
                            <p className="tpl-meridian-eyebrow">Booking</p>
                            <h2>{page.form.title}</h2>
                            <p className="tpl-meridian-lede">{page.form.body}</p>
                        </div>
                    </Reveal>
                    <Reveal delay={40}>
                        <BookingForm initialTopic={initialTopic} />
                    </Reveal>
                </div>
            </section>

            <section className="tpl-meridian-section tpl-meridian-section-soft">
                <div className="tpl-meridian-container">
                    <Reveal>
                        <div className="tpl-meridian-section-intro">
                            <p className="tpl-meridian-eyebrow">FAQ</p>
                            <h2>Before you write.</h2>
                        </div>
                    </Reveal>
                    <div className="tpl-meridian-faq">
                        {page.faq.map((item) => (
                            <details key={item.q}>
                                <summary>{item.q}</summary>
                                <p>{item.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
