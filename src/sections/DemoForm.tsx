import { useState, type FormEvent } from 'react';
import { contact } from '../content/launch';

/** Book a demo form for schools. Submitting opens an email to the team with the details filled in. */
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
    <div className="demo-form">
      <h2 id="demo-title" className="heading-md">
        Book a demo
      </h2>
      <p>School Tonic is sold to schools only. Tell us about your school and we will call you within one working day.</p>
      <p className="demo__phone">
        Or call us on <a href={`tel:${contact.phone}`}>{contact.phone}</a>
      </p>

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
            Your role at the school
            <select name="role" required defaultValue="">
              <option value="" disabled>
                Choose one
              </option>
              <option>Principal or owner</option>
              <option>Registrar or office</option>
              <option>Accounts</option>
              <option>Teacher</option>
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
  );
}
