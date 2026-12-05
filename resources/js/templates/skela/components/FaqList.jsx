export default function FaqList({ items }) {
    if (!items?.length) return null;
    return (
        <div className="tpl-skela-faq">
            {items.map((item) => (
                <details key={item.q}>
                    <summary>
                        {item.q}
                        <span aria-hidden>+</span>
                    </summary>
                    <p>{item.a}</p>
                </details>
            ))}
        </div>
    );
}
