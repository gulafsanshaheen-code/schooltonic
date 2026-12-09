import { contact } from '../content/launch';
import { headerActions } from '../content/site';

/** Phones only: a fixed bar with Book A Demo and any contact channel that is set. */
export function StickyBar() {
  const whatsapp = contact.whatsapp ? `https://wa.me/${contact.whatsapp}` : '';
  const call = contact.phone ? `tel:${contact.phone.replace(/\s/g, '')}` : '';
  return (
    <div className="sticky-bar" role="region" aria-label="Quick actions">
      <a className="sticky-bar__primary" href={headerActions.demo.href}>
        {headerActions.demo.label}
      </a>
      {whatsapp && (
        <a className="sticky-bar__alt" href={whatsapp} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
      )}
      {call && (
        <a className="sticky-bar__alt" href={call}>
          Call
        </a>
      )}
    </div>
  );
}
