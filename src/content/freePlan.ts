/*
 * The Free plan, from the plans magazine (page 5). Menu counts are "in plan / total in module".
 */

export const freePlan = {
  eyebrow: 'Plans',
  title: 'Start on Free',
  text: 'Free is where a digital school begins. It brings admissions, student and staff records, attendance, documents and SMS together, so the daily basics stop living in registers.',
  tagline: 'Essential school administration',
  who: 'Small or new schools, and any school that wants to move off paper without a big commitment.',
  quote: 'Start small. Keep every record.',
  highlights: [
    'Online admission link with configurable admission settings',
    'Student and staff records with attendance on both sides',
    'Document uploader, master, generator and generator log',
    'Mobile SMS and app SMS for quick communication',
    'Student information and student count reports',
  ],
  totals: { menus: 25, menusOf: 84, modules: 7, modulesOf: 17 },
  modules: [
    { name: 'Administration', inPlan: 4, total: 6 },
    { name: 'Configuration', inPlan: 7, total: 12 },
    { name: 'Staffs', inPlan: 3, total: 3 },
    { name: 'Students', inPlan: 3, total: 6 },
    { name: 'Document Management', inPlan: 4, total: 4 },
    { name: 'Reports', inPlan: 2, total: 9 },
    { name: 'SMS', inPlan: 2, total: 2 },
  ],
  notIncluded: [
    'Security',
    'CMS',
    'Payroll',
    'Leave Management',
    'Hostel',
    'Library',
    'Financial Accounting',
    'Transport',
    'Inventory',
    'Front Desk',
  ],
  cta: { label: 'Book A Demo', href: '#contact' },
};
