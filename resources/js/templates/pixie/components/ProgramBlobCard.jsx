export default function ProgramBlobCard({
    program,
    index = 0,
    visible = true,
    onSelect,
    compact = false,
}) {
    const shapeClass = `tpl-pix-blob-shape-${(index % 5) + 1}`;

    return (
        <article
            className={`tpl-pix-program-card accent-${program.accent}${visible ? ' is-shown' : ' is-hidden'}${
                compact ? ' is-compact' : ''
            }`}
            style={{ '--pix-stagger': `${index * 55}ms` }}
            data-program={program.id}
        >
            <div className={`tpl-pix-blob ${shapeClass}`}>
                <img
                    src={program.image}
                    alt={program.alt}
                    loading="lazy"
                    width={900}
                    height={720}
                />
            </div>
            <span className="tpl-pix-sticker" aria-hidden>
                {program.sticker}
            </span>
            <div className="tpl-pix-program-body">
                <p className="tpl-pix-program-badge">{program.badge}</p>
                <h3>{program.name}</h3>
                <p className="tpl-pix-program-summary">{program.summary}</p>
                <div className="tpl-pix-program-meta">
                    <span>
                        {program.price}
                        <small>{program.unit}</small>
                    </span>
                    <span>{program.duration}</span>
                    <span>{program.scheduleHint}</span>
                </div>
                {onSelect ? (
                    <button type="button" className="tpl-pix-linkish" onClick={() => onSelect(program)}>
                        View details
                    </button>
                ) : null}
            </div>
        </article>
    );
}
