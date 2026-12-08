import { type FeatureIconName, type Tone } from './site';
import { photos, type Photo } from './photos';

/**
 * Homepage copy. Written from the School Tonic product brief and plan
 * magazine. Figures are the ones those documents state.
 */
const to = (slug: string) => `#${slug}`;

export const hero = {
  title: 'One record. Less paperwork.',
  text: 'Admit a student once, mark a full class in one routine, and show every parent how their child is doing. Made for India’s private schools.',
  primary: { label: 'Book A Demo', href: to('demo') },
  secondary: { label: 'Compare plans', href: to('plans') },
  media: photos.hero,
  /** Optional muted loop for the hero. Leave empty to use the photo. */
  videoSrc: '',
  floatingTags: [
    { label: 'Admissions', tone: 'purple' },
    { label: 'Attendance', tone: 'blue' },
    { label: 'Fee collection', tone: 'green' },
    { label: 'Mark sheets', tone: 'green' },
    { label: 'Certificates', tone: 'pink' },
    { label: 'Security', tone: 'orange' },
  ] satisfies { label: string; tone: Tone }[],
  outcomeTitle: 'Run the school. Not the paperwork.',
  /** The sixth tag is where the hero photo lands at the end of the scroll animation. */
  outcomes: [
    { label: 'Admit a student once and every module knows them', tone: 'blue', photo: photos.hallway },
    { label: 'Mark a full class in one routine and submit one register', tone: 'green', photo: photos.colleagues },
    { label: 'Post every confirmed fee payment to one receipt', tone: 'pink', photo: photos.laptopWork },
    { label: 'Publish mark sheets in three formats, ready to share', tone: 'orange', photo: photos.homeTablet },
    { label: 'Issue certificates in one click, with a full log', tone: 'purple', photo: photos.homework },
    { label: 'Start on Free, then add Basic or Advanced as you grow', tone: 'orange', photo: photos.hero },
    { label: 'Keep a full history for every student, admission to result', tone: 'green', photo: photos.crossing },
  ] satisfies { label: string; tone: Tone; photo: Photo }[],
  stats: [
    { value: '3.39 lakh', label: 'recognised private unaided schools in India' },
    { value: '9.59 crore', label: 'pupils in those schools' },
    { value: '67.4%', label: 'of Indian schools with an internet facility' },
    { value: '84', label: 'menus across 17 modules' },
  ],
};

export const reach = {
  eyebrow: 'Admissions',
  title: 'One child, one record.',
  paragraphs: [
    'One student number follows a child through school. Each enrolment locks the session, class and dates, so every fee, mark and attendance entry lands right.',
    'Promotion opens a new enrolment and keeps the old one. The earlier session can be retrieved at any time, with its marks and mark sheets intact.',
  ],
  primary: { label: 'Book A Demo', href: to('demo') },
  secondary: { label: 'See the plans', href: to('plans') },
  dashboard: {
    title: 'School at a glance',
    counts: [
      { value: '17', label: 'Modules' },
      { value: '84', label: 'Menus' },
      { value: '7', label: 'Workflows' },
    ],
    checks: ['One student record', 'One active placement', 'Parents see their children'],
    share: { value: '25', label: 'menus on the Free plan, with admissions and records' },
    legend: [
      { value: '25', label: 'Free', tone: 'green-dark' },
      { value: '44', label: 'Basic', tone: 'green' },
      { value: '84', label: 'Advanced', tone: 'grey' },
    ],
  },
};

