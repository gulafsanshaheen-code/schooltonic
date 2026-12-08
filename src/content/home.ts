import { brand, type FeatureIconName, type Tone } from './site';
import { photos, type Photo } from './photos';

/**
 * Homepage copy. All text is original placeholder copy written for this UI
 * study; numbers, people and school districts are fictional samples.
 */
const to = (slug: string) => `#${slug}`;

export const hero = {
  title: 'The K-12 family engagement platform made to reach every household',
  text: 'Messaging, school websites, attendance and payments in one connected system, so every family can take part, whatever their circumstances.',
  primary: { label: 'See the platform', href: to('platform') },
  secondary: { label: 'Book a demo', href: to('demo') },
  media: photos.hero,
  /** Optional muted loop for the hero. Leave empty to use the photo. */
  videoSrc: '',
  floatingTags: [
    { label: 'Insights', tone: 'purple' },
    { label: 'Websites', tone: 'blue' },
    { label: 'Alerts', tone: 'green' },
    { label: 'Messaging', tone: 'green' },
    { label: 'Engagement', tone: 'pink' },
    { label: 'Attendance', tone: 'orange' },
  ] satisfies { label: string; tone: Tone }[],
  outcomeTitle: 'Practical tools for the everyday pressures districts face, so schools can focus on learning.',
  /** The sixth tag is where the hero photo lands at the end of the scroll animation. */
  outcomes: [
    { label: 'Bring students back to class every day', tone: 'blue', photo: photos.hallway },
    { label: 'Replace scattered tools with one connected hub', tone: 'green', photo: photos.colleagues },
    { label: 'Cut through message overload with a single feed', tone: 'pink', photo: photos.laptopWork },
    { label: 'Invite families into school life in real ways', tone: 'orange', photo: photos.homeTablet },
    { label: 'Do more with lean budgets and busy teams', tone: 'purple', photo: photos.homework },
    { label: 'Share one clear, consistent district story', tone: 'orange', photo: photos.hero },
    { label: 'Keep everyone informed when safety matters', tone: 'green', photo: photos.crossing },
  ] satisfies { label: string; tone: Tone; photo: Photo }[],
  stats: [
    { value: '20M+', label: 'students reached' },
    { value: '38%', label: 'of U.S. families connected' },
    { value: '98%', label: 'district renewal rate' },
    { value: '150+', label: 'languages supported' },
  ],
};

export const reach = {
  eyebrow: 'Reach',
  title: 'Helping schools reach families—every last one',
  paragraphs: [
    `${brand.name} is the family engagement platform built around student success.`,
    'Most districts reach nearly every household within weeks of launch. Families never need to install an app or remember a password, and staff keep working in tools they already know.',
  ],
  primary: { label: 'Book a demo', href: to('demo') },
  secondary: { label: 'See the platform', href: to('platform') },
  dashboard: {
    title: 'District overview',
    counts: [
      { value: '5,120', label: 'Students' },
      { value: '1,340', label: 'Staff and teachers' },
      { value: '4,860', label: 'Guardians' },
    ],
    checks: ['No app to install', 'No password needed', 'One simple feed'],
    share: { value: '99.6%', label: "of students' households are reachable" },
    legend: [
      { value: '10,284', label: 'Reachable', tone: 'green-dark' },
      { value: '38', label: 'Unreachable', tone: 'green' },
      { value: '4', label: 'Missing details', tone: 'grey' },
    ],
  },
};

export const outcomes = {
  title: 'Involved families raise confident, thriving students',
  bullets: [
    'Every family included—no app or account required',
    'A single home for school information',
    'Built around the way families communicate today',
    'AI-assisted insights that point to the next step',
    'One consistent voice across the whole district',
    'Responsive support shaped around your district',
    'New features guided by educators and parents',
  ],
  cta: { label: 'See all features', href: to('platform') },
  analytics: {
    title: 'Analytics',
    tabs: ['Engagement', 'Delivery', 'Feature use'],
    months: ['Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    roles: [
      { label: 'Families', tone: 'green' as Tone, photo: photos.avatarWoman },
      { label: 'Administrators', tone: 'pink' as Tone, photo: photos.avatarAdmin },
      { label: 'Teachers', tone: 'blue' as Tone, photo: photos.avatarMan },
    ],
  },
};

