import Reveal from '../components/Reveal';
import BookingWidget from '../components/BookingWidget';
import { content } from '../content';

export default function Book() {
    const { book } = content;

    return (
        <div className="tpl-stille-page">
            <section className="tpl-stille-page-hero">
                <div className="tpl-stille-container tpl-stille-page-hero-grid">
                    <div>
                        <p className="tpl-stille-eyebrow">{book.eyebrow}</p>
                        <h1>{book.title}</h1>
                        <p className="tpl-stille-lede">{book.lede}</p>
                    </div>
                    <div className="tpl-stille-media tpl-stille-media-wide">
                        <img
                            src={book.heroImage}
                            alt={book.heroAlt}
                            width={1400}
                            height={933}
                        />
                    </div>
                </div>
            </section>

            <section className="tpl-stille-section" style={{ paddingTop: 0 }}>
                <div className="tpl-stille-container">
                    <Reveal>
                        <BookingWidget />
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
