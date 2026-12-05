import { ArrowUpRight, Phone } from 'lucide-react';
import { content } from '../content';

export default function CtaBand({ onNavigate, title, text }) {
    return (
        <section className="tpl-skela-section is-graphite tpl-skela-cta-section">
            <div className="tpl-skela-container">
                <div className="tpl-skela-cta-band">
                    <span className="tpl-skela-cta-band-rail" aria-hidden />

                    <div className="tpl-skela-cta-band-copy">
                        <p className="tpl-skela-eyebrow">
                            <span className="tpl-skela-cta-band-mark" aria-hidden />
                            Volgende stap
                        </p>
                        <h2>{title || 'Klaar voor een offerte?'}</h2>
                        <p className="tpl-skela-lede">
                            {text ||
                                'Beschrijf type werk, planning en tekeningen. Wij reageren met een voorstel of een voorstel tot opname.'}
                        </p>
                    </div>

                    <div className="tpl-skela-cta-band-actions">
                        <a
                            href={`#${content.ctaPath}`}
                            className="tpl-skela-btn tpl-skela-btn-primary"
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate(content.ctaPath);
                            }}
                        >
                            {content.cta}
                            <ArrowUpRight className="tpl-skela-btn-arrow" size={18} strokeWidth={2} />
                        </a>
                        {content.phone ? (
                            <a href={content.phoneHref} className="tpl-skela-cta-band-phone">
                                <Phone size={16} strokeWidth={2} aria-hidden />
                                {content.phone}
                            </a>
                        ) : null}
                    </div>

                    <span className="tpl-skela-cta-band-ticks" aria-hidden />
                </div>
            </div>
        </section>
    );
}
