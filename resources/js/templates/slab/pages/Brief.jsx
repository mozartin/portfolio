import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Reveal from '../components/Reveal';
import CropMarks from '../components/CropMarks';
import BriefForm from '../components/BriefForm';
import { content } from '../content';

export default function Brief() {
    const { brief } = content;
    const [openFaq, setOpenFaq] = useState(0);

    return (
        <div className="tpl-slab-page">
            <section className="tpl-slab-page-hero">
                <div className="tpl-slab-container">
                    <Reveal>
                        <p className="tpl-slab-eyebrow">{brief.eyebrow}</p>
                        <h1>{brief.title}</h1>
                        <p className="tpl-slab-lede">{brief.lede}</p>
                    </Reveal>
                </div>
                <div className="tpl-slab-page-hero-frame">
                    <div className="tpl-slab-page-hero-media is-short">
                        <CropMarks />
                        <img
                            src={brief.heroImage}
                            alt={brief.heroAlt}
                            width={1800}
                            height={1000}
                            fetchpriority="high"
                        />
                    </div>
                </div>
            </section>

            <section className="tpl-slab-section">
                <div className="tpl-slab-container tpl-slab-brief-layout">
                    <Reveal>
                        <BriefForm />
                    </Reveal>
                    <Reveal delay={80}>
                        <aside className="tpl-slab-brief-aside">
                            <p className="tpl-slab-eyebrow">Studio</p>
                            <h2>{brief.aside.title}</h2>
                            {brief.aside.lines.map((line) => (
                                <p key={line} className="tpl-slab-mono">
                                    {line}
                                </p>
                            ))}
                            <a href={`mailto:${brief.aside.email}`}>{brief.aside.email}</a>
                            <a href={`tel:${brief.aside.phone.replace(/\s/g, '')}`}>
                                {brief.aside.phone}
                            </a>

                            <div className="tpl-slab-brief-faq">
                                <p className="tpl-slab-eyebrow">FAQ</p>
                                {brief.faq.map((item, index) => {
                                    const open = openFaq === index;
                                    return (
                                        <div
                                            key={item.q}
                                            className={`tpl-slab-faq-item${open ? ' is-open' : ''}`}
                                        >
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
                                                <ChevronDown size={18} strokeWidth={1.75} />
                                            </button>
                                            {open ? <p>{item.a}</p> : null}
                                        </div>
                                    );
                                })}
                            </div>
                        </aside>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
