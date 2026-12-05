import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { content } from '../content';

export default function ServicesExplorer({ onNavigate }) {
    const [active, setActive] = useState(content.services[0]?.id);

    return (
        <div className="tpl-skela-explorer" role="list">
            {content.services.map((service) => {
                const isActive = active === service.id;
                return (
                    <button
                        key={service.id}
                        type="button"
                        role="listitem"
                        className={`tpl-skela-explorer-panel${isActive ? ' is-active' : ''}`}
                        aria-expanded={isActive}
                        onMouseEnter={() => setActive(service.id)}
                        onFocus={() => setActive(service.id)}
                        onClick={() => {
                            const mobile =
                                typeof window !== 'undefined' &&
                                window.matchMedia('(max-width: 859px)').matches;
                            if (mobile || isActive) onNavigate(service.path);
                            else setActive(service.id);
                        }}
                    >
                        <img src={service.panelImage} alt="" width={900} height={1200} loading="lazy" />
                        <div className="tpl-skela-explorer-body">
                            <h3>{service.name}</h3>
                            <p>{service.summary}</p>
                            <span className="tpl-skela-btn tpl-skela-btn-ghost tpl-skela-explorer-link">
                                Naar dienst
                                <ArrowUpRight size={16} strokeWidth={2} />
                            </span>
                        </div>
                    </button>
                );
            })}
        </div>
    );
}
