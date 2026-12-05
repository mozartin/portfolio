import { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { content, formatEur } from '../content';

const empty = {
    owner: '',
    email: '',
    phone: '',
    petName: '',
    breed: '',
    size: '',
    temperament: '',
    notes: '',
    package: '',
    preferred: '',
};

export default function BookingForm({ initial = {} }) {
    const [values, setValues] = useState(() => ({
        ...empty,
        petName: initial.petName || '',
        size: initial.size
            ? content.book.sizes.find((s) => s.toLowerCase() === String(initial.size).toLowerCase()) || ''
            : '',
        package: initial.package || '',
        notes: [
            initial.pet ? `Pet type: ${initial.pet}` : '',
            initial.coat ? `Coat: ${initial.coat}` : '',
            initial.addons ? `Add-ons: ${initial.addons}` : '',
            initial.total ? `Calculator total: ${formatEur(Number(initial.total) || 0)}` : '',
        ]
            .filter(Boolean)
            .join('\n'),
    }));
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('idle');

    const packageOptions = useMemo(
        () => content.packages.calculator.packages.map((p) => ({ id: p.id, label: p.label })),
        [],
    );

    const setField = (key, value) => {
        setValues((prev) => ({ ...prev, [key]: value }));
        setErrors((prev) => {
            if (!prev[key]) return prev;
            const next = { ...prev };
            delete next[key];
            return next;
        });
    };

    const validate = () => {
        const next = {};
        if (!values.owner.trim()) next.owner = 'Please add your name.';
        if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
            next.email = 'Enter a valid email.';
        }
        if (!values.phone.trim()) next.phone = 'Add a phone number.';
        if (!values.petName.trim()) next.petName = 'What is your pet’s name?';
        if (!values.breed.trim()) next.breed = 'Breed helps us plan the cut.';
        if (!values.size) next.size = 'Pick a size.';
        if (!values.temperament) next.temperament = 'Temperament helps us pace the visit.';
        if (!values.package) next.package = 'Choose a package.';
        if (!values.preferred) next.preferred = 'Suggest a preferred day.';
        return next;
    };

    const onSubmit = (event) => {
        event.preventDefault();
        const next = validate();
        setErrors(next);
        if (Object.keys(next).length) {
            setStatus('error');
            return;
        }
        setStatus('success');
    };

    if (status === 'success') {
        return (
            <div className="tpl-wagz-form-success" role="status">
                <CheckCircle2 size={36} strokeWidth={1.75} aria-hidden />
                <h3>{content.book.success.title}</h3>
                <p>{content.book.success.body}</p>
            </div>
        );
    }

    return (
        <form className="tpl-wagz-form" onSubmit={onSubmit} noValidate>
            <div className="tpl-wagz-form-grid">
                <label className={errors.owner ? 'is-error' : undefined}>
                    <span>Your name</span>
                    <input
                        type="text"
                        name="owner"
                        autoComplete="name"
                        value={values.owner}
                        onChange={(e) => setField('owner', e.target.value)}
                    />
                    {errors.owner ? <em>{errors.owner}</em> : null}
                </label>
                <label className={errors.email ? 'is-error' : undefined}>
                    <span>Email</span>
                    <input
                        type="email"
                        name="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => setField('email', e.target.value)}
                    />
                    {errors.email ? <em>{errors.email}</em> : null}
                </label>
                <label className={errors.phone ? 'is-error' : undefined}>
                    <span>Phone</span>
                    <input
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => setField('phone', e.target.value)}
                    />
                    {errors.phone ? <em>{errors.phone}</em> : null}
                </label>
                <label className={errors.petName ? 'is-error' : undefined}>
                    <span>Pet name</span>
                    <input
                        type="text"
                        name="petName"
                        value={values.petName}
                        onChange={(e) => setField('petName', e.target.value)}
                    />
                    {errors.petName ? <em>{errors.petName}</em> : null}
                </label>
                <label className={errors.breed ? 'is-error' : undefined}>
                    <span>Breed</span>
                    <input
                        type="text"
                        name="breed"
                        placeholder="e.g. Cavapoo, Maine Coon"
                        value={values.breed}
                        onChange={(e) => setField('breed', e.target.value)}
                    />
                    {errors.breed ? <em>{errors.breed}</em> : null}
                </label>
                <label className={errors.size ? 'is-error' : undefined}>
                    <span>Size</span>
                    <select name="size" value={values.size} onChange={(e) => setField('size', e.target.value)}>
                        <option value="">Select size</option>
                        {content.book.sizes.map((size) => (
                            <option key={size} value={size}>
                                {size}
                            </option>
                        ))}
                    </select>
                    {errors.size ? <em>{errors.size}</em> : null}
                </label>
            </div>

            <fieldset className={errors.temperament ? 'is-error' : undefined}>
                <legend>Temperament</legend>
                <div className="tpl-wagz-temperament">
                    {content.book.temperaments.map((item) => (
                        <label key={item.id} className={values.temperament === item.id ? 'is-selected' : undefined}>
                            <input
                                type="radio"
                                name="temperament"
                                value={item.id}
                                checked={values.temperament === item.id}
                                onChange={() => setField('temperament', item.id)}
                            />
                            <strong>{item.label}</strong>
                            <span>{item.hint}</span>
                        </label>
                    ))}
                </div>
                {errors.temperament ? <em>{errors.temperament}</em> : null}
            </fieldset>

            <div className="tpl-wagz-form-grid is-two">
                <label className={errors.package ? 'is-error' : undefined}>
                    <span>Package</span>
                    <select
                        name="package"
                        value={values.package}
                        onChange={(e) => setField('package', e.target.value)}
                    >
                        <option value="">Select package</option>
                        {packageOptions.map((item) => (
                            <option key={item.id} value={item.id}>
                                {item.label}
                            </option>
                        ))}
                    </select>
                    {errors.package ? <em>{errors.package}</em> : null}
                </label>
                <label className={errors.preferred ? 'is-error' : undefined}>
                    <span>Preferred day</span>
                    <input
                        type="date"
                        name="preferred"
                        value={values.preferred}
                        onChange={(e) => setField('preferred', e.target.value)}
                    />
                    {errors.preferred ? <em>{errors.preferred}</em> : null}
                </label>
            </div>

            <label>
                <span>Notes for the groomer</span>
                <textarea
                    name="notes"
                    rows={4}
                    value={values.notes}
                    onChange={(e) => setField('notes', e.target.value)}
                    placeholder="Sensitive ears, hates nail clippers, prefers Tess…"
                />
            </label>

            {status === 'error' ? (
                <p className="tpl-wagz-form-banner is-error" role="alert">
                    Please fix the highlighted fields.
                </p>
            ) : null}

            <button type="submit" className="tpl-wagz-btn tpl-wagz-btn-primary tpl-wagz-btn-wiggle">
                Request appointment
            </button>
        </form>
    );
}