export const trust = {
  title: 'The family engagement backbone for 40,000+ schools',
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
      { text: `“${brand.name} changed the way our schools talk with families. ` },
      { text: 'Within a single school year, parent satisfaction climbed past 90%.', highlight: true },
      { text: ' Built-in translation and one-tap RSVPs turned messy processes into simple ones. It is now the center of how we communicate.”' },
    ],
    name: 'Daniel Ortega',
    role: 'Superintendent',
    org: 'Cedar Valley Unified School District, CA',
    note: 'Sample testimonial for this UI study',
  },
  {
    photo: photos.quote2,
    quote: [
      { text: '“We finally speak with one voice. ' },
      { text: 'Every school, every message, every language, from one place.', highlight: true },
      { text: ' Families tell us they never miss an update, and my team gets hours back every week.”' },
    ],
    name: 'Priya Natarajan',
    role: 'Director of Communications',
    org: 'Harbor Point Public Schools, WA',
  },
  {
    photo: photos.quote3,
    quote: [
      { text: '“Rolling out across 30 campuses was the smoothest launch I have led. ' },
      { text: 'Our rosters stay in sync on their own,', highlight: true },
      { text: ' so my staff can focus on supporting classrooms instead of fixing contact lists.”' },
    ],
    name: 'Marcus Bell',
    role: 'Chief Technology Officer',
    org: 'North Lake School District 118, IL',
  },
  {
    photo: photos.quote4,
    quote: [
      { text: '“Attendance nudges that reach parents in their own language made a visible difference. ' },
      { text: 'Chronic absence fell by a third in two semesters.', highlight: true },
      { text: '”' },
    ],
    name: 'Elena Marquez',
    role: 'Principal',
    org: 'Riverbend Elementary, TX',
  },
  {
    photo: photos.quote5,
    quote: [
      { text: '“I can share photos, sign-ups and reminders in minutes. ' },
      { text: 'Parents who never answered emails now reply the same day,', highlight: true },
      { text: ' and our classroom feels like a real community.”' },
    ],
    name: 'Hannah Lewis',
    role: 'Grade 3 Teacher',
    org: 'Maple Ridge ISD, OR',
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
  title: 'Made for schools, shaped by families',
  text: `Started by parents who lived through scattered school communication, ${brand.name} was designed alongside teachers and district leaders.`,
  tabs: [
    {
      label: 'Superintendents',
      photo: photos.tabLeaders,
      title: 'Clear, consistent and confident across the district',
      text: `${brand.name} gives superintendents the visibility and reliability they need year after year: one communication hub, oversight of every channel, and confidence that each family can be reached.`,
      link: { label: `See how ${brand.name} supports superintendents`, href: to('superintendents') },
    },
    {
      label: 'Teachers and staff',
      photo: photos.tabTeachers,
      title: 'More time for teaching, less time chasing replies',
      text: 'Post updates, share photos, collect sign-ups and message families in their own language from one simple app, with conferences and permission slips handled in a few taps.',
      link: { label: 'See how teachers use it', href: to('teachers') },
    },
    {
      label: 'Comms leaders',
      photo: photos.tabComms,
      title: 'One voice, every channel, every school',
      text: 'Plan, approve and publish district news across email, text, app, website and social feeds, and see exactly who opened what so you can follow up where it counts.',
      link: { label: 'See tools for communications teams', href: to('communications-teams') },
    },
    {
      label: 'Tech leaders',
      photo: photos.tabTech,
      title: 'Secure, synced and easy to run',
      text: 'Automatic roster sync with your student information system, single sign-on, role-based permissions and privacy controls keep the platform low-maintenance and compliant.',
      link: { label: 'See details for technology teams', href: to('technology-teams') },
    },
    {
      label: 'Families and students',
      photo: photos.tabFamilies,
      title: 'Everything about school, in one place',
      text: 'Families get messages by text, email or app in their preferred language, with no new password to remember. Students see assignments, events and announcements in one feed.',
      link: { label: 'See the family experience', href: to('families') },
    },
  ] satisfies RoleTab[],
};

