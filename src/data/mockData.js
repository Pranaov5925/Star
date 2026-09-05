// ============================================================
// INDUSTRIAL APPROVAL PLATFORM — MOCK DATA
// Maharashtra Government — Realistic Data
// ============================================================

export const MOCK_USER = {
  id: 'u001',
  name: 'Rajesh Kumar Sharma',
  email: 'rajesh.sharma@mahaindustry.gov.in',
  role: 'entrepreneur',
  company: 'Sharma Steel & Alloys Pvt. Ltd.',
  avatar: 'RS',
  gstin: '27AAPCS5750E1ZW',
  pan: 'AAPCS5750E',
};

export const MOCK_PROJECT = {
  id: 'PRJ-MH-2024-4821',
  name: 'Sharma Steel Rolling Mill – Nashik Unit II',
  type: 'Greenfield',
  category: 'Steel & Ferrous Metals',
  district: 'Nashik',
  taluka: 'Igatpuri',
  investment: 4850,
  employment: 312,
  landArea: 8.4,
  status: 'In Progress',
  health: 72,
  startDate: '2024-03-15',
  estCompletion: '2025-09-30',
  completedApprovals: 8,
  totalApprovals: 14,
  pendingActions: 3,
  daysElapsed: 162,
  estimatedDaysLeft: 214,
};

export const MOCK_APPROVALS = [
  {
    id: 'APR-001',
    name: 'Land Use / Zoning Certificate',
    department: 'Town Planning & Valuation',
    status: 'completed',
    daysRequired: 30,
    daysActual: 22,
    completedDate: '2024-04-08',
    officer: 'Priya Wadekar',
    priority: 'high',
    slaBreached: false,
  },
  {
    id: 'APR-002',
    name: 'Environmental Clearance (EC)',
    department: 'Maharashtra Pollution Control Board',
    status: 'completed',
    daysRequired: 60,
    daysActual: 58,
    completedDate: '2024-06-01',
    officer: 'Suresh Patil',
    priority: 'high',
    slaBreached: false,
  },
  {
    id: 'APR-003',
    name: 'MIDC Plot Allotment',
    department: 'MIDC (Maharashtra Industrial Development Corp.)',
    status: 'completed',
    daysRequired: 45,
    daysActual: 40,
    completedDate: '2024-05-15',
    officer: 'Anjali Deshmukh',
    priority: 'high',
    slaBreached: false,
  },
  {
    id: 'APR-004',
    name: 'Factory Building Plan Approval',
    department: 'Municipal Council Igatpuri',
    status: 'review',
    daysRequired: 30,
    daysActual: null,
    submittedDate: '2024-08-01',
    officer: 'Mahesh Kulkarni',
    priority: 'high',
    slaBreached: false,
    daysInProcess: 11,
  },
  {
    id: 'APR-005',
    name: 'Factory Licence (Factory Act)',
    department: 'Directorate of Industrial Safety & Health',
    status: 'pending',
    daysRequired: 21,
    daysActual: null,
    submittedDate: null,
    officer: null,
    priority: 'medium',
    slaBreached: false,
    dependsOn: ['APR-004'],
  },
  {
    id: 'APR-006',
    name: 'Consent to Establish (CTE)',
    department: 'Maharashtra Pollution Control Board',
    status: 'completed',
    daysRequired: 45,
    daysActual: 43,
    completedDate: '2024-06-25',
    officer: 'Suresh Patil',
    priority: 'high',
    slaBreached: false,
  },
  {
    id: 'APR-007',
    name: 'Electricity Connection (MSEDCL)',
    department: 'Maharashtra State Electricity Distribution Co.',
    status: 'pending',
    daysRequired: 30,
    daysActual: null,
    submittedDate: null,
    dependsOn: ['APR-004'],
    priority: 'high',
  },
  {
    id: 'APR-008',
    name: 'Water Connection NOC',
    department: 'MIDC Water Supply Division',
    status: 'completed',
    daysRequired: 15,
    daysActual: 12,
    completedDate: '2024-07-10',
    officer: 'Vinod Naik',
    priority: 'medium',
    slaBreached: false,
  },
  {
    id: 'APR-009',
    name: 'Fire NOC',
    department: 'Maharashtra Fire Services',
    status: 'pending',
    daysRequired: 21,
    dependsOn: ['APR-004'],
    priority: 'medium',
  },
  {
    id: 'APR-010',
    name: 'GST Registration',
    department: 'Goods & Services Tax Department',
    status: 'completed',
    daysRequired: 7,
    daysActual: 5,
    completedDate: '2024-03-22',
    priority: 'high',
  },
  {
    id: 'APR-011',
    name: 'Shops & Establishment Registration',
    department: 'Labour Dept., Maharashtra',
    status: 'completed',
    daysRequired: 3,
    daysActual: 2,
    completedDate: '2024-03-20',
    priority: 'low',
  },
  {
    id: 'APR-012',
    name: 'Consent to Operate (CTO)',
    department: 'Maharashtra Pollution Control Board',
    status: 'pending',
    daysRequired: 30,
    dependsOn: ['APR-004', 'APR-005', 'APR-009'],
    priority: 'high',
  },
  {
    id: 'APR-013',
    name: 'Boiler Registration',
    department: 'Boilers & Pressure Vessels Dept.',
    status: 'pending',
    daysRequired: 30,
    dependsOn: ['APR-005'],
    priority: 'medium',
  },
  {
    id: 'APR-014',
    name: 'Trade Licence',
    department: 'Municipal Council Igatpuri',
    status: 'pending',
    daysRequired: 15,
    dependsOn: ['APR-004'],
    priority: 'medium',
  },
];

