import Reveal from '../components/Reveal';
import FloatingShapes from '../components/FloatingShapes';
import BookingForm from '../components/BookingForm';
import { content } from '../content';

export default function Book({ initialCoupon, initialProgram }) {
    const page = content.book;

    return (
        <div className="tpl-pix-page">
            <section className="tpl-pix-page-hero">
                <FloatingShapes variant="page" />
                <div className="tpl-pix-container tpl-pix-page-hero-grid">
                    <div>
                        <p className="tpl-pix-eyebrow">{page.eyebrow}</p>
                        <h1>{page.title}</h1>
                        <p className="tpl-pix-lede">{page.lede}</p>
                    </div>
                    <div className="tpl-pix-media tpl-pix-media-round">
                        <img
                            src={page.heroImage}
                            alt={page.heroAlt}
                            width={1400}
                            height={1000}
                            fetchpriority="high"
                        />
                    </div>
                </div>
            </section>

            <section className="tpl-pix-section">
                <div className="tpl-pix-container tpl-pix-book-layout">
                    <Reveal>
                        <BookingForm presetCoupon={initialCoupon} presetProgram={initialProgram} />
                    </Reveal>
                    <Reveal delay={80}>
                        <aside className="tpl-pix-book-aside">
                            <h2>{page.aside.title}</h2>
                            <ul className="tpl-pix-point-list">
                                {page.aside.items.map((item) => (
                                    <li key={item}>
                                        <strong>{item}</strong>
                                    </li>
                                ))}
                            </ul>
                            <div className="tpl-pix-aside-card">
                                <p className="tpl-pix-eyebrow">Visit</p>
                                <p>{content.address}</p>
                                <p>{content.hours}</p>
                                <a href={`tel:${content.phone.replace(/\s/g, '')}`}>{content.phone}</a>
                                <a href={`mailto:${content.email}`}>{content.email}</a>
                            </div>
                        </aside>
                    </Reveal>
                </div>
            </section>
        </div>
    );
}
