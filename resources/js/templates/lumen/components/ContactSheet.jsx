import { useState } from 'react';
import Lightbox from './Lightbox';

export default function ContactSheet({ frames }) {
    const [openIndex, setOpenIndex] = useState(null);

    return (
        <>
            <div className="tpl-lumen-sheet" role="list">
                {frames.map((frame, index) => (
                    <button
                        key={frame.id}
                        type="button"
                        className="tpl-lumen-sheet-cell"
                        data-cursor="view"
                        role="listitem"
                        onClick={() => setOpenIndex(index)}
                        aria-label={`Open ${frame.title}`}
                    >
                        <img src={frame.image} alt={frame.alt} loading="lazy" />
                        <span className="tpl-lumen-sheet-index">{String(index + 1).padStart(2, '0')}</span>
                    </button>
                ))}
            </div>
            {openIndex !== null ? (
                <Lightbox
                    frames={frames}
                    index={openIndex}
                    onClose={() => setOpenIndex(null)}
                    onChange={setOpenIndex}
                />
            ) : null}
        </>
    );
}
