import { useEffect, useMemo, useState, useTransition } from 'react';
import { content } from '../content';

function parseTime(hhmm) {
    const [h, m] = hhmm.split(':').map(Number);
    return h * 60 + m;
}

function formatEnd(start, duration) {
    const end = parseTime(start) + duration;
    const h = Math.floor(end / 60) % 24;
    const m = end % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function getLisbonNow() {
    const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Lisbon',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    }).formatToParts(new Date());
    const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
    const day = map.weekday;
    const minutes = parseTime(`${map.hour}:${map.minute}`);
    return { day, minutes, label: `${map.hour}:${map.minute}` };
}

function isHappeningNow(cls, now) {
    if (cls.day !== now.day) return false;
    const start = parseTime(cls.start);
    const end = start + cls.duration;
    return now.minutes >= start && now.minutes < end;
}

export default function Timetable({ onReserve, initialClassId }) {
    const { schedule } = content;
    const [now, setNow] = useState(() => getLisbonNow());
    const [day, setDay] = useState(() => {
        const today = getLisbonNow().day;
        return schedule.days.includes(today) ? today : 'Mon';
    });
    const [type, setType] = useState('All');
    const [level, setLevel] = useState('All levels');
    const [spots, setSpots] = useState(() =>
        Object.fromEntries(schedule.classes.map((c) => [c.id, c.spots])),
    );
    const [reserved, setReserved] = useState(() => new Set());
    const [isPending, startTransition] = useTransition();
    const [flashId, setFlashId] = useState(initialClassId || null);

    useEffect(() => {
        const tick = () => setNow(getLisbonNow());
        tick();
        const id = window.setInterval(tick, 30000);
        return () => window.clearInterval(id);
    }, []);

    useEffect(() => {
        if (!flashId) return undefined;
        const t = window.setTimeout(() => setFlashId(null), 2400);
        return () => window.clearTimeout(t);
    }, [flashId]);

    const filtered = useMemo(() => {
        return schedule.classes.filter((cls) => {
            if (cls.day !== day) return false;
            if (type !== 'All' && cls.type !== type) return false;
            if (level !== 'All levels' && cls.level !== level) return false;
            return true;
        });
    }, [day, type, level, schedule.classes]);

    const byPeriod = useMemo(() => {
        return schedule.periods
            .map((period) => ({
                ...period,
                classes: filtered
                    .filter((c) => c.period === period.id)
                    .sort((a, b) => parseTime(a.start) - parseTime(b.start)),
            }))
            .filter((p) => p.classes.length > 0);
    }, [filtered, schedule.periods]);

    const liveClass = useMemo(
        () => schedule.classes.find((c) => isHappeningNow(c, now)),
        [schedule.classes, now],
    );

    const changeDay = (next) => {
        startTransition(() => setDay(next));
    };

    const reserve = (cls) => {
        const left = spots[cls.id] ?? 0;
        if (left <= 0 || reserved.has(cls.id)) return;
        setSpots((prev) => ({ ...prev, [cls.id]: Math.max(0, prev[cls.id] - 1) }));
        setReserved((prev) => new Set(prev).add(cls.id));
        setFlashId(cls.id);
        onReserve?.(cls);
    };

    return (
        <div className="tpl-sol-timetable">
            <div className="tpl-sol-tt-toolbar">
                <div className="tpl-sol-day-tabs" role="tablist" aria-label="Day of week">
                    {schedule.days.map((d) => (
                        <button
                            key={d}
                            type="button"
                            role="tab"
                            aria-selected={day === d}
                            className={`tpl-sol-day-tab${day === d ? ' is-active' : ''}${
                                d === now.day ? ' is-today' : ''
                            }`}
                            onClick={() => changeDay(d)}
                        >
                            {d}
                        </button>
                    ))}
                </div>

                <div className="tpl-sol-filters">
                    <div className="tpl-sol-field">
                        <label htmlFor="sol-filter-type">Class type</label>
                        <select
                            id="sol-filter-type"
                            value={type}
                            onChange={(e) => startTransition(() => setType(e.target.value))}
                        >
                            {schedule.types.map((t) => (
                                <option key={t} value={t}>
                                    {t}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="tpl-sol-field">
                        <label htmlFor="sol-filter-level">Level</label>
                        <select
                            id="sol-filter-level"
                            value={level}
                            onChange={(e) => startTransition(() => setLevel(e.target.value))}
                        >
                            {schedule.levels.map((l) => (
                                <option key={l} value={l}>
                                    {l}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {liveClass ? (
                <div className="tpl-sol-now-banner" role="status">
                    <span className="tpl-sol-now-dot" aria-hidden />
                    <strong>Right now · {now.label} Lisbon</strong>
                    <span>
                        {liveClass.name} with {liveClass.teacher} · until{' '}
                        {formatEnd(liveClass.start, liveClass.duration)}
                    </span>
                    {day !== liveClass.day ? (
                        <button
                            type="button"
                            className="tpl-sol-btn tpl-sol-btn-ghost tpl-sol-btn-sm"
                            onClick={() => changeDay(liveClass.day)}
                        >
                            Jump to {liveClass.day}
                        </button>
                    ) : null}
                </div>
            ) : (
                <div className="tpl-sol-now-banner" role="status">
                    <span className="tpl-sol-now-dot" aria-hidden />
                    <strong>Lisbon · {now.label}</strong>
                    <span>No class in session right now — browse {day} below.</span>
                </div>
            )}

            <div className={`tpl-sol-tt-layout${isPending ? ' is-filtering' : ''}`}>
                {byPeriod.length === 0 ? (
                    <div className="tpl-sol-empty">
                        No classes match these filters on {day}. Try another day or clear a filter.
                    </div>
                ) : (
                    byPeriod.map((period) => (
                        <section
                            key={period.id}
                            className="tpl-sol-period-block"
                            aria-labelledby={`sol-period-${period.id}`}
                        >
                            <div className="tpl-sol-period-head">
                                <h3 id={`sol-period-${period.id}`}>{period.label}</h3>
                                <span>
                                    {period.range} · {period.hint}
                                </span>
                            </div>
                            <div className="tpl-sol-class-list">
                                {period.classes.map((cls) => {
                                    const left = spots[cls.id] ?? 0;
                                    const happening = isHappeningNow(cls, now);
                                    const isReserved = reserved.has(cls.id);
                                    const low = left > 0 && left <= 3;
                                    return (
                                        <article
                                            key={cls.id}
                                            className={`tpl-sol-class-card${
                                                happening ? ' is-now' : ''
                                            }${left === 0 ? ' is-full' : ''}${
                                                flashId === cls.id ? ' is-now' : ''
                                            }`}
                                        >
                                            <div className="tpl-sol-class-time">
                                                {cls.start}
                                                <small>
                                                    {cls.duration} min · ends{' '}
                                                    {formatEnd(cls.start, cls.duration)}
                                                </small>
                                            </div>
                                            <div className="tpl-sol-class-info">
                                                <h4>
                                                    {cls.name}
                                                    {happening ? ' · live now' : ''}
                                                </h4>
                                                <p>
                                                    {cls.teacher} · {cls.type} · {cls.level}
                                                </p>
                                                <div className="tpl-sol-meta-row">
                                                    <span className="tpl-sol-tag">{cls.type}</span>
                                                    <span className="tpl-sol-tag tpl-sol-tag-warm">
                                                        {cls.level}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="tpl-sol-class-actions">
                                                <span
                                                    className={`tpl-sol-spots${
                                                        low ? ' is-low' : ''
                                                    }${left === 0 ? ' is-none' : ''}`}
                                                >
                                                    {left === 0
                                                        ? 'Waitlist only'
                                                        : `${left} spot${left === 1 ? '' : 's'} left`}
                                                </span>
                                                <button
                                                    type="button"
                                                    className="tpl-sol-btn tpl-sol-btn-primary tpl-sol-btn-sm"
                                                    disabled={left === 0 || isReserved}
                                                    onClick={() => reserve(cls)}
                                                >
                                                    {isReserved
                                                        ? 'Reserved'
                                                        : left === 0
                                                          ? 'Full'
                                                          : 'Reserve spot'}
                                                </button>
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        </section>
                    ))
                )}
            </div>
        </div>
    );
}