export const MOCK_DOCUMENTS = [
  { id: 'DOC-001', name: 'Land Ownership Deed', type: 'PDF', size: '2.4 MB', status: 'verified', uploadedDate: '2024-03-18', pages: 14, category: 'Land & Property' },
  { id: 'DOC-002', name: 'Environmental Impact Assessment Report', type: 'PDF', size: '18.2 MB', status: 'verified', uploadedDate: '2024-04-22', pages: 142, category: 'Environmental' },
  { id: 'DOC-003', name: 'Project Report (DPR)', type: 'PDF', size: '5.6 MB', status: 'verified', uploadedDate: '2024-03-16', pages: 68, category: 'Project' },
  { id: 'DOC-004', name: 'Aadhaar Card (Director)', type: 'PDF', size: '0.8 MB', status: 'verified', uploadedDate: '2024-03-15', pages: 2, category: 'Identity' },
  { id: 'DOC-005', name: 'PAN Card (Company)', type: 'PDF', size: '0.5 MB', status: 'verified', uploadedDate: '2024-03-15', pages: 1, category: 'Identity' },
  { id: 'DOC-006', name: 'Building Plan Drawing (AutoCAD)', type: 'DWG', size: '12.8 MB', status: 'review', uploadedDate: '2024-08-01', pages: 24, category: 'Construction' },
  { id: 'DOC-007', name: 'Structural Stability Certificate', type: 'PDF', size: '1.2 MB', status: 'review', uploadedDate: '2024-08-01', pages: 8, category: 'Construction' },
  { id: 'DOC-008', name: 'MSEDCL Load Calculation Report', type: 'PDF', size: '0.9 MB', status: 'missing', uploadedDate: null, pages: null, category: 'Utilities' },
  { id: 'DOC-009', name: 'Water Balance Report', type: 'PDF', size: '1.8 MB', status: 'verified', uploadedDate: '2024-07-05', pages: 22, category: 'Environmental' },
  { id: 'DOC-010', name: 'Board Resolution', type: 'PDF', size: '0.4 MB', status: 'verified', uploadedDate: '2024-03-15', pages: 3, category: 'Corporate' },
  { id: 'DOC-011', name: 'Investment Proof (Bank Statement)', type: 'PDF', size: '3.2 MB', status: 'verified', uploadedDate: '2024-03-20', pages: 18, category: 'Financial' },
  { id: 'DOC-012', name: 'Fire Safety Plan', type: 'PDF', size: '4.1 MB', status: 'missing', uploadedDate: null, pages: null, category: 'Safety' },
];

export const MOCK_INSPECTIONS = [
  { id: 'INS-001', type: 'Factory Safety Inspection', department: 'DISH Maharashtra', date: '2024-08-28', time: '10:00', inspector: 'Rajan Mule', status: 'inspection', location: 'Plot No. F-42, MIDC Igatpuri' },
  { id: 'INS-002', type: 'Environmental Site Verification', department: 'MPCB', date: '2024-09-05', time: '11:30', inspector: 'Priya Bhosle', status: 'pending', location: 'Plot No. F-42, MIDC Igatpuri' },
  { id: 'INS-003', type: 'Building Plan Compliance Check', department: 'Municipal Council', date: '2024-08-15', time: '14:00', inspector: 'Ganesh Shinde', status: 'completed', location: 'Plot No. F-42, MIDC Igatpuri' },
];

