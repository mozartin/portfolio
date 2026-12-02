import Reveal from '../components/Reveal';
import BookingForm from '../components/BookingForm';
import { content } from '../content';

export default function Book({ presetClassId }) {
    const { book } = content;

    return (
        <div className="tpl-sol-page">
            <section className="tpl-sol-page-hero">
                <div className="tpl-sol-container tpl-sol-page-hero-grid">
                    <div>
                        <p className="tpl-sol-eyebrow">{book.eyebrow}</p>
                        <h1>{book.title}</h1>
                        <p className="tpl-sol-lede">{book.lede}</p>
                    </div>
                    <div className="tpl-sol-media tpl-sol-arch">
                        <img
                            src={book.heroImage}
                            alt={book.heroAlt}
                            width={1200}
                            height={960}
                            fetchpriority="high"
                        />
                    </div>
                </div>
            </section>

            <section className="tpl-sol-section" style={{ paddingTop: 0 }}>
                <div className="tpl-sol-container">
                    <div className="tpl-sol-grid-2" style={{ alignItems: 'start' }}>
                        <Reveal>
                            <BookingForm presetClassId={presetClassId} />
                        </Reveal>
                        <Reveal delay={80}>
                            <div className="tpl-sol-contact-card">
                                <p className="tpl-sol-eyebrow">Studio desk</p>
                                <h2 style={{ fontSize: 'var(--text-2xl)' }}>{book.contactTitle}</h2>
                                <p className="tpl-sol-body">{book.contactBody}</p>
                                <p>
                                    <a href={`tel:${content.phone.replace(/\s/g, '')}`}>
                                        {content.phone}
                                    </a>
                                </p>
                                <p>
                                    <a href={`mailto:${content.email}`}>{content.email}</a>
                                </p>
                                <p className="tpl-sol-body">
                                    {content.address}
                                    <br />
                                    {content.hours}
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>
        </div>
    );
}
