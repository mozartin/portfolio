import { useMemo, useState } from 'react';
import Reveal from '../components/Reveal';
import InkWipe from '../components/InkWipe';
import FlashSheet from '../components/FlashSheet';
import { content } from '../content';

export default function Artists({ onNavigate }) {
    const { artistsPage, artists, styles } = content;
    const [style, setStyle] = useState('all');
    const [artistFilter, setArtistFilter] = useState('all');

    const filteredArtists = useMemo(() => {
        return artists.filter((artist) => {
            if (artistFilter !== 'all' && artist.id !== artistFilter) return false;
            if (style === 'all') return true;
            return artist.styles.includes(style);
        });
    }, [style, artistFilter]);

    const portfolio = useMemo(() => {
        const items = [];
        filteredArtists.forEach((artist) => {
            artist.portfolio.forEach((piece) => {
                if (style === 'all' || piece.style === style) {
                    items.push({ ...piece, artist: artist.name });
                }
            });
        });
        return items;
    }, [filteredArtists, style]);

    return (
        <div className="tpl-ink-page">
            <section className="tpl-ink-page-hero">
                <div className="tpl-ink-page-hero-media">
                    <img
                        src={artistsPage.heroImage}
                        alt={artistsPage.heroAlt}
                        width={1600}
                        height={900}
                        fetchpriority="high"
                    />
                </div>
                <div className="tpl-ink-container">
                    <Reveal>
                        <p className="tpl-ink-eyebrow">{artistsPage.eyebrow}</p>
                        <h1>{artistsPage.title}</h1>
                        <p className="tpl-ink-lede">{artistsPage.lede}</p>
                    </Reveal>
                </div>
            </section>

            <section className="tpl-ink-section">
                <div className="tpl-ink-container">
                    <Reveal>
                        <p className="tpl-ink-eyebrow">Flash sheet</p>
                        <h2>Ready designs. Sticker energy.</h2>
                        <p className="tpl-ink-lede">
                            Drag them around the board. Hover (or tap) to flip for size, price, and artist — then add
                            straight into booking.
                        </p>
                    </Reveal>

                    <div className="tpl-ink-filter-row" role="toolbar" aria-label="Flash style filter">
                        {styles.map((s) => (
                            <button
                                key={s.id}
                                type="button"
                                className={`tpl-ink-chip${style === s.id ? ' is-active' : ''}`}
                                onClick={() => setStyle(s.id)}
                                aria-pressed={style === s.id}
                            >
                                {s.label}
                            </button>
                        ))}
                    </div>

                    <Reveal delay={80}>
                        <FlashSheet
                            styleFilter={style}
                            onAdd={(item) =>
                                onNavigate('/book', {
                                    service: 'flash',
                                    flash: item.id,
                                    artist: item.artistId,
                                })
                            }
                        />
                    </Reveal>
                </div>
            </section>

            <section className="tpl-ink-section" style={{ paddingTop: 0 }}>
                <div className="tpl-ink-container">
                    <Reveal>
                        <p className="tpl-ink-eyebrow">Portfolios</p>
                        <h2>Filter by style.</h2>
                        <p className="tpl-ink-lede">
                            Blackwork, fine line, realism, traditional — pick a lane or browse everyone.
                        </p>
                    </Reveal>

                    <div className="tpl-ink-filter-row" role="toolbar" aria-label="Artist filter">
                        <button
                            type="button"
                            className={`tpl-ink-chip${artistFilter === 'all' ? ' is-active' : ''}`}
                            onClick={() => setArtistFilter('all')}
                            aria-pressed={artistFilter === 'all'}
                        >
                            All artists
                        </button>
                        {artists.map((artist) => (
                            <button
                                key={artist.id}
                                type="button"
                                className={`tpl-ink-chip${artistFilter === artist.id ? ' is-active' : ''}`}
                                onClick={() => setArtistFilter(artist.id)}
                                aria-pressed={artistFilter === artist.id}
                            >
                                {artist.name.split(' ')[0]}
                            </button>
                        ))}
                    </div>

                    <div className="tpl-ink-grid-2" style={{ marginBottom: 48, alignItems: 'start' }}>
                        {filteredArtists.map((artist, i) => (
                            <Reveal key={artist.id} delay={i * 60}>
                                <article
                                    style={{
                                        display: 'grid',
                                        gridTemplateColumns: '120px 1fr',
                                        gap: 24,
                                        alignItems: 'start',
                                    }}
                                >
                                    <img
                                        src={artist.image}
                                        alt={artist.alt}
                                        width={240}
                                        height={300}
                                        loading="lazy"
                                        style={{
                                            width: '100%',
                                            aspectRatio: '4/5',
                                            objectFit: 'cover',
                                            borderRadius: 2,
                                            border: '1px solid var(--line)',
                                        }}
                                    />
                                    <div>
                                        <p className="tpl-ink-mono" style={{ color: 'var(--blood)' }}>
                                            {artist.role}
                                        </p>
                                        <h3 style={{ marginTop: 8 }}>{artist.name}</h3>
                                        <p className="tpl-ink-body" style={{ marginTop: 12 }}>
                                            {artist.bio}
                                        </p>
                                        <button
                                            type="button"
                                            className="tpl-ink-btn tpl-ink-btn-ghost"
                                            style={{ marginTop: 12, justify: 'inline-flex' }}
                                            onClick={() =>
                                                onNavigate('/book', { artist: artist.id, service: 'consult' })
                                            }
                                        >
                                            Book {artist.name.split(' ')[0]} →
                                        </button>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>

                    {portfolio.length ? (
                        <div className="tpl-ink-portfolio-grid">
                            {portfolio.map((piece, i) => (
                                <InkWipe
                                    key={`${piece.image}-${i}`}
                                    src={piece.image}
                                    alt={piece.alt}
                                    caption={piece.artist}
                                    delay={(i % 4) * 80}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="tpl-ink-empty">No portfolio pieces match this filter.</div>
                    )}
                </div>
            </section>
        </div>
    );
}
