import CaseFolders from '../components/CaseFolders';
import ResultCard from '../components/ResultStamp';
import Reveal from '../components/Reveal';
import { content } from '../content';

export default function Practice({ onNavigate }) {
    const page = content.practice;

    return (
        <div className="tpl-meridian-page">
            <section className="tpl-meridian-hero tpl-meridian-hero-page">
                <div className="tpl-meridian-hero-media">
                    <img
                        src={page.heroImage}
                        alt={page.heroAlt}
                        width={1600}
                        height={1067}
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

            <section className="tpl-meridian-section">
                <div className="tpl-meridian-container">
                    <Reveal>
                        <div className="tpl-meridian-section-intro">
                            <p className="tpl-meridian-eyebrow">Case files</p>
                            <h2>Practice areas as open folders.</h2>
                            <p className="tpl-meridian-lede">
                                Each file lists process, typical timeline, and fee structure —
                                the same clarity we put in engagement letters.
                            </p>
                        </div>
                    </Reveal>
                    <Reveal delay={60}>
                        <CaseFolders folders={page.folders} />
                    </Reveal>
                </div>
            </section>

            <section className="tpl-meridian-section tpl-meridian-section-soft">
                <div className="tpl-meridian-container">
                    <Reveal>
                        <div className="tpl-meridian-section-intro">
                            <p className="tpl-meridian-eyebrow">{page.results.eyebrow}</p>
                            <h2>{page.results.title}</h2>
                            <p className="tpl-meridian-lede">{page.results.body}</p>
                        </div>
                    </Reveal>
                    <div className="tpl-meridian-results-grid">
                        {page.results.items.map((item, index) => (
                            <Reveal key={item.id} delay={(index % 3) * 50}>
                                <ResultCard item={item} delay={index * 90} />
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-meridian-section">
                <div className="tpl-meridian-container">
                    <Reveal>
                        <div className="tpl-meridian-cta-band">
                            <div>
                                <hr className="tpl-meridian-rule" />
                                <h2>Unsure which file yours belongs in?</h2>
                                <p>
                                    Run the four-step triage — or book a consult and we will place
                                    the matter on the right desk.
                                </p>
                            </div>
                            <div className="tpl-meridian-actions" style={{ marginTop: 0 }}>
                                <a
                                    href="#/consult?triage=1"
                                    className="tpl-meridian-btn tpl-meridian-btn-primary"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onNavigate('/consult', { triage: true });
                                    }}
                                >
                                    Do I have a case?
                                </a>
                                <a
                                    href="#/how-we-work"
                                    className="tpl-meridian-btn tpl-meridian-btn-ghost"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onNavigate('/how-we-work');
                                    }}
                                >
                                    Fee structures
                                </a>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