export const MOCK_INCENTIVES = [
  { id: 'INC-001', scheme: 'Mega Investment Incentive Package', authority: 'Industries Dept., Govt. of Maharashtra', benefit: '₹2.8 Cr subsidy', status: 'eligible', deadline: '2024-12-31' },
  { id: 'INC-002', scheme: 'MIDC Plot Rate Concession (30%)', authority: 'MIDC', benefit: '₹48 L saving', status: 'eligible', deadline: '2024-09-30' },
  { id: 'INC-003', scheme: 'Power Tariff Subsidy — Steel Sector', authority: 'MSEDCL', benefit: '₹0.50/unit for 5 years', status: 'pending', deadline: '2025-03-31' },
  { id: 'INC-004', scheme: 'Employment Generation Subsidy', authority: 'Labour Dept., Maharashtra', benefit: '₹6,000/employee/month', status: 'eligible', deadline: '2025-03-31' },
  { id: 'INC-005', scheme: 'Technology Upgradation Fund (TUF)', authority: 'Ministry of Textiles & Steel', benefit: 'Loan at 2% interest', status: 'review', deadline: '2024-10-31' },
];

export const MOCK_OFFICER_QUEUE = [
  { id: 'APP-4821', project: 'Sharma Steel Rolling Mill', applicant: 'Rajesh K. Sharma', type: 'Building Plan Approval', department: 'Town Planning', submitted: '2024-08-01', slaDeadline: '2024-08-31', daysLeft: 3, status: 'review', priority: 'high', risk: 'low' },
  { id: 'APP-4756', project: 'Pune Auto Components Hub', applicant: 'Meera Joshi Industries', type: 'Factory Licence', department: 'DISH', submitted: '2024-07-28', slaDeadline: '2024-08-18', daysLeft: -10, status: 'review', priority: 'high', risk: 'medium', slaBreached: true },
  { id: 'APP-4701', project: 'Aurangabad Textile Park', applicant: 'Bibi Textiles Ltd.', type: 'CTE Application', department: 'MPCB', submitted: '2024-07-20', slaDeadline: '2024-09-03', daysLeft: 6, status: 'pending', priority: 'medium', risk: 'low' },
  { id: 'APP-4688', project: 'Nagpur Cold Chain Facility', applicant: 'FreshLink Logistics', type: 'Environmental Clearance', department: 'MPCB', submitted: '2024-07-15', slaDeadline: '2024-09-13', daysLeft: 16, status: 'pending', priority: 'low', risk: 'low' },
  { id: 'APP-4612', project: 'Solapur Solar Farm Phase 2', applicant: 'SunGen Power Pvt Ltd', type: 'Land Use Certificate', department: 'Town Planning', submitted: '2024-07-10', slaDeadline: '2024-08-09', daysLeft: -19, status: 'blocked', priority: 'high', risk: 'high', slaBreached: true },
];

export const MOCK_SLA_DATA = [
  { dept: 'Town Planning', onTime: 78, breached: 22, avg: 26, target: 30 },
  { dept: 'MPCB', onTime: 65, breached: 35, avg: 52, target: 45 },
  { dept: 'DISH', onTime: 88, breached: 12, avg: 18, target: 21 },
  { dept: 'MIDC', onTime: 91, breached: 9, avg: 38, target: 45 },
  { dept: 'Municipal', onTime: 55, breached: 45, avg: 34, target: 30 },
];

export const MOCK_ANALYTICS = {
  approvalTrend: [
    { month: 'Mar', approved: 142, rejected: 18, pending: 64 },
    { month: 'Apr', approved: 168, rejected: 22, pending: 71 },
    { month: 'May', approved: 155, rejected: 15, pending: 88 },
    { month: 'Jun', approved: 192, rejected: 28, pending: 95 },
    { month: 'Jul', approved: 210, rejected: 20, pending: 102 },
    { month: 'Aug', approved: 178, rejected: 16, pending: 87 },
  ],
  investmentData: [
    { district: 'Pune', investment: 24500 },
    { district: 'Nashik', investment: 12800 },
    { district: 'Nagpur', investment: 18200 },
    { district: 'Aurangabad', investment: 9600 },
    { district: 'Thane', investment: 31200 },
    { district: 'Kolhapur', investment: 7400 },
  ],
  stateSummary: {
    totalProjects: 14284,
    totalInvestment: 218500,
    totalEmployment: 842000,
    avgApprovalDays: 34,
    slaCompliance: 76,
  },
};

