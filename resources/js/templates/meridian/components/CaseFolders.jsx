import { useId, useState } from 'react';
import { content } from '../content';

export default function CaseFolders({ folders = content.practice.folders }) {
    const [active, setActive] = useState(folders[0]?.id);
    const baseId = useId();
    const current = folders.find((f) => f.id === active) || folders[0];

    if (!current) return null;

    return (
        <div className="tpl-meridian-folders" role="tablist" aria-label="Practice area case files">
            <div className="tpl-meridian-folder-tabs">
                {folders.map((folder) => {
                    const selected = folder.id === current.id;
                    return (
                        <button
                            key={folder.id}
                            type="button"
                            role="tab"
                            id={`${baseId}-tab-${folder.id}`}
                            aria-selected={selected}
                            aria-controls={`${baseId}-panel-${folder.id}`}
                            tabIndex={selected ? 0 : -1}
                            className={`tpl-meridian-folder-tab${selected ? ' is-active' : ''}`}
                            onClick={() => setActive(folder.id)}
                            onKeyDown={(event) => {
                                if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp' && event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
                                    return;
                                }
                                event.preventDefault();
                                const idx = folders.findIndex((f) => f.id === current.id);
                                const delta =
                                    event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1 : -1;
                                const next = folders[(idx + delta + folders.length) % folders.length];
                                setActive(next.id);
                            }}
                        >
                            {folder.tab}
                        </button>
                    );
                })}
            </div>

            <div
                key={current.id}
                className="tpl-meridian-folder-panel"
                role="tabpanel"
                id={`${baseId}-panel-${current.id}`}
                aria-labelledby={`${baseId}-tab-${current.id}`}
            >
                <div className="tpl-meridian-folder-slide">
                    <div className="tpl-meridian-folder-meta">
                        <div>
                            <p className="tpl-meridian-eyebrow">Case file</p>
                            <h3>{current.title}</h3>
                            <p className="tpl-meridian-body" style={{ marginTop: 16 }}>
                                {current.summary}
                            </p>
                        </div>
                        <ol className="tpl-meridian-folder-process">
                            {current.process.map((step, index) => (
                                <li key={step}>
                                    <span>{String(index + 1).padStart(2, '0')}</span>
                                    {step}
                                </li>
                            ))}
                        </ol>
                        <dl className="tpl-meridian-folder-facts">
                            <div>
                                <dt>Typical timeline</dt>
                                <dd>{current.timeline}</dd>
                            </div>
                            <div>
                                <dt>Fee structure</dt>
                                <dd>{current.fees}</dd>
                            </div>
                        </dl>
                    </div>
                    <div className="tpl-meridian-folder-media">
                        <img
                            src={current.image}
                            alt={current.alt}
                            loading="lazy"
                            width={900}
                            height={700}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
