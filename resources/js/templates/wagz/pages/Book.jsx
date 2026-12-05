import BookingForm from '../components/BookingForm';
import Reveal from '../components/Reveal';
import { content } from '../content';

export default function Book({ onNavigate, initialBooking }) {
    const { book } = content;

    return (
        <div className="tpl-wagz-page">
            <section className="tpl-wagz-hero tpl-wagz-hero-page is-short">
                <div className="tpl-wagz-hero-media">
                    <img
                        src={book.heroImage}
                        alt={book.heroAlt}
                        width={1800}
                        height={1100}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-wagz-hero-shade" aria-hidden />
                <div className="tpl-wagz-container tpl-wagz-hero-copy">
                    <p className="tpl-wagz-eyebrow is-on-dark">{book.eyebrow}</p>
                    <h1>{book.title}</h1>
                    <p className="tpl-wagz-lede is-on-dark">{book.lede}</p>
                </div>
            </section>

            <section className="tpl-wagz-section">
                <div className="tpl-wagz-container tpl-wagz-book-layout">
                    <Reveal>
                        <BookingForm initial={initialBooking || {}} />
                    </Reveal>
                    <Reveal delay={80}>
                        <aside className="tpl-wagz-book-aside">
                            <p className="tpl-wagz-eyebrow">Salon details</p>
                            <h2>Come say hi on Twijnstraat</h2>
                            <p>{content.address}</p>
                            <p>{content.hoursLabel}</p>
                            <a href={`tel:${content.phone.replace(/\s/g, '')}`}>{content.phone}</a>
                            <a href={`mailto:${content.email}`}>{content.email}</a>
                            <button
                                type="button"
                                className="tpl-wagz-text-link"
                                onClick={() => onNavigate('/packages')}
                            >
                                Prefer to price first? Open the calculator →
                            </button>
                        </aside>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
