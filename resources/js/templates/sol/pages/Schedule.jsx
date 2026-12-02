import Timetable from '../components/Timetable';
import { content } from '../content';

export default function Schedule({ onNavigate, presetClassId }) {
    const { schedule } = content;

    return (
        <div className="tpl-sol-page">
            <section className="tpl-sol-page-hero">
                <div className="tpl-sol-container tpl-sol-page-hero-grid">
                    <div>
                        <p className="tpl-sol-eyebrow">{schedule.eyebrow}</p>
                        <h1>{schedule.title}</h1>
                        <p className="tpl-sol-lede">{schedule.lede}</p>
                    </div>
                    <div className="tpl-sol-media tpl-sol-arch">
                        <img
                            src={schedule.heroImage}
                            alt={schedule.heroAlt}
                            width={1200}
                            height={960}
                            fetchpriority="high"
                        />
                    </div>
                </div>
            </section>

            <section className="tpl-sol-section" style={{ paddingTop: 0 }}>
                <div className="tpl-sol-container">
                    <Timetable
                        initialClassId={presetClassId}
                        onReserve={(cls) => {
                            onNavigate('/book', { classId: cls.id });
                        }}
                    />
                </div>
            </section>
        </div>
    );
}
