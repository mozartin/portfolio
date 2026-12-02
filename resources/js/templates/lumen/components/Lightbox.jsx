import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function Lightbox({ frames, index, onClose, onChange }) {
    const frame = frames[index];

    useEffect(() => {
        const onKey = (event) => {
            if (event.key === 'Escape') onClose();
            if (event.key === 'ArrowRight') onChange((index + 1) % frames.length);
            if (event.key === 'ArrowLeft') onChange((index - 1 + frames.length) % frames.length);
        };
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = prev;
            window.removeEventListener('keydown', onKey);
        };
    }, [frames.length, index, onChange, onClose]);

    if (!frame || typeof document === 'undefined') return null;

    return createPortal(
        <div className="tpl-lumen-lightbox" role="dialog" aria-modal="true" aria-label={frame.title}>
            <div className="tpl-lumen-lightbox-bar">
                <span>
                    Frame {String(index + 1).padStart(2, '0')} / {String(frames.length).padStart(2, '0')}
                </span>
                <button type="button" className="tpl-lumen-lightbox-close" onClick={onClose} aria-label="Close">
                    <X size={22} strokeWidth={1.5} />
                </button>
            </div>
            <div className="tpl-lumen-lightbox-stage">
                <button
                    type="button"
                    className="tpl-lumen-lightbox-nav"
                    aria-label="Previous frame"
                    onClick={() => onChange((index - 1 + frames.length) % frames.length)}
                >
                    <ChevronLeft size={22} strokeWidth={1.5} />
                </button>
                <img src={frame.image} alt={frame.alt} />
                <button
                    type="button"
                    className="tpl-lumen-lightbox-nav"
                    aria-label="Next frame"
                    onClick={() => onChange((index + 1) % frames.length)}
                >
                    <ChevronRight size={22} strokeWidth={1.5} />
                </button>
            </div>
            <div className="tpl-lumen-lightbox-meta">
                <dl className="tpl-lumen-exif">
                    <dt>Title</dt>
                    <dd>{frame.title}</dd>
                </dl>
                <dl className="tpl-lumen-exif">
                    <dt>Camera</dt>
                    <dd>{frame.camera}</dd>
                </dl>
                <dl className="tpl-lumen-exif">
                    <dt>Lens</dt>
                    <dd>{frame.lens}</dd>
                </dl>
                <dl className="tpl-lumen-exif">
                    <dt>Location</dt>
                    <dd>{frame.location}</dd>
                </dl>
            </div>
        </div>,
        document.body,
    );
}
