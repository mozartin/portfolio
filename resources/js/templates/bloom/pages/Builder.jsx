import { useMemo } from 'react';
import Reveal from '../components/Reveal';
import NailBuilder from '../components/NailBuilder';
import { content } from '../content';

export default function Builder({ onNavigate, presetId }) {
    const { builder } = content;

    const initialConfig = useMemo(() => {
        if (!presetId) return undefined;
        return builder.presets.find((p) => p.id === presetId)?.config;
    }, [presetId, builder.presets]);

    return (
        <div className="tpl-bloom-page">
            <section className="tpl-bloom-page-hero" style={{ paddingBottom: 24 }}>
                <div className="tpl-bloom-container">
                    <p className="tpl-bloom-eyebrow">{builder.eyebrow}</p>
                    <h1 style={{ maxWidth: '16ch' }}>{builder.title}</h1>
                    <p className="tpl-bloom-lede">{builder.lede}</p>
                </div>
            </section>

            <section className="tpl-bloom-section" style={{ paddingTop: 0 }}>
                <div className="tpl-bloom-container">
                    <NailBuilder
                        initialConfig={initialConfig}
                        onBook={() => onNavigate('/book')}
                    />
                </div>
            </section>

            <section className="tpl-bloom-section" style={{ paddingTop: 0 }}>
                <div className="tpl-bloom-container">
                    <Reveal>
                        <p className="tpl-bloom-eyebrow">Gallery</p>
                        <h2>{builder.galleryTitle}</h2>
                        <p className="tpl-bloom-lede">{builder.galleryLede}</p>
                    </Reveal>
                    <div className="tpl-bloom-preset-grid" style={{ marginTop: 32 }}>
                        {builder.presets.map((preset, index) => (
                            <Reveal key={preset.id} delay={index * 60}>
                                <button
                                    type="button"
                                    className="tpl-bloom-preset"
                                    onClick={() => onNavigate('/builder', { preset: preset.id })}
                                >
                                    <img
                                        src={preset.image}
                                        alt={preset.alt}
                                        loading="lazy"
                                        width={800}
                                        height={1000}
                                    />
                                    <div>
                                        <h3>{preset.name}</h3>
                                        <p>{preset.blurb}</p>
                                    </div>
                                </button>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
