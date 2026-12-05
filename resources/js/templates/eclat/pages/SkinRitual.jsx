import Reveal from '../components/Reveal';
import SkinQuiz from '../components/SkinQuiz';
import { content } from '../content';

export default function SkinRitual({ onNavigate }) {
    const { ritual } = content;

    return (
        <div className="tpl-eclat-page">
            <section className="tpl-eclat-page-hero">
                <div className="tpl-eclat-page-hero-media">
                    <img
                        src={ritual.heroImage}
                        alt={ritual.heroAlt}
                        width={1800}
                        height={2700}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-eclat-container">
                    <Reveal>
                        <p className="tpl-eclat-eyebrow">{ritual.eyebrow}</p>
                        <h1>{ritual.title}</h1>
                        <p className="tpl-eclat-lede">{ritual.lede}</p>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-eclat-section">
                <div className="tpl-eclat-container">
                    <Reveal>
                        <SkinQuiz onNavigate={onNavigate} />
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
