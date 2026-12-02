import { useEffect, useState } from 'react';
import { getShopStatus } from '../content';

export default function StatusBadge() {
    const [status, setStatus] = useState(() => getShopStatus());

    useEffect(() => {
        const tick = () => setStatus(getShopStatus());
        tick();
        const id = window.setInterval(tick, 60_000);
        return () => window.clearInterval(id);
    }, []);

    return (
        <span
            className={`tpl-brass-status${status.open ? ' is-open' : ''}`}
            role="status"
            aria-live="polite"
        >
            <span className="tpl-brass-status-dot" aria-hidden />
            <span>{status.label}</span>
            <span className="tpl-brass-status-detail">{status.detail}</span>
        </span>
    );
}
