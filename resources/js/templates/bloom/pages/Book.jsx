import { useEffect, useState } from 'react';
import Reveal from '../components/Reveal';
import BookingForm from '../components/BookingForm';
import { content, DESIGN_STORAGE_KEY } from '../content';

export default function Book() {
    const { book } = content;
    const [design, setDesign] = useState(null);

    useEffect(() => {
        try {
            const raw = sessionStorage.getItem(DESIGN_STORAGE_KEY);
            if (raw) setDesign(JSON.parse(raw));
        } catch {
            setDesign(null);
        }
    }, []);

    return (
        <div className="tpl-bloom-page">
            <section className="tpl-bloom-page-hero">
                <div className="tpl-bloom-container tpl-bloom-page-hero-grid">
                    <div>
                        <p className="tpl-bloom-eyebrow">{book.eyebrow}</p>
                        <h1>{book.title}</h1>
                        <p className="tpl-bloom-lede">{book.lede}</p>
                        <div className="tpl-bloom-pill-row">
                            <span className="tpl-bloom-pill">
                                <strong>{content.hours}</strong>
                                open weeks
                            </span>
                            <span className="tpl-bloom-pill">
                                <strong>{content.phone}</strong>
                                questions welcome
                            </span>
                        </div>
                    </div>
                    <div className="tpl-bloom-media tpl-bloom-media-gloss tpl-bloom-media-wide">
                        <img
                            src={book.heroImage}
                            alt={book.heroAlt}
                            width={1400}
                            height={933}
                        />
                    </div>
                </div>
            </section>

            <section className="tpl-bloom-section" style={{ paddingTop: 0 }}>
                <div className="tpl-bloom-container">
                    <Reveal>
                        <BookingForm design={design} />
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
