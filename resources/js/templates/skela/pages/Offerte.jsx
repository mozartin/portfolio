import { content } from '../content';
import PageHero from '../components/PageHero';
import OfferteForm from '../components/OfferteForm';
import Reveal from '../components/Reveal';

export default function Offerte() {
    const page = content.offerte;

    return (
        <div className="tpl-skela-page">
            <PageHero
                eyebrow={page.eyebrow}
                title={page.title}
                lede={page.lede}
                image={page.heroImage}
                alt={page.heroAlt}
            />
            <section className="tpl-skela-section">
                <div className="tpl-skela-container" style={{ maxWidth: 820 }}>
                    <Reveal>
                        <OfferteForm />
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
