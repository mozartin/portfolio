export default function GridLoader({ label = 'Loading grid' }) {
    return (
        <div className="tpl-slab-loader" role="status" aria-live="polite">
            <svg className="tpl-slab-loader-svg" viewBox="0 0 64 64" aria-hidden>
                <rect className="tpl-slab-loader-frame" x="4" y="4" width="56" height="56" fill="none" />
                <line className="tpl-slab-loader-line" x1="4" y1="24" x2="60" y2="24" />
                <line className="tpl-slab-loader-line" x1="4" y1="40" x2="60" y2="40" />
                <line className="tpl-slab-loader-line is-v" x1="24" y1="4" x2="24" y2="60" />
                <line className="tpl-slab-loader-line is-v" x1="40" y1="4" x2="40" y2="60" />
            </svg>
            <span className="tpl-slab-mono">{label}</span>
        </div>
    );
}