export const outcomes = {
  title: 'One record for every student, from admission to result',
  bullets: [
    'Admit a student once and every module knows them',
    'Everyone is marked present by default. Mark the absentees',
    'See the unmarked count before you submit the register',
    'Collect fees, apply concessions, and post one receipt per payment',
    'Enter marks per student and publish three mark sheet formats',
    'Each parent sees only their own children',
    'Generate certificates and keep a log of every one issued',
  ],
  cta: { label: 'See the modules', href: to('platform') },
  analytics: {
    title: 'Analytics',
    tabs: ['Engagement', 'Delivery', 'Feature use'],
    months: ['Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    roles: [
      { label: 'Guardians', tone: 'green' as Tone, photo: photos.avatarWoman },
      { label: 'Principals', tone: 'pink' as Tone, photo: photos.avatarAdmin },
      { label: 'Teachers', tone: 'blue' as Tone, photo: photos.avatarMan },
    ],
  },
};

export const trust = {
  title: "Built for India's 3.39 lakh private unaided schools",
};

export type Testimonial = {
  photo: Photo;
  /** Quote split into plain and highlighted runs. */
  quote: { text: string; highlight?: boolean }[];
  name: string;
  role: string;
  org: string;
  note?: string;
};

export const testimonials: Testimonial[] = [
  {
    photo: photos.quote1,
    quote: [
      { text: 'A 12-teacher school moving off paper. ' },
      { text: 'Start on Free, keep every record, add fees when ready.', highlight: true },
    ],
    name: 'Sunrise Primary',
    role: 'Free plan',
    org: 'Moving from paper registers',
    note: 'Illustrative example',
  },
  {
    photo: photos.quote2,
    quote: [
      { text: 'A growing school with exams and fee desks. ' },
      { text: 'Fee collection, concessions, mark sheets and secure office access, one system.', highlight: true },
    ],
    name: 'Greenfield High',
    role: 'Basic plan',
    org: 'Exams and fee counters',
    note: 'Illustrative example',
  },
  {
    photo: photos.quote3,
    quote: [
      { text: 'A campus with a hostel, buses and payroll. ' },
      { text: 'Staff, finance and campus operations on one student record.', highlight: true },
    ],
    name: 'Riverside Residential',
    role: 'Advanced plan',
    org: 'Hostel, transport and payroll',
    note: 'Illustrative example',
  },
  {
    photo: photos.quote4,
    quote: [
      { text: 'Upgrading never means starting over. ' },
      { text: 'Each plan includes everything before it, so you only add.', highlight: true },
    ],
    name: 'Myth or fact',
    role: 'Upgrades',
    org: 'Free, Basic, Advanced',
  },
  {
    photo: photos.quote5,
    quote: [
      { text: 'You do not need every module. ' },
      { text: 'Many schools run well on Free or Basic. Advanced is for campuses.', highlight: true },
    ],
    name: 'Myth or fact',
    role: 'Plans',
    org: 'Choose by need',
  },
];

export type RoleTab = {
  label: string;
  photo: Photo;
  title: string;
  text: string;
  link: { label: string; href: string };
};

export const roles = {
  eyebrow: 'People',
  title: 'Built for the people who run the school day',
  text: 'Every role gets the records it needs, and nothing more. Set it up once, and the whole school works from one set of facts.',
  tabs: [
    {
      label: 'Registrar',
      photo: photos.tabLeaders,
      title: 'Admit once. Find every record fast.',
      text: 'Admit a student, catch near-duplicate identities before you enrol, and keep one student number through school.',
      link: { label: 'See admissions', href: to('admissions') },
    },
    {
      label: 'Teachers',
      photo: photos.tabTeachers,
      title: 'Mark the register in one routine',
      text: 'Students are present by default. Record exceptions, use bulk-mark, watch the unmarked count fall, and submit one register.',
      link: { label: 'See attendance', href: to('attendance') },
    },
    {
      label: 'Accounts',
      photo: photos.tabComms,
      title: 'Every rupee, one receipt',
      text: 'Post collections against a fee invoice that takes several payments. Each confirmed payment links to one receipt. Corrections keep the original.',
      link: { label: 'See fee collection', href: to('fees') },
    },
    {
      label: 'Principal',
      photo: photos.tabTech,
      title: 'You approve results',
      text: 'The principal approves every result before release. Mark sheets come in three formats, and old sessions stay one search away.',
      link: { label: 'See academics', href: to('academics') },
    },
    {
      label: 'Guardians',
      photo: photos.tabFamilies,
      title: 'Switch between your children, safely',
      text: 'See only the children you are authorised for. Find one child’s homework and the other’s attendance, never mixed up.',
      link: { label: 'See the family experience', href: to('families') },
    },
  ] satisfies RoleTab[],
};

