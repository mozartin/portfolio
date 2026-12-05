import { content } from '../content';
import PageHero from '../components/PageHero';
import ProjectIndex from '../components/ProjectIndex';
import Reveal from '../components/Reveal';
import CtaBand from '../components/CtaBand';

export default function Projecten({ onNavigate }) {
    const page = content.projectenPage;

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
                <div className="tpl-skela-container">
                    <Reveal delay={60}>
                        <ProjectIndex onNavigate={onNavigate} />
                    </Reveal>
                </div>
            </section>
            <CtaBand onNavigate={onNavigate} />
        </div>
    );
}
