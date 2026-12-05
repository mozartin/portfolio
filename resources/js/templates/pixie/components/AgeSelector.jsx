import { content } from '../content';

export default function AgeSelector({ value, onChange, idPrefix = 'pix-age', allowAll = true }) {
    return (
        <div className="tpl-pix-age-selector" role="tablist" aria-label="Filter by age">
            {allowAll ? (
                <button
                    type="button"
                    role="tab"
                    id={`${idPrefix}-all`}
                    aria-selected={value === 'all'}
                    className={`tpl-pix-age-chip${value === 'all' ? ' is-active' : ''}`}
                    onClick={() => onChange('all')}
                >
                    All ages
                </button>
            ) : null}
            {content.ages.map((age) => (
                <button
                    type="button"
                    role="tab"
                    key={age.id}
                    id={`${idPrefix}-${age.id}`}
                    aria-selected={value === age.id}
                    className={`tpl-pix-age-chip${value === age.id ? ' is-active' : ''}`}
                    onClick={() => onChange(age.id)}
                    title={age.blurb}
                >
                    {age.label}
                </button>
            ))}
        </div>
    );
}
