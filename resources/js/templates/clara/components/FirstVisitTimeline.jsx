import {
    CalendarCheck,
    ClipboardList,
    DoorOpen,
    MessageCircle,
    Scan,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { content } from '../content';

const ICONS = {
    DoorOpen,
    MessageCircle,
    Scan,
    ClipboardList,
    CalendarCheck,
};

export default function FirstVisitTimeline() {
    const { firstVisit } = content.studio;
    const ref = useRef(null);
    const [active, setActive] = useState(0);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return undefined;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setInView(true);
            },
            { threshold: 0.2 },
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!inView) return undefined;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) {
            setActive(firstVisit.steps.length - 1);
            return undefined;
        }
        let i = 0;
        setActive(0);
        const id = window.setInterval(() => {
            i += 1;
            if (i >= firstVisit.steps.length) {
                window.clearInterval(id);
                return;
            }
            setActive(i);
        }, 700);
        return () => window.clearInterval(id);
    }, [inView, firstVisit.steps.length]);

    return (
        <div ref={ref} className="tpl-clara-timeline">
            <ol className="tpl-clara-timeline-list">
                {firstVisit.steps.map((step, index) => {
                    const Icon = ICONS[step.icon] || DoorOpen;
                    const isOn = index <= active;
                    return (
                        <li
                            key={step.id}
                            className={`tpl-clara-timeline-step${isOn ? ' is-on' : ''}`}
                            style={{ transitionDelay: `${index * 60}ms` }}
                        >
                            <div className="tpl-clara-timeline-icon" aria-hidden>
                                <Icon size={22} strokeWidth={1.75} />
                            </div>
                            <div>
                                <span className="tpl-clara-timeline-index">Step {index + 1}</span>
                                <h3>{step.title}</h3>
                                <p>{step.detail}</p>
                            </div>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}