export const useCases = {
  eyebrow: 'Modules',
  title: 'Designed for the way schools really run',
  text: 'Admissions, attendance, fees, marks, payroll and transport in one connected system. Start with the register, then grow step by step.',
  cards: [
    { title: 'Admit once and keep history for every session', label: 'Admissions', href: to('admissions') },
    { title: 'Mark a full class with one bulk action and submit once', label: 'Attendance', href: to('attendance') },
    { title: 'Collect fees, concessions and receipts in one ledger', label: 'Fee collection', href: to('fees') },
    { title: 'Enter marks and publish mark sheets in three formats', label: 'Examinations', href: to('academics') },
    { title: 'Run payroll, leave and accounts from one staff record', label: 'Advanced plan', href: to('payroll') },
    { title: 'Manage hostel, library, transport, inventory and front desk', label: 'Campus', href: to('campus') },
  ],
};

export const platform = {
  title: 'Free, Basic or Advanced: the honest plan',
  text: 'Each plan includes everything in the one before it. Moving up never takes a feature away. It only adds. Pick the plan that fits today, then see what’s next.',
  items: [
    {
      icon: 'engagement',
      title: 'Admissions and records',
      text: 'Online admission link, configurable admission settings, and student and staff records with attendance on both sides.',
      href: to('admissions'),
    },
    {
      icon: 'attendance',
      title: 'Attendance',
      text: 'Students and staff marked once. Exceptions recorded, unmarked counts visible, and one final submission.',
      href: to('attendance'),
    },
    {
      icon: 'classroom',
      title: 'Fees, marks and timetable',
      text: 'Fee master, fee collection and concessions. Examination master, marks entry and three mark sheet formats.',
      href: to('fees'),
    },
    {
      icon: 'alerts',
      title: 'Security and access',
      text: 'Role master, permissions and user master, so each person sees and changes only their own work.',
      href: to('security'),
    },
    {
      icon: 'websites',
      title: 'Payroll, accounts and campus',
      text: 'Salary, leave, ledgers and vouchers, plus hostel, library, transport, inventory and front desk on Advanced.',
      href: to('payroll'),
    },
  ] satisfies { icon: FeatureIconName; title: string; text: string; href: string }[],
  highlight: {
    label: 'Three plans',
    name: 'Free · Basic · Advanced',
    text: '25 menus on Free, 44 on Basic, and all 84 on Advanced. Each plan builds on the last.',
    link: { label: 'Compare plans', href: to('plans') },
  },
};

export const cta = {
  title: 'Start with the school register',
  text: 'Book A Demo. We start with session setup, admissions, parent links, attendance and certificates, then add fees once your team agrees.',
  button: { label: 'Book A Demo', href: to('demo') },
  photo: photos.cta,
};

export const resources = {
  title: 'Fresh ideas and resources',
  linkLabel: 'Read more',
  items: [
    {
      type: 'Product brief',
      tone: 'blue',
      title: 'Start with the school register: how a pilot school gets started',
      photo: photos.resWebinar,
      href: to('webinar'),
    },
    {
      type: 'Plans issue',
      tone: 'green',
      title: 'Free, Basic or Advanced: the honest plan for your school',
      photo: photos.resCase,
      href: to('case-study'),
    },
    {
      type: 'Guide',
      tone: 'pink',
      title: 'Walk the school year: seven workflows from setup to family access',
      photo: photos.resGuide,
      href: to('guide'),
    },
  ] satisfies { type: string; tone: Tone; title: string; photo: Photo; href: string }[],
};
