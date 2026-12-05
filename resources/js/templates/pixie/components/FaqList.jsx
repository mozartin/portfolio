import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export default function FaqList({ items }) {
    const [open, setOpen] = useState(0);

    return (
        <div className="tpl-pix-faq">
            {items.map((item, index) => {
                const isOpen = open === index;
                const panelId = `pix-faq-panel-${index}`;
                const buttonId = `pix-faq-btn-${index}`;
                return (
                    <div key={item.q} className={`tpl-pix-faq-item${isOpen ? ' is-open' : ''}`}>
                        <h3>
                            <button
                                type="button"
                                id={buttonId}
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                onClick={() => setOpen(isOpen ? -1 : index)}
                            >
                                <span>{item.q}</span>
                                {isOpen ? <Minus size={20} aria-hidden /> : <Plus size={20} aria-hidden />}
                            </button>
                        </h3>
                        <div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            hidden={!isOpen}
                            className="tpl-pix-faq-panel"
                        >
                            <p>{item.a}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
