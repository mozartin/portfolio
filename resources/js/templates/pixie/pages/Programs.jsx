import Reveal from '../components/Reveal';
import FloatingShapes from '../components/FloatingShapes';
import ProgramBlobCard from '../components/ProgramBlobCard';
import { content } from '../content';

export default function Programs({ onNavigate }) {
    const page = content.programsPage;

    return (
        <div className="tpl-pix-page">
            <section className="tpl-pix-page-hero">
                <FloatingShapes variant="page" />
                <div className="tpl-pix-container tpl-pix-page-hero-grid">
                    <div>
                        <p className="tpl-pix-eyebrow">{page.eyebrow}</p>
                        <h1>{page.title}</h1>
                        <p className="tpl-pix-lede">{page.lede}</p>
                        <div className="tpl-pix-actions">
                            <a
                                href="#/book"
                                className="tpl-pix-btn tpl-pix-btn-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/book');
                                }}
                            >
                                Book a free trial
                            </a>
                            <a
                                href="#/ages"
                                className="tpl-pix-btn tpl-pix-btn-secondary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    onNavigate('/ages');
                                }}
                            >
                                Browse by age
                            </a>
                        </div>
                    </div>
                    <div className="tpl-pix-media tpl-pix-media-arch">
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
                <div className="tpl-pix-container">
                    <Reveal>
                        <div className="tpl-pix-section-head">
                            <div>
                                <p className="tpl-pix-eyebrow">All rooms</p>
                                <h2>Programs with clear prices.</h2>
                            </div>
                        </div>
                    </Reveal>
                    <div className="tpl-pix-program-grid">
                        {content.programs.map((program, index) => (
                            <Reveal key={program.id} delay={index * 60}>
                                <ProgramBlobCard
                                    program={program}
                                    index={index}
                                    onSelect={() => onNavigate('/book', { program: program.id })}
                                />
                            </Reveal>
                        ))}
                    </div>
                    <p className="tpl-pix-note">{page.includeNote}</p>
                </div>
            </section>

            <section className="tpl-pix-section tpl-pix-section-tint">
                <div className="tpl-pix-container">
                    <Reveal>
                        <p className="tpl-pix-eyebrow">{page.packsEyebrow}</p>
                        <h2>{page.packsTitle}</h2>
                    </Reveal>
                    <div className="tpl-pix-pack-grid">
                        {page.packs.map((pack, index) => (
                            <Reveal key={pack.id} delay={index * 70}>
                                <article className={`tpl-pix-pack${pack.featured ? ' is-featured' : ''}`}>
                                    {pack.featured ? <span className="tpl-pix-sticker">Most loved</span> : null}
                                    <h3>{pack.name}</h3>
                                    <p className="tpl-pix-pack-price">
                                        {pack.price}
                                        <small>{pack.unit}</small>
                                    </p>
                                    <p className="tpl-pix-body">{pack.blurb}</p>
                                    <ul>
                                        {pack.features.map((feature) => (
                                            <li key={feature}>{feature}</li>
                                        ))}
                                    </ul>
                                    <button
                                        type="button"
                                        className="tpl-pix-btn tpl-pix-btn-secondary"
                                        onClick={() => onNavigate('/book')}
                                    >
                                        Start with a trial
                                    </button>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="tpl-pix-section">
                <div className="tpl-pix-container">
                    <Reveal>
                        <p className="tpl-pix-eyebrow">Weekly timetable</p>
                        <h2>A glance at the week.</h2>
                        <p className="tpl-pix-lede">
                            Exact groups shift with enrolment — your welcome email locks the seat and room.
                        </p>
                    </Reveal>
                    <div className="tpl-pix-table-wrap">
                        <table className="tpl-pix-table">
                            <thead>
                                <tr>
                                    <th scope="col">Time</th>
                                    {content.timetable.days.map((day) => (
                                        <th key={day} scope="col">
                                            {day}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {content.timetable.rows.map((row) => (
                                    <tr key={row.time}>
                                        <th scope="row">{row.time}</th>
                                        <td>{row.mon}</td>
                                        <td>{row.tue}</td>
                                        <td>{row.wed}</td>
                                        <td>{row.thu}</td>
                                        <td>{row.fri}</td>
                                        <td>{row.sat}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        </div>
    );
}
