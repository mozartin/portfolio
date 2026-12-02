import { ImagePlus, X } from 'lucide-react';
import { useRef, useState } from 'react';

export default function ReferenceUpload({ files, onChange }) {
    const inputRef = useRef(null);
    const [dragging, setDragging] = useState(false);
    const [error, setError] = useState('');

    const addFiles = (list) => {
        const incoming = Array.from(list || []).filter((f) => f.type.startsWith('image/'));
        if (!incoming.length) {
            setError('Please choose image files (JPG, PNG, WEBP).');
            return;
        }
        setError('');
        const next = [...files];
        incoming.slice(0, 6 - files.length).forEach((file) => {
            next.push({
                id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2, 7)}`,
                name: file.name,
                url: URL.createObjectURL(file),
            });
        });
        onChange(next.slice(0, 6));
    };

    const remove = (id) => {
        const target = files.find((f) => f.id === id);
        if (target?.url) URL.revokeObjectURL(target.url);
        onChange(files.filter((f) => f.id !== id));
    };

    return (
        <div>
            <div
                className={`tpl-ink-upload${dragging ? ' is-drag' : ''}`}
                onDragOver={(e) => {
                    e.preventDefault();
                    setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                    e.preventDefault();
                    setDragging(false);
                    addFiles(e.dataTransfer.files);
                }}
            >
                <label className="tpl-ink-upload-label">
                    <ImagePlus size={28} strokeWidth={1.5} aria-hidden />
                    <strong>Drop reference images</strong>
                    <span>or click to browse · up to 6 photos</span>
                    <input
                        ref={inputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) => {
                            addFiles(e.target.files);
                            e.target.value = '';
                        }}
                    />
                </label>
            </div>
            {error ? <p className="tpl-ink-field-error" style={{ marginTop: 8 }}>{error}</p> : null}
            {files.length ? (
                <div className="tpl-ink-preview-grid">
                    {files.map((file) => (
                        <div key={file.id} className="tpl-ink-preview">
                            <img src={file.url} alt={`Reference ${file.name}`} />
                            <button type="button" aria-label={`Remove ${file.name}`} onClick={() => remove(file.id)}>
                                <X size={14} strokeWidth={2} />
                            </button>
                        </div>
                    ))}
                </div>
            ) : null}
        </div>
    );
}