export const MOCK_NOTIFICATIONS = [
  { id: 'N001', type: 'urgent', title: 'Building Plan query raised', description: 'Town Planning dept. has raised a query on your building plan submission for APR-004.', time: '2 hours ago', read: false },
  { id: 'N002', type: 'info', title: 'Inspection scheduled', description: 'Factory Safety Inspection by DISH Maharashtra scheduled for 28 Aug 2024 at 10:00 AM.', time: '1 day ago', read: false },
  { id: 'N003', type: 'success', title: 'Water NOC approved', description: 'MIDC Water Supply Division has approved your Water Connection NOC.', time: '3 days ago', read: true },
  { id: 'N004', type: 'warning', title: 'SLA approaching — Fire NOC', description: 'You need to submit Fire NOC application before 15 Sep 2024 to stay on track.', time: '4 days ago', read: true },
  { id: 'N005', type: 'info', title: 'New incentive eligible', description: 'Your project qualifies for MIDC Plot Rate Concession (30%). Apply before 30 Sep 2024.', time: '5 days ago', read: true },
];

export const MOCK_INSPECTOR_CHECKLIST = [
  { id: 'C01', category: 'Site Safety', item: 'Safety signboards displayed at entry points', status: 'pass' },
  { id: 'C02', category: 'Site Safety', item: 'Personal Protective Equipment available for workers', status: 'pass' },
  { id: 'C03', category: 'Site Safety', item: 'First aid box installed and accessible', status: 'fail' },
  { id: 'C04', category: 'Fire Safety', item: 'Fire extinguishers in place and charged', status: 'pass' },
  { id: 'C05', category: 'Fire Safety', item: 'Emergency evacuation plan displayed', status: 'pending' },
  { id: 'C06', category: 'Construction', item: 'Building plan matches approved drawings', status: 'pass' },
  { id: 'C07', category: 'Construction', item: 'Foundation depth as per structural certificate', status: 'pass' },
  { id: 'C08', category: 'Environment', item: 'No unauthorized tree felling', status: 'pass' },
  { id: 'C09', category: 'Environment', item: 'Rainwater harvesting pit constructed', status: 'pending' },
  { id: 'C10', category: 'Labour', item: 'Labour records maintained on-site', status: 'fail' },
];

export const MOCK_DEPT_METRICS = {
  totalApplications: 1284,
  pendingReview: 142,
  avgProcessingDays: 24.6,
  slaCompliance: 82,
  officerWorkload: [
    { name: 'P. Wadekar', assigned: 18, completed: 12, overdue: 1 },
    { name: 'M. Kulkarni', assigned: 24, completed: 8, overdue: 5 },
    { name: 'S. Desai', assigned: 15, completed: 14, overdue: 0 },
    { name: 'R. Joshi', assigned: 21, completed: 16, overdue: 2 },
    { name: 'A. Thorat', assigned: 19, completed: 11, overdue: 3 },
  ],
};

export const MOCK_PROJECTS_LIST = [
  { id: 'PRJ-MH-2024-4821', name: 'Sharma Steel Rolling Mill – Nashik Unit II', type: 'Greenfield', district: 'Nashik', investment: 4850, status: 'review', health: 72, approvals: '8/14' },
  { id: 'PRJ-MH-2024-4756', name: 'Pune Auto Components Manufacturing Hub', type: 'Greenfield', district: 'Pune', investment: 12400, status: 'pending', health: 45, approvals: '4/16' },
  { id: 'PRJ-MH-2023-3842', name: 'Aurangabad Textile Processing Park', type: 'Expansion', district: 'Aurangabad', investment: 2800, status: 'completed', health: 100, approvals: '12/12' },
  { id: 'PRJ-MH-2024-4701', name: 'Nagpur Cold Chain & Logistics Facility', type: 'Greenfield', district: 'Nagpur', investment: 8200, status: 'review', health: 58, approvals: '6/11' },
];
