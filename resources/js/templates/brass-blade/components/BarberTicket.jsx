import { content } from '../content';

export default function BarberTicket({ ticket, onReset }) {
    return (
        <div className="tpl-brass-ticket-wrap">
            <div className="tpl-brass-ticket" role="status" aria-live="polite">
                <div className="tpl-brass-ticket-stripe" aria-hidden />
                <p className="tpl-brass-ticket-brand">{content.mark}</p>
                <p className="tpl-brass-ticket-sub">Barber ticket · Redchurch Street</p>
                <p className="tpl-brass-ticket-number">№ {ticket.number}</p>
                <dl>
                    <div>
                        <dt>Guest</dt>
                        <dd>{ticket.name}</dd>
                    </div>
                    <div>
                        <dt>Service</dt>
                        <dd>
                            {ticket.service} · {ticket.price}
                        </dd>
                    </div>
                    <div>
                        <dt>Barber</dt>
                        <dd>{ticket.barber}</dd>
                    </div>
                    <div>
                        <dt>Time</dt>
                        <dd>{ticket.slot}</dd>
                    </div>
                </dl>
                <span className="tpl-brass-ticket-stamp">Confirmed</span>
            </div>
            <div style={{ marginTop: 48, textAlign: 'center', maxWidth: 420 }}>
                <h2 style={{ marginBottom: 12 }}>{content.book.success.title}</h2>
                <p className="tpl-brass-lede" style={{ marginInline: 'auto' }}>
                    {content.book.success.body}
                </p>
                <button
                    type="button"
                    className="tpl-brass-btn tpl-brass-btn-secondary"
                    style={{ marginTop: 24 }}
                    onClick={onReset}
                >
                    Book another chair
                </button>
            </div>
        </div>
    );
}
