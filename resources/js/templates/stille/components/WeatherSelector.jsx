import { useState } from 'react';
import { content } from '../content';

export default function WeatherSelector({ onSelect }) {
    const [selected, setSelected] = useState(null);
    const active = content.weather.find((w) => w.id === selected);

    const choose = (item) => {
        setSelected(item.id);
        onSelect?.(item);
    };

    return (
        <section className="tpl-stille-weather" aria-labelledby="stille-weather-title">
            <div className="tpl-stille-container">
                <div className="tpl-stille-weather-head">
                    <p className="tpl-stille-eyebrow">Inner weather</p>
                    <h2 id="stille-weather-title">{content.home.weatherTitle}</h2>
                    <p className="tpl-stille-lede" style={{ marginTop: 12 }}>
                        {content.home.weatherLede}
                    </p>
                </div>

                <div className="tpl-stille-weather-grid" role="listbox" aria-label="Inner weather">
                    {content.weather.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            role="option"
                            aria-selected={selected === item.id}
                            className={`tpl-stille-weather-btn${selected === item.id ? ' is-active' : ''}`}
                            onClick={() => choose(item)}
                            style={{
                                '--w1': item.sky[0],
                                '--w2': item.sky[1],
                                '--w3': item.sky[2],
                            }}
                        >
                            <span className="tpl-stille-weather-swatch" aria-hidden />
                            <strong>{item.label}</strong>
                        </button>
                    ))}
                </div>

                {active ? (
                    <div className="tpl-stille-weather-result">
                        <div>
                            <p className="tpl-stille-eyebrow">{active.label}</p>
                            <h3 style={{ fontSize: 'var(--text-2xl)' }}>{active.approach}</h3>
                            <p className="tpl-stille-body" style={{ marginTop: 12 }}>
                                {active.suggestion}
                            </p>
                        </div>
                        <div className="tpl-stille-weather-meta">
                            <div className="tpl-stille-weather-chip">
                                <span>Suggested reading</span>
                                <strong>{active.article}</strong>
                            </div>
                            <div className="tpl-stille-weather-chip">
                                <span>Session type</span>
                                <strong>{active.session}</strong>
                            </div>
                        </div>
                    </div>
                ) : null}
            </div>
        </section>
    );
}
