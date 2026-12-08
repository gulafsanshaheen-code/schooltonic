import { photos, type Photo } from './photos';

/**
 * Brand settings. The name is a placeholder: change it here and every
 * heading, link label, logo and footer line picks it up.
 */
export const brand = {
  name: 'School Tonic',
  company: 'School Tonic, Inc.',
  insightName: 'Reports',
  studentProduct: 'Student records',
};

export type Tone = 'green' | 'pink' | 'blue' | 'orange' | 'purple';

export type FeatureIconName = 'engagement' | 'attendance' | 'classroom' | 'alerts' | 'websites' | 'insight';

export type NavLink = { label: string; href: string; description?: string };

export type NavColumn =
  | { kind: 'links'; title: string; intro?: string; tone: Tone; links: NavLink[]; wide?: boolean; line?: boolean }
  | { kind: 'features'; title: string; items: { label: string; href: string; icon: FeatureIconName }[]; line?: boolean }
  | { kind: 'card'; title: string; photo: Photo; text: string; cta: NavLink; line?: boolean };

export type NavPanel = { id: string; label: string; columns: NavColumn[] };

/** `#` links: this is a front-end-only clone, so inner pages do not exist. */
const to = (slug: string) => `#${slug}`;

export const announcement = {
  text: 'New to School Tonic: start with the register and grow module by module.',
  shortText: 'Start with the school register.',
  cta: { label: 'Compare plans', href: to('plans') },
};

export const headerActions = {
  demo: { label: 'Book a pilot', href: to('demo') },
  signIn: { label: 'Sign in', href: to('sign-in') },
};

