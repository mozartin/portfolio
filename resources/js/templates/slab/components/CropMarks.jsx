export default function CropMarks({ className = '' }) {
    return (
        <div className={`tpl-slab-crops ${className}`.trim()} aria-hidden>
            <span className="tpl-slab-crop is-tl" />
            <span className="tpl-slab-crop is-tr" />
            <span className="tpl-slab-crop is-bl" />
            <span className="tpl-slab-crop is-br" />
        </div>
    );
}
