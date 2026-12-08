import { photos, type Photo } from './photos';

/**
 * Brand settings. The name is a placeholder: change it here and every
 * heading, link label, logo and footer line picks it up.
 */
export const brand = {
  name: 'School Tonic',
  company: 'School Tonic, Inc.',
  insightName: 'School Tonic Insight',
  studentProduct: 'School Tonic Students',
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
  text: 'Fresh survey: what 1,200 families expect from school updates.',
  shortText: 'Fresh family survey results.',
  cta: { label: 'Read the findings', href: to('family-survey') },
};

export const headerActions = {
  demo: { label: 'Book a demo', href: to('demo') },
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
          { label: 'Platform overview', href: to('platform'), description: 'See what one system can do for your district' },
          { label: 'Compare plans', href: to('plans'), description: 'Pick the package that suits your schools' },
          { label: 'Switch to ' + brand.name, href: to('switch'), description: 'Find out how simple moving over can be' },
        ],
      },
      {
        kind: 'features',
        title: 'Core platform',
        line: true,
        items: [
          { label: 'Family and Community Engagement', href: to('engagement'), icon: 'engagement' },
          { label: 'Attendance Improvement', href: to('attendance'), icon: 'attendance' },
          { label: 'Classroom Messaging', href: to('classroom'), icon: 'classroom' },
          { label: 'Emergency Alerts and Notifications', href: to('alerts'), icon: 'alerts' },
          { label: 'School Websites', href: to('websites'), icon: 'websites' },
          { label: brand.insightName, href: to('insight'), icon: 'insight' },
        ],
      },
      {
        kind: 'links',
        title: 'Quick links',
        tone: 'blue',
        links: [
          { label: 'Secure Document Delivery', href: to('documents') },
          { label: 'Virtual Phone Lines', href: to('phone') },
          { label: brand.studentProduct, href: to('students') },
          { label: 'School Payments', href: to('payments') },
          { label: 'Community Groups', href: to('groups') },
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
        intro: 'Tools for every role across your school community',
        tone: 'green',
        line: true,
        links: [
          { label: 'Superintendents', href: to('superintendents') },
          { label: 'Communications Teams', href: to('communications-teams') },
          { label: 'Technology Teams', href: to('technology-teams') },
          { label: 'Teachers and Staff', href: to('teachers') },
          { label: 'Families and Students', href: to('families') },
        ],
      },
      {
        kind: 'links',
        title: 'Schools',
        intro: 'Made for schools and districts of every size',
        tone: 'pink',
        line: true,
        links: [
          { label: 'Small and Mid-Size Districts', href: to('small-districts') },
          { label: 'Large Districts', href: to('large-districts') },
          { label: 'Private and Charter Schools', href: to('private-charter') },
        ],
      },
      {
        kind: 'links',
        title: 'Use cases',
        intro: 'Real challenges schools face, and how we help',
        tone: 'blue',
        links: [
          { label: 'Chronic Absenteeism', href: to('absenteeism') },
          { label: 'Reaching Every Family', href: to('reach') },
          { label: 'Owning Your Story', href: to('story') },
          { label: 'Community Engagement', href: to('community') },
          { label: 'Saving Time and Money', href: to('savings') },
          { label: 'Enrollment and Retention', href: to('enrollment') },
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
        text: `News, product updates and practical ideas from the ${brand.name} blog.`,
        cta: { label: 'Start reading', href: to('blog') },
      },
      {
        kind: 'links',
        title: 'Resources',
        intro: 'Research and ideas that help districts move forward',
        tone: 'orange',
        line: true,
        links: [
          { label: 'Webinars', href: to('webinars') },
          { label: 'Guides and Whitepapers', href: to('guides') },
          { label: 'Case Studies', href: to('case-studies') },
          { label: 'Blog', href: to('blog') },
          { label: 'Events', href: to('events') },
        ],
      },
      {
        kind: 'links',
        title: 'Support',
        intro: 'One place for expert help and quick answers',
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
        text: `Meet the people behind ${brand.name} and the reasons we do this work`,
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
        { label: 'Responsible AI', href: to('ai') },
        { label: 'Security and Privacy', href: to('security') },
        { label: 'Compare Plans', href: to('plans') },
      ],
    },
    {
      title: 'Features',
      links: [
        { label: 'Attendance Tools', href: to('attendance') },
        { label: 'Family and Community Engagement', href: to('engagement') },
        { label: 'Classroom Messaging', href: to('classroom') },
        { label: 'Emergency Notifications', href: to('alerts') },
        { label: 'School Websites', href: to('websites') },
        { label: brand.insightName, href: to('insight') },
        { label: 'School Payments', href: to('payments') },
        { label: 'Online Forms', href: to('forms') },
        { label: 'Virtual Phone Lines', href: to('phone') },
      ],
    },
    {
      title: 'About',
      links: [
        { label: 'Company', href: to('about') },
        { label: 'Talk to Sales', href: to('sales') },
        { label: 'Customer Stories', href: to('stories') },
        { label: 'Partners', href: to('partners') },
        { label: 'Ambassador Program', href: to('ambassadors') },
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
  address: '100 Example Avenue, Suite 200, Anytown, CA 90000',
  email: 'hello@example.com',
  legal: [
    { label: 'AI Notice', href: to('ai-notice') },
    { label: 'Privacy', href: to('privacy') },
    { label: 'Terms', href: to('terms') },
    { label: 'Accessibility', href: to('accessibility') },
  ],
  disclaimer: 'Front-end UI study with placeholder brand and content. Not affiliated with ParentSquare, Inc.',
};
