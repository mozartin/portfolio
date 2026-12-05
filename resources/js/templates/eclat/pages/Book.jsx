import BookingForm from '../components/BookingForm';
import Reveal from '../components/Reveal';
import { content } from '../content';

export default function Book({ initialService }) {
    const { book } = content;

    return (
        <div className="tpl-eclat-page">
            <section className="tpl-eclat-page-hero">
                <div className="tpl-eclat-page-hero-media">
                    <img
                        src={book.heroImage}
                        alt={book.heroAlt}
                        width={1800}
                        height={1200}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-eclat-container">
                    <Reveal>
                        <p className="tpl-eclat-eyebrow">{book.eyebrow}</p>
                        <h1>{book.title}</h1>
                        <p className="tpl-eclat-lede">{book.lede}</p>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-eclat-section">
                <div className="tpl-eclat-container">
                    <Reveal>
                        <BookingForm initialService={initialService} />
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
