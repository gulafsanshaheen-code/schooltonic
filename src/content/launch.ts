/*
 * Launch content. Copy comes only from the School Tonic product brief and the
 * plans magazine. Fill in `contact` before going live: a channel with an empty
 * value is hidden on the page.
 */

export const launchNav = [
  { label: 'Modules', href: '#modules' },
  { label: 'Plans', href: '#plans' },
  { label: 'Contact', href: '#contact' },
];

export const contact = {
  /** Where demo requests are sent, e.g. 'hello@yourdomain.in'. */
  email: 'contact@schooltonic.com',
  /** Phone number as shown, e.g. '+91 98xxx xxxxx'. */
  phone: '8585896955',
  /** WhatsApp number with country code and no spaces, e.g. '919800000000'. */
  whatsapp: '',
};

export const beforeAfter = {
  title: 'Today’s school office, in three scenes',
  items: [
    {
      before: 'Attendance taken on paper, then counted again',
      after: 'Everyone is marked present by default. Mark only the absentees.',
    },
    {
      before: 'A fee counter two hours behind',
      after: 'Every confirmed payment posted to one receipt',
    },
    {
      before: 'A last-minute rush for the mark sheets',
      after: 'Mark sheets in three formats, ready to publish',
    },
  ],
};

export const pilot = {
  title: 'Start with the school register',
  text: 'We begin with session setup, admissions, guardian links, attendance and certificates, then add fees and results once your office and teachers agree.',
  steps: [
    { title: 'Session setup and admissions', text: 'One student number follows each child through school.' },
    { title: 'Guardian links, attendance and certificates', text: 'Parents see only their own children.' },
    { title: 'Fees and results', text: 'Added once your office and teachers agree.' },
  ],
};

export const faq = {
  title: 'Quick questions',
  items: [
    {
      q: 'Can we start Free and move up later?',
      a: 'Yes. Each plan includes the previous one, so you only add.',
    },
    { q: 'Which plan has fees and exams?', a: 'Basic and Advanced.' },
    { q: 'Which plan has payroll and accounting?', a: 'Advanced only.' },
    { q: 'Is security part of Free?', a: 'No. Role, Permission and User Master start in Basic.' },
  ],
};
