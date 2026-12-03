import Link from 'next/link';
import Icon from '@/components/ui/Icon';
import { SITE } from '@/lib/data';

interface AppointmentNoticeProps {
  /** Show the "Termin anfragen" link (hide it on the contact page itself) */
  showCta?: boolean;
}

/** Prominent hint box: appointments only, no unannounced visits. */
export default function AppointmentNotice({ showCta = true }: AppointmentNoticeProps) {
  return (
    <div className="appointment-notice" role="note">
      <div className="appointment-notice__icon">
        <Icon name="calendar_today" />
      </div>
      <div>
        <p className="appointment-notice__title">{SITE.appointment.short}</p>
        <p className="appointment-notice__text">{SITE.appointment.walkIn}</p>
        {showCta && (
          <Link href="/kontakt" className="appointment-notice__cta">Termin anfragen →</Link>
        )}
      </div>
    </div>
  );
}
