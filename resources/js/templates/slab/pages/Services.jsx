import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Reveal from '../components/Reveal';
import CropMarks from '../components/CropMarks';
import { content, formatEur } from '../content';

export default function Services({ onNavigate }) {
    const { services } = content;
    const [openFaq, setOpenFaq] = useState(0);

    return (
        <div className="tpl-slab-page">
            <section className="tpl-slab-page-hero">
                <div className="tpl-slab-container">
                    <Reveal>
                        <p className="tpl-slab-eyebrow">{services.eyebrow}</p>
                        <h1>{services.title}</h1>
                        <p className="tpl-slab-lede">{services.lede}</p>
                    </Reveal>
                </div>
                <div className="tpl-slab-page-hero-frame">
                    <div className="tpl-slab-page-hero-media">
                        <CropMarks />
                        <img
                            src={services.heroImage}
                            alt={services.heroAlt}
                            width={1800}
                            height={1000}
                            fetchpriority="high"
                        />
                    </div>
                </div>
            </section>

            <section className="tpl-slab-section">
                <div className="tpl-slab-container">
                    <div className="tpl-slab-packages">
                        {services.packages.map((pkg, i) => (
                            <Reveal key={pkg.id} delay={i * 80}>
                                <article
                                    className={`tpl-slab-package${pkg.featured ? ' is-featured' : ''}`}
                                >
                                    {pkg.featured ? (
                                        <span className="tpl-slab-package-badge tpl-slab-mono">
                                            Most commissioned
                                        </span>
                                    ) : null}
                                    <header>
                                        <p className="tpl-slab-mono">{pkg.area}</p>
                                        <h2>{pkg.name}</h2>
                                        <p>{pkg.summary}</p>
                                    </header>
                                    <p className="tpl-slab-price">
                                        <span className="tpl-slab-mono">{pkg.priceNote}</span>
                                        <strong>{formatEur(pkg.price)}</strong>
                                    </p>
                                    <p className="tpl-slab-mono">Duration · {pkg.duration}</p>
                                    <ul>
                                        {pkg.includes.map((line) => (
                                            <li key={line}>{line}</li>
                                        ))}
                                    </ul>
                                    <a
                                        href="#/brief"
                                        className="tpl-slab-btn tpl-slab-btn-primary"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            onNavigate('/brief');
                                        }}
                                    >
                                        Request {pkg.name}
                                    </a>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-slab-section tpl-slab-section-alt">
                <div className="tpl-slab-container">
                    <Reveal>
                        <div className="tpl-slab-section-head">
                            <p className="tpl-slab-eyebrow">Add-ons</p>
                            <h2>Optional extensions.</h2>
                        </div>
                    </Reveal>
                    <ul className="tpl-slab-addon-list">
                        {services.addons.map((item, i) => (
                            <Reveal key={item.name} delay={i * 50} as="li">
                                <span>{item.name}</span>
                                <span className="tpl-slab-mono">{item.price}</span>
                            </Reveal>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="tpl-slab-section">
                <div className="tpl-slab-container tpl-slab-faq-layout">
                    <Reveal>
                        <div>
                            <p className="tpl-slab-eyebrow">FAQ</p>
                            <h2>Before you write.</h2>
                        </div>
                    </Reveal>
                    <div className="tpl-slab-faq">
                        {services.faq.map((item, index) => {
                            const open = openFaq === index;
                            return (
                                <Reveal key={item.q} delay={index * 40}>
                                    <div className={`tpl-slab-faq-item${open ? ' is-open' : ''}`}>
                                        <button
                                            type="button"
                                            aria-expanded={open}
                                            onClick={() =>
                                                setOpenFaq((current) =>
                                                    current === index ? -1 : index,
                                                )
                                            }
                                        >
                                            <span>{item.q}</span>
                                            <ChevronDown size={20} strokeWidth={1.75} />
                                        </button>
                                        {open ? <p>{item.a}</p> : null}
                                    </div>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div>
    );
}
