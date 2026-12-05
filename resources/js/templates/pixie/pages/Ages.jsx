import { useEffect, useMemo, useState } from 'react';
import Reveal from '../components/Reveal';
import FloatingShapes from '../components/FloatingShapes';
import AgeSelector from '../components/AgeSelector';
import ProgramBlobCard from '../components/ProgramBlobCard';
import { content } from '../content';

export default function Ages({ onNavigate, initialAge }) {
    const page = content.agesPage;
    const [age, setAge] = useState(initialAge && initialAge !== 'all' ? initialAge : '5-7');
    const [bump, setBump] = useState(false);

    useEffect(() => {
        if (initialAge && initialAge !== 'all') setAge(initialAge);
    }, [initialAge]);

    const band = page.byAge[age] || page.byAge['5-7'];

    const slots = useMemo(() => {
        return band.slots
            .map((slot) => {
                const program = content.programs.find((p) => p.id === slot.programId);
                return program ? { ...slot, program } : null;
            })
            .filter(Boolean);
    }, [band]);

    const onAgeChange = (next) => {
        if (next === 'all') return;
        setBump(true);
        setAge(next);
        window.setTimeout(() => setBump(false), 480);
    };

    return (
        <div className="tpl-pix-page">
            <section className="tpl-pix-page-hero">
                <FloatingShapes variant="page" />
                <div className="tpl-pix-container tpl-pix-page-hero-grid">
                    <div>
                        <p className="tpl-pix-eyebrow">{page.eyebrow}</p>
                        <h1>{page.title}</h1>
                        <p className="tpl-pix-lede">{page.lede}</p>
                        <AgeSelector value={age} onChange={onAgeChange} idPrefix="pix-ages" allowAll={false} />
                    </div>
                    <div className="tpl-pix-media tpl-pix-media-arch">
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
                    <Reveal>
                        <div className="tpl-pix-section-head">
                            <div>
                                <p className="tpl-pix-eyebrow">
                                    {content.ages.find((a) => a.id === age)?.label || 'Age band'}
                                </p>
                                <h2>{page.timetableTitle}</h2>
                                <p className="tpl-pix-lede">{band.intro}</p>
                            </div>
                        </div>
                    </Reveal>

                    <div className={`tpl-pix-age-results${bump ? ' is-bump' : ''}`}>
                        {slots.length === 0 ? (
                            <p className="tpl-pix-empty">{page.empty}</p>
                        ) : (
                            slots.map((slot, index) => (
                                <article
                                    key={`${slot.programId}-${slot.day}-${slot.time}`}
                                    className="tpl-pix-age-card"
                                    style={{ '--pix-stagger': `${index * 60}ms` }}
                                >
                                    <ProgramBlobCard program={slot.program} index={index} compact />
                                    <div className="tpl-pix-age-meta">
                                        <div>
                                            <p className="tpl-pix-meta-label">{page.scheduleLabel}</p>
                                            <p className="tpl-pix-meta-value">
                                                {slot.day} · {slot.time}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="tpl-pix-meta-label">{page.teacherLabel}</p>
                                            <p className="tpl-pix-meta-value">{slot.teacher}</p>
                                        </div>
                                        <div>
                                            <p className="tpl-pix-meta-label">Room</p>
                                            <p className="tpl-pix-meta-value">{slot.room}</p>
                                        </div>
                                        <button
                                            type="button"
                                            className="tpl-pix-btn tpl-pix-btn-primary"
                                            onClick={() =>
                                                onNavigate('/book', { program: slot.programId, age })
                                            }
                                        >
                                            Book this trial
                                        </button>
                                    </div>
                                </article>
                            ))
                        )}
                    </div>
                </div>
            </section>

            <section className="tpl-pix-cta-band">
                <div className="tpl-pix-container">
                    <div className="tpl-pix-cta-inner">
                        <h2>Not sure which age band fits?</h2>
                        <p className="tpl-pix-lede">
                            Tell us a little about your child — we’ll recommend a first room before the
                            trial.
                        </p>
                        <button
                            type="button"
                            className="tpl-pix-btn tpl-pix-btn-primary"
                            onClick={() => onNavigate('/book')}
                        >
                            Ask Pixie
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
