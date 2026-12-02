import { useEffect, useState } from 'react';
import { isOpenNow } from '../content';

export default function OpenBadge() {
    const [open, setOpen] = useState(() => isOpenNow());

    useEffect(() => {
        const tick = () => setOpen(isOpenNow());
        tick();
        const id = window.setInterval(tick, 60_000);
        return () => window.clearInterval(id);
    }, []);

    return (
        <span className={`tpl-bb-open-badge${open ? ' is-open' : ' is-closed'}`}>
            <span className="tpl-bb-open-dot" aria-hidden />
            {open ? 'Open now' : 'Closed now'}
        </span>
    );
}
