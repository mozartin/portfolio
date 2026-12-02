import BeforeAfter from '../components/BeforeAfter';
import FirstVisitTimeline from '../components/FirstVisitTimeline';
import Reveal from '../components/Reveal';
import ShadeGuide from '../components/ShadeGuide';
import TreatmentFinder from '../components/TreatmentFinder';
import { content } from '../content';

export default function SmileStudio({ onNavigate }) {
    const { studio } = content;

    return (
        <div className="tpl-clara-page">
            <section className="tpl-clara-page-hero">
                <div className="tpl-clara-page-hero-media">
                    <img
                        src={studio.heroImage}
                        alt={studio.heroAlt}
                        width={1800}
                        height={1200}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-clara-container">
                    <Reveal>
                        <p className="tpl-clara-eyebrow">{studio.eyebrow}</p>
                        <h1>{studio.title}</h1>
                        <p className="tpl-clara-lede">{studio.lede}</p>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-clara-section">
                <div className="tpl-clara-container">
                    <Reveal>
                        <div className="tpl-clara-section-head">
                            <p className="tpl-clara-eyebrow">Before & after</p>
                            <h2>Drag to see the difference.</h2>
                            <p className="tpl-clara-lede">
                                Real photography from our whitening protocol — slide to compare, then book when you are ready.
                            </p>
                        </div>
                    </Reveal>
                    <Reveal delay={80} className="tpl-clara-center-block">
                        <BeforeAfter />
                    </Reveal>
                </div>
            </section>

            <section className="tpl-clara-section tpl-clara-section-ice">
                <div className="tpl-clara-container">
                    <Reveal>
                        <div className="tpl-clara-section-head">
                            <p className="tpl-clara-eyebrow">Whitening shade guide</p>
                            <h2>Pick a shade. Watch the smile cross-fade.</h2>
                            <p className="tpl-clara-lede">
                                Flat colour swatches map to prepared photos so you can choose a finish that still looks like you.
                            </p>
                        </div>
                    </Reveal>
                    <Reveal delay={80}>
                        <ShadeGuide />
                    </Reveal>
                </div>
            </section>

            <section className="tpl-clara-section">
                <div className="tpl-clara-container">
                    <Reveal>
                        <TreatmentFinder onNavigate={onNavigate} />
                    </Reveal>
                </div>
            </section>

            <section className="tpl-clara-section tpl-clara-section-ice">
                <div className="tpl-clara-container">
                    <Reveal>
                        <div className="tpl-clara-section-head">
                            <p className="tpl-clara-eyebrow">{studio.firstVisit.eyebrow}</p>
                            <h2>{studio.firstVisit.title}</h2>
                            <p className="tpl-clara-lede">{studio.firstVisit.lede}</p>
                        </div>
                    </Reveal>
                    <Reveal delay={80}>
                        <FirstVisitTimeline />
                    </Reveal>
                    <div className="tpl-clara-actions" style={{ marginTop: 48, justifyContent: 'center' }}>
                        <button
                            type="button"
                            className="tpl-clara-btn tpl-clara-btn-primary"
                            onClick={() => onNavigate('/book', { service: 'check-up' })}
                        >
                            Book your first visit
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
