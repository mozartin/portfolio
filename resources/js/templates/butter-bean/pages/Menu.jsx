import BreakfastBuilder from '../components/BreakfastBuilder';
import MenuHover from '../components/MenuHover';
import Reveal from '../components/Reveal';
import { content } from '../content';

export default function Menu({ onNavigate }) {
    const { menu } = content;

    return (
        <div className="tpl-bb-page">
            <section className="tpl-bb-section tpl-bb-intro-split">
                <div className="tpl-bb-container">
                    <div className="tpl-bb-split">
                        <div className="tpl-bb-media tpl-bb-media-round">
                            <img
                                src={menu.heroImage}
                                alt={menu.heroAlt}
                                width={1200}
                                height={960}
                                fetchpriority="high"
                            />
                        </div>
                        <div className="tpl-bb-intro-copy">
                            <p className="tpl-bb-eyebrow">{menu.eyebrow}</p>
                            <h1>{menu.title}</h1>
                            <p className="tpl-bb-lede">{menu.lede}</p>
                            <a href="#preorder" className="tpl-bb-btn tpl-bb-btn-primary">
                                Build your breakfast
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <section className="tpl-bb-section">
                <div className="tpl-bb-container">
                    <Reveal>
                        <div className="tpl-bb-section-head">
                            <p className="tpl-bb-eyebrow">The counter</p>
                            <h2>
                                Today’s menu
                                <span className="tpl-bb-wavy-wrap tpl-bb-wavy-inline">
                                    <svg className="tpl-bb-wavy" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden>
                                        <path d="M0 8 Q25 0 50 8 T100 8 T150 8 T200 8" fill="none" stroke="currentColor" strokeWidth="3" />
                                    </svg>
                                </span>
                            </h2>
                        </div>
                    </Reveal>
                    <Reveal delay={80}>
                        <MenuHover />
                    </Reveal>
                </div>
            </section>

            <section className="tpl-bb-section tpl-bb-section-butter" id="preorder">
                <div className="tpl-bb-container">
                    <Reveal>
                        <div className="tpl-bb-section-head tpl-bb-section-head-center">
                            <p className="tpl-bb-eyebrow">{menu.builder.eyebrow}</p>
                            <h2>{menu.builder.title}</h2>
                            <p className="tpl-bb-lede">{menu.builder.lede}</p>
                        </div>
                    </Reveal>
                    <Reveal delay={100}>
                        <BreakfastBuilder />
                    </Reveal>
                </div>
            </section>

            <section className="tpl-bb-section">
                <div className="tpl-bb-container">
                    <Reveal>
                        <div className="tpl-bb-catering-note">
                            <div>
                                <h2>{menu.cateringNote.title}</h2>
                                <p className="tpl-bb-lede">{menu.cateringNote.body}</p>
                            </div>
                            <a
                                href="#/catering"
                                className="tpl-bb-btn tpl-bb-btn-secondary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/catering');
                                }}
                            >
                                {menu.cateringNote.cta}
                            </a>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
