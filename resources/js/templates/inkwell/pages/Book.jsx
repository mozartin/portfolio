import BookingForm from '../components/BookingForm';
import Reveal from '../components/Reveal';
import { content } from '../content';

export default function Book({ initialService, initialFlash, initialArtist, initialPlacement }) {
    const { book } = content;

    return (
        <div className="tpl-ink-page">
            <section className="tpl-ink-page-hero">
                <div className="tpl-ink-page-hero-media">
                    <img
                        src={book.heroImage}
                        alt={book.heroAlt}
                        width={1600}
                        height={900}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-ink-container">
                    <Reveal>
                        <p className="tpl-ink-eyebrow">{book.eyebrow}</p>
                        <h1>{book.title}</h1>
                        <p className="tpl-ink-lede">{book.lede}</p>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-ink-section">
                <div className="tpl-ink-container">
                    <Reveal>
                        <BookingForm
                            initialService={initialService}
                            initialFlash={initialFlash}
                            initialArtist={initialArtist}
                            initialPlacement={initialPlacement}
                        />
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
