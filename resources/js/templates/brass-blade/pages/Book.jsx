import { useState } from 'react';
import Reveal from '../components/Reveal';
import BookingForm from '../components/BookingForm';
import StatusBadge from '../components/StatusBadge';
import { content } from '../content';

export default function Book({ initialService }) {
    const { book } = content;
    const [confirmed, setConfirmed] = useState(false);

    return (
        <div className="tpl-brass-page">
            {!confirmed ? (
                <section className="tpl-brass-page-hero">
                    <div className="tpl-brass-container tpl-brass-page-hero-grid">
                        <div>
                            <p className="tpl-brass-eyebrow">{book.eyebrow}</p>
                            <h1>{book.title}</h1>
                            <p className="tpl-brass-lede">{book.lede}</p>
                            <div className="tpl-brass-pill-row">
                                <StatusBadge />
                                <span className="tpl-brass-pill">
                                    <strong>{content.phone}</strong>
                                    questions welcome
                                </span>
                            </div>
                        </div>
                        <div className="tpl-brass-media tpl-brass-media-frame tpl-brass-media-wide">
                            <img src={book.heroImage} alt={book.heroAlt} width={1400} height={933} />
                        </div>
                    </div>
                </section>
            ) : null}

            <section className="tpl-brass-section" style={{ paddingTop: confirmed ? undefined : 0 }}>
                <div className="tpl-brass-container">
                    <Reveal>
                        <BookingForm
                            initialService={initialService}
                            onStatusChange={(status) => setConfirmed(status === 'success')}
                        />
                    </Reveal>
                </div>
            </section>

            <section className="tpl-brass-section" style={{ paddingTop: 0 }}>
                <div className="tpl-brass-container">
                    <Reveal>
                        <div className="tpl-brass-location">
                            <div>
                                <p className="tpl-brass-eyebrow">Find us</p>
                                <h2>{content.addressShort}</h2>
                                <p className="tpl-brass-lede">{content.contact.mapNote}</p>
                                <p className="tpl-brass-body" style={{ marginTop: 16 }}>
                                    {content.address}
                                    <br />
                                    {content.email}
                                    <br />
                                    {content.phone}
                                </p>
                            </div>
                            <div>
                                <p className="tpl-brass-eyebrow">Hours</p>
                                <ul className="tpl-brass-hours-list">
                                    <li>
                                        <strong>Mon–Sat</strong>
                                        <span>09:00 – 19:00</span>
                                    </li>
                                    <li>
                                        <strong>Sunday</strong>
                                        <span>Closed</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
