import { useMemo, useState } from 'react';
import { ArrowRight, ArrowLeft, Check, Upload, X } from 'lucide-react';
import { content } from '../content';

const STEPS = ['Werk', 'Type', 'Omvang', 'Planning', 'Contact'];

const WORK = [
    { id: 'kozijnen', label: 'Aluminium kozijnen' },
    { id: 'vliesgevels', label: 'Aluminium vliesgevels' },
    { id: 'hsb', label: 'HSB-elementen' },
    { id: 'glasdaken', label: 'Glasdaken' },
    { id: 'combinatie', label: 'Combinatie' },
];

const TYPES = [
    { id: 'nieuwbouw', label: 'Nieuwbouw' },
    { id: 'renovatie', label: 'Renovatie' },
    { id: 'utiliteit', label: 'Utiliteit' },
    { id: 'woning', label: 'Woning' },
];

const empty = {
    work: '',
    projectType: '',
    size: '',
    planning: '',
    files: [],
    name: '',
    email: '',
    phone: '',
    message: '',
};

export default function OfferteForm() {
    const [step, setStep] = useState(0);
    const [data, setData] = useState(empty);
    const [errors, setErrors] = useState({});
    const [done, setDone] = useState(false);

    const progress = useMemo(() => STEPS.map((_, i) => i), []);

    const setField = (key, value) => {
        setData((prev) => ({ ...prev, [key]: value }));
        setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

    const validate = () => {
        const next = {};
        if (step === 0 && !data.work) next.work = 'Kies het type werk.';
        if (step === 1 && !data.projectType) next.projectType = 'Kies het projecttype.';
        if (step === 2 && !data.size.trim()) next.size = 'Geef een indicatie van omvang of aantal.';
        if (step === 3 && !data.planning.trim()) next.planning = 'Geef een indicatie van planning.';
        if (step === 4) {
            if (!data.name.trim()) next.name = 'Vul uw naam in.';
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) next.email = 'Vul een geldig e-mailadres in.';
        }
        setErrors(next);
        return Object.keys(next).length === 0;
    };

    const next = () => {
        if (!validate()) return;
        if (step >= STEPS.length - 1) {
            setDone(true);
            return;
        }
        setStep((s) => s + 1);
    };

    const back = () => setStep((s) => Math.max(0, s - 1));

    const onFiles = (event) => {
        const list = Array.from(event.target.files || []).slice(0, 5);
        setField(
            'files',
            list.map((file) => ({
                name: file.name,
                size: file.size,
                type: file.type,
            })),
        );
    };

    if (done) {
        return (
            <div className="tpl-skela-success" role="status">
                <span className="tpl-skela-tag">
                    <Check size={14} strokeWidth={2.5} /> Verstuurd (demo)
                </span>
                <h3 style={{ marginTop: 16 }}>{content.offerte.successTitle}</h3>
                <p className="tpl-skela-lede" style={{ marginTop: 12 }}>
                    {content.offerte.successText}
                </p>
                <ol>
                    {content.offerte.nextSteps.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ol>
            </div>
        );
    }

    return (
        <div>
            <div className="tpl-skela-progress" aria-hidden>
                {progress.map((i) => (
                    <i
                        key={STEPS[i]}
                        className={i < step ? 'is-done' : i === step ? 'is-current' : undefined}
                    >
                        <span />
                    </i>
                ))}
            </div>
            <p className="tpl-skela-eyebrow">
                Stap {step + 1} van {STEPS.length} — {STEPS[step]}
            </p>

            <div className="tpl-skela-form">
                {step === 0 && (
                    <div className={`tpl-skela-field${errors.work ? ' is-error' : ''}`}>
                        <label id="work-label">Type werk</label>
                        <div className="tpl-skela-choice-grid" role="group" aria-labelledby="work-label">
                            {WORK.map((item) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    className={`tpl-skela-choice${data.work === item.id ? ' is-selected' : ''}`}
                                    onClick={() => setField('work', item.id)}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>
                        {errors.work ? <p className="tpl-skela-error">{errors.work}</p> : null}
                    </div>
                )}

                {step === 1 && (
                    <div className={`tpl-skela-field${errors.projectType ? ' is-error' : ''}`}>
                        <label id="type-label">Projecttype</label>
                        <div className="tpl-skela-choice-grid" role="group" aria-labelledby="type-label">
                            {TYPES.map((item) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    className={`tpl-skela-choice${data.projectType === item.id ? ' is-selected' : ''}`}
                                    onClick={() => setField('projectType', item.id)}
                                >
                                    {item.label}
                                </button>
                            ))}
                        </div>
                        {errors.projectType ? (
                            <p className="tpl-skela-error">{errors.projectType}</p>
                        ) : null}
                    </div>
                )}

                {step === 2 && (
                    <div className={`tpl-skela-field${errors.size ? ' is-error' : ''}`}>
                        <label htmlFor="skela-size">Omvang of hoeveelheid</label>
                        <textarea
                            id="skela-size"
                            value={data.size}
                            onChange={(e) => setField('size', e.target.value)}
                            placeholder="Bijv. ±80 kozijnen, 1.200 m² vliesgevel, 24 HSB-elementen…"
                        />
                        {errors.size ? <p className="tpl-skela-error">{errors.size}</p> : null}
                    </div>
                )}

                {step === 3 && (
                    <>
                        <div className={`tpl-skela-field${errors.planning ? ' is-error' : ''}`}>
                            <label htmlFor="skela-planning">Planning</label>
                            <input
                                id="skela-planning"
                                value={data.planning}
                                onChange={(e) => setField('planning', e.target.value)}
                                placeholder="Gewenste start of opleverperiode"
                            />
                            {errors.planning ? (
                                <p className="tpl-skela-error">{errors.planning}</p>
                            ) : null}
                        </div>
                        <div className="tpl-skela-field">
                            <label htmlFor="skela-files">Tekeningen uploaden (optioneel)</label>
                            <div className="tpl-skela-file">
                                <Upload size={20} strokeWidth={1.75} />
                                <p style={{ margin: 0, fontSize: 15 }}>
                                    PDF, DWG of afbeeldingen — max. 5 bestanden (demo, blijft lokaal).
                                </p>
                                <input
                                    id="skela-files"
                                    type="file"
                                    multiple
                                    accept=".pdf,.dwg,.jpg,.jpeg,.png,.webp"
                                    onChange={onFiles}
                                />
                                {data.files.length ? (
                                    <div className="tpl-skela-file-preview">
                                        {data.files.map((file) => (
                                            <span key={file.name} className="tpl-skela-file-chip">
                                                {file.name}
                                                <button
                                                    type="button"
                                                    aria-label={`Verwijder ${file.name}`}
                                                    onClick={() =>
                                                        setField(
                                                            'files',
                                                            data.files.filter((f) => f.name !== file.name),
                                                        )
                                                    }
                                                    style={{
                                                        border: 0,
                                                        background: 'transparent',
                                                        padding: 0,
                                                        cursor: 'pointer',
                                                        display: 'inline-flex',
                                                    }}
                                                >
                                                    <X size={14} />
                                                </button>
                                            </span>
                                        ))}
                                    </div>
                                ) : null}
                            </div>
                        </div>
                    </>
                )}

                {step === 4 && (
                    <>
                        <div className={`tpl-skela-field${errors.name ? ' is-error' : ''}`}>
                            <label htmlFor="skela-name">Naam</label>
                            <input
                                id="skela-name"
                                value={data.name}
                                onChange={(e) => setField('name', e.target.value)}
                                autoComplete="name"
                            />
                            {errors.name ? <p className="tpl-skela-error">{errors.name}</p> : null}
                        </div>
                        <div className={`tpl-skela-field${errors.email ? ' is-error' : ''}`}>
                            <label htmlFor="skela-email">E-mail</label>
                            <input
                                id="skela-email"
                                type="email"
                                value={data.email}
                                onChange={(e) => setField('email', e.target.value)}
                                autoComplete="email"
                            />
                            {errors.email ? <p className="tpl-skela-error">{errors.email}</p> : null}
                        </div>
                        <div className="tpl-skela-field">
                            <label htmlFor="skela-phone">Telefoon (optioneel)</label>
                            <input
                                id="skela-phone"
                                value={data.phone}
                                onChange={(e) => setField('phone', e.target.value)}
                                autoComplete="tel"
                            />
                        </div>
                        <div className="tpl-skela-field">
                            <label htmlFor="skela-message">Bericht</label>
                            <textarea
                                id="skela-message"
                                value={data.message}
                                onChange={(e) => setField('message', e.target.value)}
                                placeholder="Locatie, systeem of bijzonderheden"
                            />
                        </div>
                    </>
                )}

                <div className="tpl-skela-actions">
                    {step > 0 ? (
                        <button type="button" className="tpl-skela-btn tpl-skela-btn-secondary" onClick={back}>
                            <ArrowLeft size={16} strokeWidth={2} />
                            Terug
                        </button>
                    ) : null}
                    <button type="button" className="tpl-skela-btn tpl-skela-btn-primary" onClick={next}>
                        {step === STEPS.length - 1 ? 'Aanvraag versturen' : 'Volgende'}
                        <ArrowRight className="tpl-skela-btn-arrow" size={16} strokeWidth={2} />
                    </button>
                </div>
            </div>
        </div>
    );
}
