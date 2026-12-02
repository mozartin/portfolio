export default function RotatingBadge({ text = 'fresh every morning · ', className = '' }) {
    const repeated = `${text}${text}${text}`;

    return (
        <div className={`tpl-bb-rotating-badge${className ? ` ${className}` : ''}`} aria-hidden>
            <div className="tpl-bb-rotating-badge-ring">
                <svg viewBox="0 0 200 200" width="160" height="160">
                    <defs>
                        <path
                            id="bb-circle-path"
                            d="M 100,100 m -72,0 a 72,72 0 1,1 144,0 a 72,72 0 1,1 -144,0"
                        />
                    </defs>
                    <text className="tpl-bb-rotating-badge-text">
                        <textPath href="#bb-circle-path" startOffset="0%">
                            {repeated}
                        </textPath>
                    </text>
                </svg>
            </div>
            <span className="tpl-bb-rotating-badge-core" />
        </div>
    );
}
