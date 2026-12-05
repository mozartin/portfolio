export default function FloatingShapes({ variant = 'default' }) {
    return (
        <div className={`tpl-pix-float-layer tpl-pix-float-${variant}`} aria-hidden>
            <span className="tpl-pix-shape tpl-pix-shape-circle is-yellow tpl-pix-float-a" />
            <span className="tpl-pix-shape tpl-pix-shape-squircle is-sky tpl-pix-float-b" />
            <span className="tpl-pix-shape tpl-pix-shape-ring is-coral tpl-pix-float-c" />
            <span className="tpl-pix-shape tpl-pix-shape-pill is-mint tpl-pix-float-d" />
            <span className="tpl-pix-shape tpl-pix-shape-diamond is-navy tpl-pix-float-e" />
        </div>
    );
}