export const navPanels: NavPanel[] = [
  {
    id: 'platform',
    label: 'Platform',
    columns: [
      {
        kind: 'links',
        title: 'Explore',
        tone: 'green',
        line: true,
        links: [
          { label: 'Platform overview', href: to('platform'), description: 'See what one connected system does for your school' },
          { label: 'Compare plans', href: to('plans'), description: 'Free, Basic or Advanced: pick the plan that fits' },
          { label: 'Switch to ' + brand.name, href: to('switch'), description: 'Move off registers and spreadsheets, one module at a time' },
        ],
      },
      {
        kind: 'features',
        title: 'Core platform',
        line: true,
        items: [
          { label: 'Admissions', href: to('admissions'), icon: 'engagement' },
          { label: 'Attendance', href: to('attendance'), icon: 'attendance' },
          { label: 'Fees, Marks and Timetable', href: to('fees'), icon: 'classroom' },
          { label: 'Security and Access', href: to('security'), icon: 'alerts' },
          { label: 'Payroll, Accounts and Campus', href: to('payroll'), icon: 'websites' },
          { label: brand.insightName, href: to('insight'), icon: 'insight' },
        ],
      },
      {
        kind: 'links',
        title: 'Quick links',
        tone: 'blue',
        links: [
          { label: 'Document Generator', href: to('documents') },
          { label: 'Mobile SMS and App SMS', href: to('phone') },
          { label: brand.studentProduct, href: to('students') },
          { label: 'Fee Collection', href: to('fees') },
          { label: 'Campus Services', href: to('campus') },
        ],
      },
    ],
  },
  {
    id: 'solutions',
    label: 'Solutions',
    columns: [
      {
        kind: 'links',
        title: 'People',
        intro: 'Tools for every role in the school office and classroom',
        tone: 'green',
        line: true,
        links: [
          { label: 'Registrars', href: to('registrars') },
          { label: 'Teachers', href: to('teachers') },
          { label: 'Accounts Clerks', href: to('accounts') },
          { label: 'Principals', href: to('principals') },
          { label: 'Guardians', href: to('families') },
        ],
      },
      {
        kind: 'links',
        title: 'Schools',
        intro: 'Made for private unaided day schools across India',
        tone: 'pink',
        line: true,
        links: [
          { label: 'Free plan schools', href: to('small-districts') },
          { label: 'Basic plan schools', href: to('large-districts') },
          { label: 'Advanced campuses', href: to('private-charter') },
        ],
      },
      {
        kind: 'links',
        title: 'Use cases',
        intro: 'The daily problems a school office solves here',
        tone: 'blue',
        links: [
          { label: 'Attendance Register', href: to('absenteeism') },
          { label: 'Admit Once, Use Everywhere', href: to('reach') },
          { label: 'Certificates and Records', href: to('story') },
          { label: 'Fee Collection', href: to('community') },
          { label: 'Mark Sheets', href: to('savings') },
          { label: 'Promotion', href: to('enrollment') },
        ],
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources and Support',
    columns: [
      {
        kind: 'card',
        title: 'The latest',
        line: true,
        photo: photos.menuLatest,
        text: `Product notes, plan guides and practical ideas from the ${brand.name} team.`,
        cta: { label: 'Start reading', href: to('blog') },
      },
      {
        kind: 'links',
        title: 'Resources',
        intro: 'Research and plan guides for school leaders',
        tone: 'orange',
        line: true,
        links: [
          { label: 'Product Brief', href: to('webinars') },
          { label: 'Plans Issue', href: to('guides') },
          { label: 'Case Studies', href: to('case-studies') },
          { label: 'Blog', href: to('blog') },
          { label: 'Pilot Programme', href: to('events') },
        ],
      },
      {
        kind: 'links',
        title: 'Support',
        intro: 'Help for your office, from setup to the first pilot',
        tone: 'purple',
        links: [
          { label: 'Help Center', href: to('help') },
          { label: 'Product Updates', href: to('updates') },
          { label: 'Common Questions', href: to('faq') },
          { label: 'Partner Network', href: to('partners') },
        ],
      },
    ],
  },
  {
    id: 'company',
    label: 'Company',
    columns: [
      {
        kind: 'card',
        title: 'Our company',
        line: true,
        photo: photos.menuCompany,
        text: `Built for the school office. Meet the team behind ${brand.name}`,
        cta: { label: 'Meet the team', href: to('about') },
      },
      {
        kind: 'links',
        title: 'About us',
        tone: 'green',
        wide: true,
        links: [
          { label: 'Leadership', href: to('team') },
          { label: 'Careers', href: to('careers') },
          { label: 'Newsroom', href: to('press') },
        ],
      },
    ],
  },
];

export type FooterColumn = { title: string; links: NavLink[] };

export const footer = {
  columns: [
    {
      title: 'Platform',
      links: [
        { label: 'Platform Overview', href: to('platform') },
        { label: brand.insightName, href: to('insight') },
        { label: 'Consent and Privacy', href: to('ai') },
        { label: 'Security and Access', href: to('security') },
        { label: 'Compare Plans', href: to('plans') },
      ],
    },
    {
      title: 'Features',
      links: [
        { label: 'Admissions', href: to('admissions') },
        { label: 'Attendance', href: to('attendance') },
        { label: 'Fee Collection', href: to('fees') },
        { label: 'Marks and Mark Sheets', href: to('academics') },
        { label: 'Certificates and Documents', href: to('documents') },
        { label: brand.insightName, href: to('insight') },
        { label: 'Payroll and Accounts', href: to('payroll') },
        { label: 'Hostel, Library and Transport', href: to('campus') },
        { label: 'Mobile and App SMS', href: to('phone') },
      ],
    },
    {
      title: 'About',
      links: [
        { label: 'Company', href: to('about') },
        { label: 'Book a Pilot', href: to('sales') },
        { label: 'Case Studies', href: to('stories') },
        { label: 'Partners', href: to('partners') },
        { label: 'Pilot Schools', href: to('ambassadors') },
        { label: 'Newsletter', href: to('newsletter') },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'Help Center', href: to('help') },
        { label: 'Trust Center', href: to('trust') },
        { label: 'Service Status', href: to('status') },
      ],
    },
  ] satisfies FooterColumn[],
  address: 'India office address to be confirmed',
  email: 'hello@example.com',
  legal: [
    { label: 'AI Notice', href: to('ai-notice') },
    { label: 'Privacy', href: to('privacy') },
    { label: 'Terms', href: to('terms') },
    { label: 'Accessibility', href: to('accessibility') },
  ],
  disclaimer: 'Front-end UI study with placeholder brand and content. Not affiliated with ParentSquare, Inc.',
};
