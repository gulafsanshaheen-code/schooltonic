import { useState, type FormEvent } from 'react';
import { contact } from '../content/launch';

/** Book a demo: a short form that opens an email to the team, plus a direct phone line. */
export function DemoForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [
      `School: ${data.get('school')}`,
      `City: ${data.get('city')}`,
      `Role: ${data.get('role')}`,
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone')}`,
      `Students (approx.): ${data.get('students')}`,
    ].join('\n');
    const subject = encodeURIComponent('Book a demo: School Tonic');
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section id="demo" className="demo" aria-labelledby="demo-title">
      <div className="wrap demo__wrap">
        <div className="demo__intro">
          <h2 id="demo-title" className="heading-lg">
            Book a demo
          </h2>
          <p>Tell us about your school. We will call you within one working day.</p>
          <p className="demo__phone">
            Or call us on{' '}
            <a href={`tel:${contact.phone}`}>{contact.phone}</a>
          </p>
        </div>

        {sent ? (
          <p className="demo__done" role="status">
            Your email app is opening with your details. We will call you within one working day.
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
              Your name
              <input name="name" required autoComplete="name" />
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
              Book A Demo
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
