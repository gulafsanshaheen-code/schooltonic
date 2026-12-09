import { useState, type FormEvent } from 'react';
import { contact } from '../content/launch';
import { cta } from '../content/home';

const hasEmail = contact.email.length > 0;
const whatsappLink = contact.whatsapp ? `https://wa.me/${contact.whatsapp}` : '';
const phoneLink = contact.phone ? `tel:${contact.phone.replace(/\s/g, '')}` : '';

/** Book A Demo: a short form that opens an email to the team, plus direct contact channels. */
export function DemoContact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [
      `School: ${data.get('school')}`,
      `City: ${data.get('city')}`,
      `Role: ${data.get('role')}`,
      `Phone: ${data.get('phone')}`,
      `Students (approx.): ${data.get('students')}`,
    ].join('\n');
    const subject = encodeURIComponent('Book A Demo: School Tonic');
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section id="demo" className="demo" aria-labelledby="demo-title">
      <div className="wrap demo__wrap">
        <div className="demo__intro">
          <h2 id="demo-title" className="heading-lg">
            {cta.title}
          </h2>
          <p>{cta.text}</p>
          <ul className="demo__channels">
            {whatsappLink && (
              <li>
                <a className="btn btn-outline" href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  WhatsApp us
                </a>
              </li>
            )}
            {phoneLink && (
              <li>
                <a className="btn btn-outline" href={phoneLink}>
                  Call {contact.phone}
                </a>
              </li>
            )}
          </ul>
        </div>

        {hasEmail ? (
          sent ? (
            <p className="demo__done" role="status">
              Your email app is opening with your details. We will call within one working day.
            </p>
          ) : (
            <form className="demo__form" onSubmit={onSubmit}>
              <label>
                School name
                <input name="school" required autoComplete="organization" />
              </label>
              <label>
                City
                <input name="city" required autoComplete="address-level2" />
              </label>
              <label>
                Your role
                <select name="role" required defaultValue="">
                  <option value="" disabled>
                    Choose one
                  </option>
                  <option>Principal</option>
                  <option>Registrar</option>
                  <option>Accounts</option>
                  <option>Other</option>
                </select>
              </label>
              <label>
                Phone
                <input name="phone" type="tel" required autoComplete="tel" />
              </label>
              <label>
                Approximate number of students
                <input name="students" inputMode="numeric" />
              </label>
              <button type="submit" className="btn btn-arrow">
                {cta.button.label}
              </button>
            </form>
          )
        ) : null}
      </div>
    </section>
  );
}
