import Reveal from './Reveal';

export default function BuildFrame({
    src,
    alt,
    width = 1200,
    height = 900,
    delay = 0,
    className = '',
    reveal = true,
}) {
    const classes = `tpl-skela-build-frame${className ? ` ${className}` : ''}`;
    const body = (
        <>
            <div className="tpl-skela-build-frame-plate" aria-hidden />
            <figure className="tpl-skela-build-frame-media">
                <img src={src} alt={alt || ''} width={width} height={height} loading="lazy" />
            </figure>
        </>
    );

    if (!reveal) {
        return <div className={classes}>{body}</div>;
    }

    return (
        <Reveal className={classes} delay={delay}>
            {body}
        </Reveal>
    );
}
