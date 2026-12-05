import { ArrowUpRight } from 'lucide-react';
import { content } from '../content';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import BuildFrame from '../components/BuildFrame';
import CtaBand from '../components/CtaBand';

export default function Diensten({ onNavigate }) {
    const page = content.diensten;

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
                <div className="tpl-skela-container" style={{ display: 'grid', gap: 64 }}>
                    {content.services.map((service, index) => (
                        <Reveal key={service.id}>
                            <div className={`tpl-skela-split${index % 2 ? ' is-reverse' : ''}`}>
                                <BuildFrame
                                    src={service.heroImage}
                                    alt={service.heroAlt}
                                    width={1200}
                                    height={900}
                                    reveal={false}
                                />
                                <div>
                                    <p className="tpl-skela-eyebrow">{service.eyebrow}</p>
                                    <h2>{service.name}</h2>
                                    <p className="tpl-skela-lede">{service.summary}</p>
                                    <ul
                                        style={{
                                            margin: '24px 0 0',
                                            padding: 0,
                                            listStyle: 'none',
                                            display: 'grid',
                                            gap: 10,
                                        }}
                                    >
                                        {service.install.slice(0, 3).map((item) => (
                                            <li
                                                key={item}
                                                style={{
                                                    paddingLeft: 18,
                                                    position: 'relative',
                                                    fontSize: 16,
                                                    color: 'color-mix(in srgb, var(--ink) 78%, var(--steel))',
                                                }}
                                            >
                                                <span
                                                    aria-hidden
                                                    style={{
                                                        position: 'absolute',
                                                        left: 0,
                                                        top: 10,
                                                        width: 8,
                                                        height: 1,
                                                        background: 'var(--sky)',
                                                    }}
                                                />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="tpl-skela-actions">
                                        <a
                                            href={`#${service.path}`}
                                            className="tpl-skela-btn tpl-skela-btn-primary"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                onNavigate(service.path);
                                            }}
                                        >
                                            Meer over {service.short.toLowerCase()}
                                            <ArrowUpRight className="tpl-skela-btn-arrow" size={18} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            <CtaBand onNavigate={onNavigate} />
        </div>
    );
}
