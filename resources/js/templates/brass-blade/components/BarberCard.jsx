import { useRef } from 'react';

export default function BarberCard({ barber }) {
    const ref = useRef(null);

    const onMove = (event) => {
        const node = ref.current;
        if (!node) return;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) return;
        const rect = node.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        node.style.transform = `translate(${x * 0.06}px, ${y * 0.06}px)`;
    };

    const onLeave = () => {
        const node = ref.current;
        if (!node) return;
        node.style.transform = 'translate(0, 0)';
    };

    return (
        <article
            ref={ref}
            className="tpl-brass-barber-card"
            onMouseMove={onMove}
            onMouseLeave={onLeave}
        >
            <img src={barber.image} alt={barber.alt} loading="lazy" width={800} height={1067} />
            <h3>{barber.name}</h3>
            <p className="tpl-brass-barber-role">{barber.role}</p>
            <p className="tpl-brass-body">{barber.bio}</p>
            <p className="tpl-brass-barber-role" style={{ marginTop: 16 }}>
                {barber.specialty}
            </p>
        </article>
    );
}
