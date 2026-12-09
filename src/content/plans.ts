/*
 * Plans from the plans magazine (pages 4–7). Menu counts are "in plan / total in module".
 * Each plan includes everything in the plan before it.
 */

export type PlanId = 'free' | 'basic' | 'advanced';

export const plans: { id: PlanId; name: string; tagline: string; who: string; includes: string }[] = [
  {
    id: 'free',
    name: 'Free',
    tagline: 'Essential school administration',
    who: 'Small or new schools, and any school that wants to move off paper without a big commitment.',
    includes: 'Admissions, student and staff records, attendance, documents and SMS.',
  },
  {
    id: 'basic',
    name: 'Basic',
    tagline: 'Core academics, fees, marks and security',
    who: 'Schools that run full academic sessions: teaching, exams, fee collection and result publishing.',
    includes: 'Everything in Free, plus fees, examinations, timetable and secure access.',
  },
  {
    id: 'advanced',
    name: 'Advanced',
    tagline: 'Complete suite with every module',
    who: 'Larger schools and institutions that want staff, finance and campus operations connected to the student record.',
    includes: 'Everything in Basic, plus payroll, leave, accounting, hostel, library, transport, inventory, front desk and CMS.',
  },
];

type Count = [inPlan: number, total: number] | null;

/** Menus per module for each plan; null means the module is not in that plan. */
export const planRows: { module: string; free: Count; basic: Count; advanced: Count }[] = [
  { module: 'Administration', free: [4, 6], basic: [6, 6], advanced: [6, 6] },
  { module: 'Configuration', free: [7, 12], basic: [12, 12], advanced: [12, 12] },
  { module: 'Staffs', free: [3, 3], basic: [3, 3], advanced: [3, 3] },
  { module: 'Students', free: [3, 6], basic: [6, 6], advanced: [6, 6] },
  { module: 'Document Management', free: [4, 4], basic: [4, 4], advanced: [4, 4] },
  { module: 'Reports', free: [2, 9], basic: [8, 9], advanced: [9, 9] },
  { module: 'SMS', free: [2, 2], basic: [2, 2], advanced: [2, 2] },
  { module: 'Security', free: null, basic: [3, 3], advanced: [3, 3] },
  { module: 'CMS', free: null, basic: null, advanced: [1, 1] },
  { module: 'Payroll', free: null, basic: null, advanced: [7, 7] },
  { module: 'Leave Management', free: null, basic: null, advanced: [5, 5] },
  { module: 'Hostel', free: null, basic: null, advanced: [5, 5] },
  { module: 'Library', free: null, basic: null, advanced: [5, 5] },
  { module: 'Financial Accounting', free: null, basic: null, advanced: [7, 7] },
  { module: 'Transport', free: null, basic: null, advanced: [4, 4] },
  { module: 'Inventory', free: null, basic: null, advanced: [3, 3] },
  { module: 'Front Desk', free: null, basic: null, advanced: [2, 2] },
];

export const planTotals = {
  free: { menus: 25, modules: 7 },
  basic: { menus: 44, modules: 8 },
  advanced: { menus: 84, modules: 17 },
};
