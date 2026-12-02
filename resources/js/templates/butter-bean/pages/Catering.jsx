import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import CateringForm from '../components/CateringForm';
import Reveal from '../components/Reveal';
import { content, formatEur } from '../content';

function FaqItem({ item, open, onToggle }) {
    return (
        <div className={`tpl-bb-faq-item${open ? ' is-open' : ''}`}>
            <button type="button" className="tpl-bb-faq-q" onClick={onToggle} aria-expanded={open}>
                <span>{item.q}</span>
                <ChevronDown size={20} aria-hidden />
            </button>
            <div className="tpl-bb-faq-a" hidden={!open}>
                <p>{item.a}</p>
            </div>
        </div>
    );
}

export default function Catering() {
    const { catering } = content;
    const [openFaq, setOpenFaq] = useState(0);

    return (
        <div className="tpl-bb-page">
            <section className="tpl-bb-section tpl-bb-intro-split">
                <div className="tpl-bb-container">
                    <div className="tpl-bb-split">
                        <div className="tpl-bb-media tpl-bb-media-round">
                            <img
                                src={catering.heroImage}
                                alt={catering.heroAlt}
                                width={1200}
                                height={960}
                                fetchpriority="high"
                            />
                        </div>
                        <div className="tpl-bb-intro-copy">
                            <p className="tpl-bb-eyebrow">{catering.eyebrow}</p>
                            <h1>{catering.title}</h1>
                            <p className="tpl-bb-lede">{catering.lede}</p>
                            <a href="#catering-request" className="tpl-bb-btn tpl-bb-btn-primary">
                                Request a quote
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <section className="tpl-bb-section">
                <div className="tpl-bb-container">
                    <Reveal>
                        <div className="tpl-bb-section-head">
                            <p className="tpl-bb-eyebrow">Packages</p>
                            <h2>Honest pricing for shared tables.</h2>
                        </div>
                    </Reveal>
                    <div className="tpl-bb-package-grid">
                        {catering.packages.map((pkg, index) => (
                            <Reveal key={pkg.name} delay={index * 80}>
                                <article className="tpl-bb-package-card">
                                    <div className="tpl-bb-package-media">
                                        <img src={pkg.image} alt={pkg.alt} loading="lazy" width={800} height={560} />
                                    </div>
                                    <div className="tpl-bb-package-body">
                                        <p className="tpl-bb-package-meta">{pkg.people}</p>
                                        <h3>{pkg.name}</h3>
                                        <p>{pkg.detail}</p>
                                        <strong>{formatEur(pkg.price)}</strong>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-bb-section tpl-bb-section-butter">
                <div className="tpl-bb-container">
                    <Reveal>
                        <div className="tpl-bb-section-head">
                            <p className="tpl-bb-eyebrow">Add-ons</p>
                            <h2>Little extras that finish the table.</h2>
                        </div>
                    </Reveal>
                    <ul className="tpl-bb-addon-list">
                        {catering.addons.map((addon) => (
                            <li key={addon.name}>
                                <span>{addon.name}</span>
                                <strong>{formatEur(addon.price)}</strong>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="tpl-bb-section" id="catering-request">
                <div className="tpl-bb-container tpl-bb-split">
                    <Reveal>
                        <div>
                            <p className="tpl-bb-eyebrow">FAQ</p>
                            <h2>Before you book the urn.</h2>
                            <div className="tpl-bb-faq">
                                {catering.faq.map((item, index) => (
                                    <FaqItem
                                        key={item.q}
                                        item={item}
                                        open={openFaq === index}
                                        onToggle={() => setOpenFaq((cur) => (cur === index ? -1 : index))}
                                    />
                                ))}
                            </div>
                        </div>
                    </Reveal>
                    <Reveal delay={100}>
                        <div className="tpl-bb-form-panel">
                            <h2>{catering.formTitle}</h2>
                            <p className="tpl-bb-lede">{catering.formLede}</p>
                            <CateringForm packages={catering.packages} />
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
