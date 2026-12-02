import { Phone } from 'lucide-react';
import { content } from '../content';

export default function EmergencyBar() {
    const { emergencyBar } = content;
    const tel = emergencyBar.phone.replace(/\s/g, '');

    return (
        <aside className="tpl-clara-emergency" aria-label="Emergency contact">
            <div className="tpl-clara-emergency-inner">
                <span className="tpl-clara-emergency-icon" aria-hidden>
                    <Phone size={16} strokeWidth={2} />
                </span>
                <p>
                    <strong>{emergencyBar.label}</strong>
                    <span>{emergencyBar.detail}</span>
                </p>
                <a className="tpl-clara-emergency-link" href={`tel:${tel}`}>
                    {emergencyBar.phone}
                </a>
            </div>
        </aside>
    );
}