export const useCases = {
  eyebrow: 'Use cases',
  title: 'Designed for the way schools really run',
  text: `Schools do more than share news. They handle attendance, forms, payments, schedules, safety and the daily choices that shape student success. ${brand.name} keeps all of it in one place.`,
  cards: [
    { title: 'Reach more families and keep their details current', label: 'Reach every household', href: to('reach') },
    { title: 'Become the source families trust', label: 'Tell your story', href: to('story') },
    { title: 'Make it simple for families to take part', label: 'Family involvement', href: to('community') },
    { title: 'Cut costs while growing your impact', label: 'Budget savings', href: to('savings') },
    { title: 'Lift attendance across your whole district', label: 'Attendance', href: to('absenteeism') },
    { title: 'Grow enrollment and keep families with you', label: 'Enrollment', href: to('enrollment') },
  ],
};

export const platform = {
  title: 'The platform behind family engagement: every tool you need, in one place',
  text: 'We reach families on the channels they already use, like text, email, app and live chat, and let them choose how to hear from you. Parents get one place to look, and schools get one platform to run.',
  items: [
    {
      icon: 'engagement',
      title: 'Family and community engagement',
      text: 'Meaningful two-way communication that brings families, schools and neighbors together.',
      href: to('engagement'),
    },
    {
      icon: 'attendance',
      title: 'Attendance improvement',
      text: 'Lift attendance with personal, automated outreach that scales across every school.',
      href: to('attendance'),
    },
    {
      icon: 'classroom',
      title: 'Classroom messaging',
      text: 'Keep class updates simple, consistent and easy for every family to follow.',
      href: to('classroom'),
    },
    {
      icon: 'alerts',
      title: 'Emergency alerts and notifications',
      text: 'Reach the right people fast with district-controlled alerts, all from one system.',
      href: to('alerts'),
    },
    {
      icon: 'websites',
      title: 'School websites',
      text: 'Accessible, mobile-friendly websites that stay in sync with your news and events.',
      href: to('websites'),
    },
  ] satisfies { icon: FeatureIconName; title: string; text: string; href: string }[],
  highlight: {
    label: 'Powered by',
    name: brand.insightName,
    text: 'AI and data tools that lighten workloads, lower risk and surface what matters most.',
    link: { label: 'Learn more', href: to('insight') },
  },
};

export const cta = {
  title: 'Take the first step toward one connected platform',
  text: `See a tailored walkthrough of how ${brand.name} could work for your school or district.`,
  button: { label: 'Book a demo', href: to('demo') },
  photo: photos.cta,
};

export const resources = {
  title: 'Fresh ideas and resources',
  linkLabel: 'Read more',
  items: [
    {
      type: 'Webinar',
      tone: 'blue',
      title: 'Leading from the top: how superintendents set the tone for family communication',
      photo: photos.resWebinar,
      href: to('webinar'),
    },
    {
      type: 'Case study',
      tone: 'green',
      title: 'Harbor Point Public Schools: 99% of families reachable across 16,000 households',
      photo: photos.resCase,
      href: to('case-study'),
    },
    {
      type: 'Guide',
      tone: 'pink',
      title: 'A crisis communication playbook for K-12 leaders: prepare, respond and recover',
      photo: photos.resGuide,
      href: to('guide'),
    },
  ] satisfies { type: string; tone: Tone; title: string; photo: Photo; href: string }[],
};
