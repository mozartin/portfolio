import Reveal from '../components/Reveal';
import DarkroomImage from '../components/DarkroomImage';
import InquiryForm from '../components/InquiryForm';
import { content } from '../content';

export default function Inquiry() {
    const { inquiry } = content;

    return (
        <div className="tpl-lumen-page">
            <section className="tpl-lumen-page-hero">
                <div className="tpl-lumen-page-hero-copy">
                    <Reveal>
                        <p className="tpl-lumen-eyebrow">{inquiry.eyebrow}</p>
                        <h1>{inquiry.title}</h1>
                        <p className="tpl-lumen-lede">{inquiry.lede}</p>
                    </Reveal>
                </div>
                <div className="tpl-lumen-page-hero-media">
                    <DarkroomImage
                        src={inquiry.heroImage}
                        alt={inquiry.heroAlt}
                        width={1400}
                        height={933}
                        eager
                        tag="Inquiry"
                    />
                </div>
            </section>

            <section className="tpl-lumen-section">
                <div className="tpl-lumen-container">
                    <div className="tpl-lumen-form-layout">
                        <Reveal>
                            <InquiryForm />
                        </Reveal>
                        <Reveal delay={100}>
                            <aside className="tpl-lumen-aside-card">
                                <h3>{inquiry.aside.title}</h3>
                                <ol>
                                    {inquiry.aside.points.map((point) => (
                                        <li key={point}>{point}</li>
                                    ))}
                                </ol>
                                <p className="note">{inquiry.aside.note}</p>
                            </aside>
                        </Reveal>
                    </div>
                </div>
            </section>
        </div>
    );
}
