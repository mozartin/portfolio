import { useEffect, useRef, useState } from 'react';

export default function CursorLight({ children, className = '' }) {
    const stageRef = useRef(null);
    const lightRef = useRef(null);
    const rafRef = useRef(0);
    const posRef = useRef({ x: 0, y: 0 });
    const [lit, setLit] = useState(false);

    useEffect(() => {
        const reduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const coarse =
            typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;
        if (reduced || coarse) return undefined;

        const stage = stageRef.current;
        const light = lightRef.current;
        if (!stage || !light) return undefined;

        const onMove = (event) => {
            const rect = stage.getBoundingClientRect();
            posRef.current = {
                x: event.clientX - rect.left,
                y: event.clientY - rect.top,
            };
            if (!rafRef.current) {
                rafRef.current = requestAnimationFrame(() => {
                    const { x, y } = posRef.current;
                    light.style.transform = `translate(${x}px, ${y}px)`;
                    rafRef.current = 0;
                });
            }
            if (!lit) setLit(true);
        };

        const onLeave = () => setLit(false);

        stage.addEventListener('pointermove', onMove);
        stage.addEventListener('pointerleave', onLeave);
        return () => {
            stage.removeEventListener('pointermove', onMove);
            stage.removeEventListener('pointerleave', onLeave);
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [lit]);

    return (
        <div
            ref={stageRef}
            className={`tpl-eclat-light-stage${lit ? ' is-lit' : ''}${className ? ` ${className}` : ''}`}
        >
            <div ref={lightRef} className="tpl-eclat-cursor-light" aria-hidden />
            {children}
        </div>
    );
}
