import { content } from '../content';

export default function FreshTicker() {
    const items = [...content.ticker, ...content.ticker];

    return (
        <div className="tpl-bb-ticker" role="region" aria-label="Fresh out of the oven">
            <span className="tpl-bb-ticker-label">Fresh out of the oven</span>
            <div className="tpl-bb-ticker-track-wrap">
                <div className="tpl-bb-ticker-track">
                    {items.map((item, index) => (
                        <span key={`${item}-${index}`} className="tpl-bb-ticker-item">
                            {item}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
