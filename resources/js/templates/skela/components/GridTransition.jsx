/** Page-transition loader adapted from the Slab template grid. */
export default function GridTransition({ active }) {
    return (
        <div
            className={`tpl-skela-transition${active ? ' is-active' : ''}`}
            aria-hidden={!active}
        >
            <svg className="tpl-skela-transition-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
                <line className="tpl-skela-t-line" x1="0" y1="20" x2="100" y2="20" />
                <line className="tpl-skela-t-line" x1="0" y1="40" x2="100" y2="40" />
                <line className="tpl-skela-t-line" x1="0" y1="60" x2="100" y2="60" />
                <line className="tpl-skela-t-line" x1="0" y1="80" x2="100" y2="80" />
                <line className="tpl-skela-t-line is-v" x1="25" y1="0" x2="25" y2="100" />
                <line className="tpl-skela-t-line is-v" x1="50" y1="0" x2="50" y2="100" />
                <line className="tpl-skela-t-line is-v" x1="75" y1="0" x2="75" y2="100" />
                <rect className="tpl-skela-t-rect" x="0" y="0" width="100" height="100" />
            </svg>
        </div>
    );
}
