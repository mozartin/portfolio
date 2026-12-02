import Reveal from '../components/Reveal';
import BarberCard from '../components/BarberCard';
import { content } from '../content';

export default function About({ onNavigate }) {
    const { about } = content;

    return (
        <div className="tpl-brass-page">
            <section className="tpl-brass-page-hero">
                <div className="tpl-brass-container tpl-brass-page-hero-grid">
                    <div>
                        <p className="tpl-brass-eyebrow">{about.eyebrow}</p>
                        <h1>{about.title}</h1>
                        <p className="tpl-brass-lede">{about.lede}</p>
                        <div className="tpl-brass-actions">
                            <a
                                href="#/book"
                                className="tpl-brass-btn tpl-brass-btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/book');
                                }}
                            >
                                Choose a chair
                            </a>
                        </div>
                    </div>
                    <div className="tpl-brass-media tpl-brass-media-frame tpl-brass-media-wide">
                        <img src={about.heroImage} alt={about.heroAlt} width={1400} height={933} />
                    </div>
                </div>
            </section>

            <section className="tpl-brass-section">
                <div className="tpl-brass-container">
                    <Reveal>
                        <p className="tpl-brass-eyebrow">Profiles</p>
                        <h2>The hands behind the brass</h2>
                    </Reveal>
                    <div className="tpl-brass-barbers">
                        {about.barbers.map((barber, index) => (
                            <Reveal key={barber.id} delay={index * 90}>
                                <BarberCard barber={barber} />
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-brass-section" style={{ paddingTop: 0 }}>
                <div className="tpl-brass-container">
                    <Reveal>
                        <p className="tpl-brass-eyebrow">House rules</p>
                        <h2>How we run the shop</h2>
                    </Reveal>
                    <div className="tpl-brass-values">
                        {about.values.map((value, index) => (
                            <Reveal key={value.title} delay={index * 80}>
                                <article className="tpl-brass-value">
                                    <h3>{value.title}</h3>
                                    <p className="tpl-brass-body">{value.body}</p>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
