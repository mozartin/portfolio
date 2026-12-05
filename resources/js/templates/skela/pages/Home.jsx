import { ArrowUpRight } from 'lucide-react';
import { content } from '../content';
import PanelHero from '../components/PanelHero';
import ServicesExplorer from '../components/ServicesExplorer';
import ProcessScroll from '../components/ProcessScroll';
import Reveal from '../components/Reveal';
import BuildFrame from '../components/BuildFrame';
import CtaBand from '../components/CtaBand';

export default function Home({ onNavigate }) {
    const { home, usp } = content;

    return (
        <div className="tpl-skela-page">
            <PanelHero onNavigate={onNavigate} />

            <section className="tpl-skela-section tpl-skela-usp-section">
                <div className="tpl-skela-container">
                    <div className="tpl-skela-usp">
                        {usp.map((item, index) => (
                            <Reveal
                                key={item.title}
                                delay={index * 140}
                                as="article"
                                className="tpl-skela-usp-item"
                            >
                                <span className="tpl-skela-usp-index" aria-hidden>
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                                <div className="tpl-skela-usp-body">
                                    <h3>{item.title}</h3>
                                    <p>{item.text}</p>
                                </div>
                                <span className="tpl-skela-usp-bar" aria-hidden />
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-skela-section tpl-skela-diensten">
                <div className="tpl-skela-container tpl-skela-diensten-inner">
                    <Reveal className="tpl-skela-diensten-intro">
                        <p className="tpl-skela-eyebrow">Diensten</p>
                        <h2>Vier disciplines. Eén montagepartner.</h2>
                        <p className="tpl-skela-lede">
                            Open een paneel voor de kern — of ga direct door naar de dienstenpagina.
                        </p>
                    </Reveal>
                    <ServicesExplorer onNavigate={onNavigate} />
                </div>
            </section>

            <ProcessScroll />

            <section className="tpl-skela-section">
                <div className="tpl-skela-container">
                    <div className="tpl-skela-split">
                        <BuildFrame
                            src={content.projects[2].image}
                            alt={content.projects[2].alt}
                            width={1200}
                            height={900}
                        />
                        <Reveal delay={80}>
                            <p className="tpl-skela-eyebrow">Projecten</p>
                            <h2>{home.bandTitle}</h2>
                            <p className="tpl-skela-lede">{home.bandText}</p>
                            <div className="tpl-skela-actions">
                                <a
                                    href="#/projecten"
                                    className="tpl-skela-btn tpl-skela-btn-primary"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onNavigate('/projecten');
                                    }}
                                >
                                    Bekijk projecten
                                    <ArrowUpRight className="tpl-skela-btn-arrow" size={18} />
                                </a>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            <CtaBand onNavigate={onNavigate} />
        </div>
    );
}
