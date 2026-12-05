import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { content, projectsByService } from '../content';

export default function ProjectIndex({ onNavigate }) {
    const [filter, setFilter] = useState('all');

    const filters = useMemo(
        () => [
            { id: 'all', label: 'Alles' },
            ...content.services.map((s) => ({ id: s.id, label: s.short })),
        ],
        [],
    );

    const projects = projectsByService(filter);

    return (
        <div>
            <div className="tpl-skela-filters" role="tablist" aria-label="Filter op dienst">
                {filters.map((item) => (
                    <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={filter === item.id}
                        className={`tpl-skela-chip${filter === item.id ? ' is-active' : ''}`}
                        onClick={() => setFilter(item.id)}
                    >
                        {item.label}
                    </button>
                ))}
            </div>

            <div className="tpl-skela-project-grid">
                {projects.map((project) => (
                    <button
                        key={project.slug}
                        type="button"
                        className="tpl-skela-project-card"
                        onClick={() => onNavigate(`/projecten/${project.slug}`)}
                    >
                        <span className="tpl-skela-project-card-media">
                            <img
                                src={project.image}
                                alt=""
                                width={900}
                                height={675}
                                loading="lazy"
                            />
                        </span>
                        <span className="tpl-skela-project-card-body">
                            <span className="tpl-skela-project-card-meta">
                                <span>{project.serviceLabel}</span>
                                <span aria-hidden>·</span>
                                <span>{project.type}</span>
                            </span>
                            <span className="tpl-skela-project-card-title-row">
                                <h3>{project.title}</h3>
                                <ArrowUpRight
                                    className="tpl-skela-project-card-arrow"
                                    size={20}
                                    strokeWidth={1.75}
                                    aria-hidden
                                />
                            </span>
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
}
