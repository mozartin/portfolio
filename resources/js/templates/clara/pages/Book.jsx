import BookingForm from '../components/BookingForm';
import Reveal from '../components/Reveal';
import { content } from '../content';

export default function Book({ initialService }) {
    const { book } = content;

    return (
        <div className="tpl-clara-page">
            <section className="tpl-clara-page-hero">
                <div className="tpl-clara-page-hero-media">
                    <img
                        src={book.heroImage}
                        alt={book.heroAlt}
                        width={1800}
                        height={1800}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-clara-container">
                    <Reveal>
                        <p className="tpl-clara-eyebrow">{book.eyebrow}</p>
                        <h1>{book.title}</h1>
                        <p className="tpl-clara-lede">{book.lede}</p>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-clara-section">
                <div className="tpl-clara-container">
                    <Reveal>
                        <BookingForm initialService={initialService} />
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
