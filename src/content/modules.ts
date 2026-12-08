import type { ModuleIconName } from '../components/ModuleIcons';

/**
 * The 17 School Tonic modules, in the order of the plans magazine. `note` is
 * what the school does by hand without the module (shown when the toggle is on).
 */
export const modules = {
  title: 'Everything your school needs. One connected system.',
  text: '17 modules and 84 menus, from the first admission to the final mark sheet.',
  toggleLabel: 'Imagine without School Tonic',
  viewAll: { label: 'View all modules', href: '#platform' },
  items: [
    { label: 'Administration', icon: 'administration', note: 'Admission forms queued at the front office', href: '#admissions' },
    { label: 'Configuration', icon: 'configuration', note: 'The school rulebook spread across files', href: '#platform' },
    { label: 'Staffs', icon: 'staffs', note: 'Staff attendance kept apart from students', href: '#platform' },
    { label: 'Students', icon: 'students', note: 'Fee counter two hours behind', href: '#fees' },
    { label: 'Document Management', icon: 'documents', note: 'Certificates searched through registers', href: '#documents' },
    { label: 'Reports', icon: 'reports', note: 'Numbers hunted through registers', href: '#platform' },
    { label: 'SMS', icon: 'sms', note: 'Families informed through scattered messages', href: '#platform' },
    { label: 'Security', icon: 'security', note: 'Records open to everyone in the office', href: '#security' },
    { label: 'CMS', icon: 'cms', note: 'School pages kept apart from the records', href: '#platform' },
    { label: 'Payroll', icon: 'payroll', note: 'Salary and staff records kept apart', href: '#payroll' },
    { label: 'Leave Management', icon: 'leave', note: 'Leave and absence kept apart from pay', href: '#payroll' },
    { label: 'Hostel', icon: 'hostel', note: 'Beds and residents tracked on paper', href: '#campus' },
    { label: 'Library', icon: 'library', note: 'Book issue tracked on paper', href: '#campus' },
    { label: 'Financial Accounting', icon: 'accounting', note: 'Ledgers and fee money in separate books', href: '#payroll' },
    { label: 'Transport', icon: 'transport', note: 'Bus lists and student lists kept apart', href: '#campus' },
    { label: 'Inventory', icon: 'inventory', note: 'Stock kept apart from the school office', href: '#campus' },
    { label: 'Front Desk', icon: 'frontDesk', note: 'Visitors signed in on paper', href: '#campus' },
  ] satisfies { label: string; icon: ModuleIconName; note: string; href: string }[],
};
