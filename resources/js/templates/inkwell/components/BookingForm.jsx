import { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { content, formatGbp } from '../content';
import PlacementPicker from './PlacementPicker';
import ReferenceUpload from './ReferenceUpload';

const empty = {
    name: '',
    email: '',
    phone: '',
    service: '',
    artist: 'any',
    slot: '',
    placement: 'forearm',
    flashId: '',
    notes: '',
};

export default function BookingForm({ initialService, initialFlash, initialArtist, initialPlacement }) {
    const flashItem = content.flash.find((f) => f.id === initialFlash);

    const [values, setValues] = useState(() => ({
        ...empty,
        service: initialService || (flashItem ? 'flash' : ''),
        artist: initialArtist || flashItem?.artistId || 'any',
        placement: initialPlacement || 'forearm',
        flashId: flashItem?.id || '',
    }));
    const [files, setFiles] = useState([]);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('idle');

    const selectedService = content.book.services.find((s) => s.id === values.service);
    const selectedArtist =
        values.artist === 'any'
            ? { name: 'First available' }
            : content.artists.find((a) => a.id === values.artist);
    const selectedFlash = content.flash.find((f) => f.id === values.flashId);
    const selectedPlacement = content.placements.find((p) => p.id === values.placement);

    const summary = useMemo(
        () => ({
            service: selectedService?.label ?? '—',
            price: selectedFlash
                ? formatGbp(selectedFlash.price)
                : selectedService
                  ? selectedService.price
                      ? formatGbp(selectedService.price)
                      : 'Consult'
                  : '—',
            artist: selectedArtist?.name ?? '—',
            slot: values.slot || '—',
            placement: selectedPlacement?.label ?? '—',
            flash: selectedFlash?.title ?? '—',
        }),
        [selectedService, selectedArtist, selectedFlash, selectedPlacement, values.slot],
    );

    const setField = (key, value) => {
        setValues((prev) => ({ ...prev, [key]: value }));
        setStatus((prev) => (prev === 'error' ? 'idle' : prev));
        setErrors((prev) => {
            const next = { ...prev };
            delete next[key];
            return next;
        });
    };

    const validate = () => {
        const next = {};
        if (!values.name.trim()) next.name = 'Please tell us your name.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
            next.email = 'Enter a valid email so we can confirm.';
        }
        if (!values.phone.trim() || values.phone.trim().length < 8) {
            next.phone = 'Add a phone number we can reach.';
        }
        if (!values.service) next.service = 'Choose a service.';
        if (!values.slot) next.slot = 'Pick a time slot.';
        if (!values.placement) next.placement = 'Choose a placement.';
        if (values.service === 'flash' && !values.flashId) {
            next.flashId = 'Pick a flash design or browse Artists & Flash.';
        }
        setErrors(next);
        return Object.keys(next).length === 0;
    };

    const onSubmit = (event) => {
        event.preventDefault();
        if (!validate()) {
            setStatus('error');
            return;
        }
        setStatus('success');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (status === 'success') {
        return (
            <div className="tpl-ink-success" role="status">
                <CheckCircle2 size={40} strokeWidth={1.5} color="var(--success)" aria-hidden />
                <h2>{content.book.success.title}</h2>
                <p className="tpl-ink-body">{content.book.success.body}</p>
                <p className="tpl-ink-mono">
                    {summary.service} · {summary.placement} · {summary.slot}
                </p>
                <button
                    type="button"
                    className="tpl-ink-btn tpl-ink-btn-secondary"
                    onClick={() => {
                        setStatus('idle');
                        setValues({
                            ...empty,
                            service: initialService || '',
                            artist: initialArtist || 'any',
                            placement: initialPlacement || 'forearm',
                            flashId: initialFlash || '',
                        });
                        setFiles([]);
                    }}
                >
                    Book another
                </button>
            </div>
        );
    }

    return (
        <div className="tpl-ink-book-layout">
            <form className="tpl-ink-form" onSubmit={onSubmit} noValidate>
                {status === 'error' ? (
                    <div className="tpl-ink-banner tpl-ink-banner-error" role="alert">
                        Fix the highlighted fields and try again.
                    </div>
                ) : null}

                {selectedFlash ? (
                    <div className="tpl-ink-banner tpl-ink-banner-info">
                        Flash selected: <strong>{selectedFlash.title}</strong> ({formatGbp(selectedFlash.price)})
                    </div>
                ) : null}

                <div className="tpl-ink-form-row">
                    <div className={`tpl-ink-field${errors.name ? ' is-error' : ''}`}>
                        <label htmlFor="ink-name">Name</label>
                        <input
                            id="ink-name"
                            value={values.name}
                            onChange={(e) => setField('name', e.target.value)}
                            autoComplete="name"
                        />
                        {errors.name ? <span className="tpl-ink-field-error">{errors.name}</span> : null}
                    </div>
                    <div className={`tpl-ink-field${errors.email ? ' is-error' : ''}`}>
                        <label htmlFor="ink-email">Email</label>
                        <input
                            id="ink-email"
                            type="email"
                            value={values.email}
                            onChange={(e) => setField('email', e.target.value)}
                            autoComplete="email"
                        />
                        {errors.email ? <span className="tpl-ink-field-error">{errors.email}</span> : null}
                    </div>
                </div>

                <div className="tpl-ink-form-row">
                    <div className={`tpl-ink-field${errors.phone ? ' is-error' : ''}`}>
                        <label htmlFor="ink-phone">Phone</label>
                        <input
                            id="ink-phone"
                            type="tel"
                            value={values.phone}
                            onChange={(e) => setField('phone', e.target.value)}
                            autoComplete="tel"
                        />
                        {errors.phone ? <span className="tpl-ink-field-error">{errors.phone}</span> : null}
                    </div>
                    <div className={`tpl-ink-field${errors.service ? ' is-error' : ''}`}>
                        <label htmlFor="ink-service">Service</label>
                        <select
                            id="ink-service"
                            value={values.service}
                            onChange={(e) => setField('service', e.target.value)}
                        >
                            <option value="">Select…</option>
                            {content.book.services.map((s) => (
                                <option key={s.id} value={s.id}>
                                    {s.label}
                                    {s.price ? ` · from ${formatGbp(s.price)}` : ''}
                                </option>
                            ))}
                        </select>
                        {errors.service ? <span className="tpl-ink-field-error">{errors.service}</span> : null}
                    </div>
                </div>

                <div className="tpl-ink-form-row">
                    <div className="tpl-ink-field">
                        <label htmlFor="ink-artist">Artist</label>
                        <select
                            id="ink-artist"
                            value={values.artist}
                            onChange={(e) => setField('artist', e.target.value)}
                        >
                            <option value="any">First available</option>
                            {content.artists.map((a) => (
                                <option key={a.id} value={a.id}>
                                    {a.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className={`tpl-ink-field${errors.slot ? ' is-error' : ''}`}>
                        <label htmlFor="ink-slot">Preferred slot</label>
                        <select
                            id="ink-slot"
                            value={values.slot}
                            onChange={(e) => setField('slot', e.target.value)}
                        >
                            <option value="">Select…</option>
                            {content.book.slots.map((slot) => (
                                <option key={slot} value={slot}>
                                    {slot}
                                </option>
                            ))}
                        </select>
                        {errors.slot ? <span className="tpl-ink-field-error">{errors.slot}</span> : null}
                    </div>
                </div>

                {values.service === 'flash' ? (
                    <div className={`tpl-ink-field${errors.flashId ? ' is-error' : ''}`}>
                        <label htmlFor="ink-flash">Flash design</label>
                        <select
                            id="ink-flash"
                            value={values.flashId}
                            onChange={(e) => setField('flashId', e.target.value)}
                        >
                            <option value="">Select from the wall…</option>
                            {content.flash.map((f) => (
                                <option key={f.id} value={f.id}>
                                    {f.title} · {formatGbp(f.price)}
                                </option>
                            ))}
                        </select>
                        {errors.flashId ? <span className="tpl-ink-field-error">{errors.flashId}</span> : null}
                    </div>
                ) : null}

                <div className="tpl-ink-field">
                    <label>Placement</label>
                    <PlacementPicker value={values.placement} onChange={(id) => setField('placement', id)} />
                    {errors.placement ? <span className="tpl-ink-field-error">{errors.placement}</span> : null}
                </div>

                <div className="tpl-ink-field">
                    <label>Reference images</label>
                    <ReferenceUpload files={files} onChange={setFiles} />
                </div>

                <div className="tpl-ink-field">
                    <label htmlFor="ink-notes">Notes</label>
                    <textarea
                        id="ink-notes"
                        value={values.notes}
                        onChange={(e) => setField('notes', e.target.value)}
                        placeholder="Size goals, cover-up details, allergies…"
                    />
                </div>

                <button type="submit" className="tpl-ink-btn tpl-ink-btn-primary">
                    Request booking
                </button>
            </form>

            <aside className="tpl-ink-summary" aria-label="Booking summary">
                <h3>Session slip</h3>
                <div className="tpl-ink-line-accent" />
                <dl>
                    <div>
                        <dt>Service</dt>
                        <dd>{summary.service}</dd>
                    </div>
                    <div>
                        <dt>Flash</dt>
                        <dd>{summary.flash}</dd>
                    </div>
                    <div>
                        <dt>Placement</dt>
                        <dd>{summary.placement}</dd>
                    </div>
                    <div>
                        <dt>Artist</dt>
                        <dd>{summary.artist}</dd>
                    </div>
                    <div>
                        <dt>Slot</dt>
                        <dd>{summary.slot}</dd>
                    </div>
                    <div>
                        <dt>From</dt>
                        <dd className="tpl-ink-price">{summary.price}</dd>
                    </div>
                    <div>
                        <dt>References</dt>
                        <dd>{files.length ? `${files.length} attached` : 'None yet'}</dd>
                    </div>
                </dl>
                <p className="tpl-ink-mono" style={{ color: 'var(--grey)' }}>
                    £50 deposit after artist confirmation
                </p>
            </aside>
        </div>
    );
}
