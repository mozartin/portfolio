import PriceCalculator from '../components/PriceCalculator';
import Reveal from '../components/Reveal';
import { content } from '../content';

export default function Packages({ onNavigate }) {
    const { packages } = content;

    return (
        <div className="tpl-wagz-page">
            <section className="tpl-wagz-hero tpl-wagz-hero-page is-short">
                <div className="tpl-wagz-hero-media">
                    <img
                        src={packages.heroImage}
                        alt={packages.heroAlt}
                        width={1800}
                        height={1100}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-wagz-hero-shade" aria-hidden />
                <div className="tpl-wagz-container tpl-wagz-hero-copy">
                    <p className="tpl-wagz-eyebrow is-on-dark">{packages.eyebrow}</p>
                    <h1>{packages.title}</h1>
                    <p className="tpl-wagz-lede is-on-dark">{packages.lede}</p>
                </div>
            </section>

            <section className="tpl-wagz-section tpl-wagz-section-mint">
                <div className="tpl-wagz-container">
                    <Reveal>
                        <PriceCalculator onNavigate={onNavigate} />
                    </Reveal>
                    <Reveal delay={100}>
                        <ul className="tpl-wagz-calc-footnotes">
                            {packages.notes.map((note) => (
                                <li key={note}>{note}</li>
                            ))}
                        </ul>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
