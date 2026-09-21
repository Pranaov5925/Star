// ============================================================
// UDYAM SETU (उद्यम सेतू) — OFFICIAL MOCK DATA ENGINE
// Department of Industries & Maharashtra State Innovation Society
// ============================================================

export const MOCK_USER = {
  id: 'u001',
  name: 'Vikram R. Joshi',
  email: 'vikram.joshi@greenchem.co.in',
  role: 'entrepreneur',
  company: 'Maharashtra GreenChem Pvt. Ltd.',
  avatar: 'VJ',
  gstin: '27AABCM8821K1ZB',
  pan: 'AABCM8821K',
  designation: 'Managing Director',
  phone: '+91 98220 11984',
};

export const MOCK_PROJECT = {
  id: 'MH-NGP-2026-00127',
  name: 'Maharashtra GreenChem Bio-Solvent Unit – Nagpur MIDC',
  type: 'Greenfield Industrial Unit',
  category: 'Chemical & Specialty Solvents (Red Category)',
  district: 'Nagpur',
  taluka: 'Hingna',
  industrialArea: 'MIDC Butibori Phase 2',
  investment: 180, // in Cr INR
  employment: 400,
  landArea: 25.0, // in Acres
  waterRequirement: 600, // in KLD
  powerRequirement: 4.5, // in MVA
  hazardousMaterials: true,
  status: 'In Scrutiny',
  health: 78,
  startDate: '2026-01-15',
  estCompletion: '2026-11-30',
  completedApprovals: 8,
  totalApprovals: 14,
  pendingActions: 3,
  daysElapsed: 85,
  estimatedDaysLeft: 120,
  criticalPathBlocker: 'Consent to Establish (CTE) - MPCB',
  overallRiskScore: 74, // High risk due to Red Category & Hazardous Materials
};

export const MOCK_DIGITAL_TWIN = {
  projectRef: 'MH-NGP-2026-00127',
  company: 'Maharashtra GreenChem Pvt. Ltd.',
  sector: 'Chemical Manufacturing',
  pollutionCategory: 'Red',
  zone: 'MIDC Industrial Zone',
  investment: { value: 180, currency: 'INR Cr', status: 'verified' },
  landArea: { value: 25.0, unit: 'Acres', plotNo: 'Plot No. C-45/1', status: 'verified' },
  employees: { total: 400, skilled: 240, unskilled: 160 },
  products: [
    { name: 'Bio-based Ethyl Acetate', capacity: '25,000 MT/year' },
    { name: 'Industrial Ethanol', capacity: '15,000 MT/year' }
  ],
  hazardousSubstances: ['Ethyl Acetate', 'Acetic Acid', 'Denatured Ethanol'],
  environmentalFootprint: {
    waterConsumptionKLD: 600,
    effluentGenerationKLD: 180,
    etpCapacityKLD: 250,
    hazardousWasteMT: 45,
    powerMVA: 4.5
  },
  lastUpdated: '2026-09-07T18:30:00Z'
};

export const MOCK_RISK_RADAR = [
  { subject: 'Pollution Category', score: 90, fullMark: 100 },
  { subject: 'Hazardous Waste', score: 85, fullMark: 100 },
  { subject: 'Investment Scale', score: 70, fullMark: 100 },
  { subject: 'Workforce Size', score: 65, fullMark: 100 },
  { subject: 'Land & Zoning', score: 40, fullMark: 100 },
  { subject: 'Document Quality', score: 80, fullMark: 100 },
];

export const MOCK_APPROVALS = [
  {
    id: 'APR-001',
    name: 'MIDC Land Allotment & Possession',
    department: 'MIDC Maharashtra',
    status: 'completed',
    daysRequired: 30,
    daysActual: 24,
    completedDate: '2026-02-15',
    officer: 'Sunil Deshmukh (MIDC RO)',
    priority: 'critical',
    isCriticalPath: true,
    stream: 'Land & Site',
    slaBreached: false,
  },
  {
    id: 'APR-002',
    name: 'Zoning & Land Use Certificate',
    department: 'Town Planning & Urban Dev.',
    status: 'completed',
    daysRequired: 21,
    daysActual: 18,
    completedDate: '2026-03-05',
    officer: 'Anjali Deshmukh',
    priority: 'high',
    stream: 'Land & Site',
    slaBreached: false,
  },
  {
    id: 'APR-003',
    name: 'Environmental Clearance (EC)',
    department: 'SEIAA / MPCB',
    status: 'completed',
    daysRequired: 60,
    daysActual: 55,
    completedDate: '2026-05-10',
    officer: 'Dr. Suresh Patil',
    priority: 'critical',
    stream: 'Environmental',
    slaBreached: false,
  },
  {
    id: 'APR-004',
    name: 'Consent to Establish (CTE)',
    department: 'Maharashtra Pollution Control Board (MPCB)',
    status: 'review',
    daysRequired: 45,
    daysActual: null,
    submittedDate: '2026-07-01',
    officer: 'Ramesh Kulkarni (Regional Officer)',
    priority: 'critical',
    isCriticalPath: true, // THE CURRENT BLOCKER
    stream: 'Environmental',
    slaBreached: false,
    daysInProcess: 38,
    delayProbability: 68,
    predictedDelayDays: 8,
    predictedQuery: 'Hazardous Waste Storage Area Layout & ETP Design Specs',
  },
  {
    id: 'APR-005',
    name: 'Factory Building Plan Approval',
    department: 'Directorate of Industrial Safety & Health (DISH)',
    status: 'review',
    daysRequired: 30,
    daysActual: null,
    submittedDate: '2026-07-15',
    officer: 'Er. Rajesh Shinde',
    priority: 'high',
    stream: 'Safety & Civil',
    dependsOn: ['APR-001'],
    slaBreached: false,
    daysInProcess: 24,
  },
  {
    id: 'APR-006',
    name: 'Provisional Fire NOC',
    department: 'Maharashtra Fire Services',
    status: 'completed',
    daysRequired: 21,
    daysActual: 16,
    completedDate: '2026-06-20',
    officer: 'Chief Fire Officer Nagpur',
    priority: 'high',
    stream: 'Safety & Civil',
    slaBreached: false,
  },
  {
    id: 'APR-007',
    name: 'High Tension Electricity Connection (MSEDCL)',
    department: 'MSEDCL Maharashtra',
    status: 'pending',
    daysRequired: 30,
    dependsOn: ['APR-005'],
    priority: 'medium',
    stream: 'Utilities',
  },
  {
    id: 'APR-008',
    name: 'MIDC Industrial Water Supply Connection',
    department: 'MIDC Water Division',
    status: 'completed',
    daysRequired: 15,
    daysActual: 12,
    completedDate: '2026-06-05',
    officer: 'Vinod Naik',
    priority: 'medium',
    stream: 'Utilities',
    slaBreached: false,
  },
  {
    id: 'APR-009',
    name: 'Factory Registration & Licence',
    department: 'DISH Maharashtra',
    status: 'pending',
    daysRequired: 21,
    dependsOn: ['APR-004', 'APR-005'],
    priority: 'critical',
    isCriticalPath: true,
    stream: 'Safety & Civil',
  },
  {
    id: 'APR-010',
    name: 'Consent to Operate (CTO)',
    department: 'Maharashtra Pollution Control Board (MPCB)',
    status: 'pending',
    daysRequired: 30,
    dependsOn: ['APR-004', 'APR-009'],
    priority: 'critical',
    isCriticalPath: true,
    stream: 'Environmental',
  },
  {
    id: 'APR-011',
    name: 'Hazardous Waste Authorization (Form 2)',
    department: 'MPCB Hazardous Waste Cell',
    status: 'pending',
    daysRequired: 30,
    dependsOn: ['APR-004'],
    priority: 'high',
    stream: 'Environmental',
  },
  {
    id: 'APR-012',
    name: 'Boiler & Pressure Vessel Registration',
    department: 'Directorate of Steam Boilers',
    status: 'pending',
    daysRequired: 21,
    dependsOn: ['APR-005'],
    priority: 'medium',
    stream: 'Safety & Civil',
  },
];

// Side-by-Side Document Contradictions for AI Pre-Validation Engine
export const MOCK_DOCUMENT_PREVALIDATION = {
  scannedCount: 14,
  passedChecks: 11,
  discrepancyCount: 3,
  confidenceScore: 94,
  discrepancies: [
    {
      id: 'DISC-001',
      field: 'Total Capital Investment',
      documentA: { name: 'Detailed Project Report (DPR.pdf)', value: '₹180.00 Crore' },
      documentB: { name: 'MPCB Consent Application (Form-I)', value: '₹175.00 Crore' },
      severity: 'high',
      impact: 'Will trigger automatic MPCB query regarding financial threshold mismatch.',
      recommendation: 'Update MPCB Form-I field to ₹180.00 Cr matching DPR financial plan.'
    },
    {
      id: 'DISC-002',
      field: 'Allotted Land Area',
      documentA: { name: 'MIDC Allotment Letter (MIDC_Land.pdf)', value: '25.00 Acres (10.11 Ha)' },
      documentB: { name: 'Building Layout Blueprint (Drawing_Rev3.dwg)', value: '24.65 Acres (9.97 Ha)' },
      severity: 'medium',
      impact: '0.35 Acre buffer area unaccounted in civil site layout.',
      recommendation: 'Clarify green belt setback allocation in drawing legend.'
    },
    {
      id: 'DISC-003',
      field: 'Water Consumption Quota',
      documentA: { name: 'EIA Environmental Report', value: '600 KLD Total (420 Process)' },
      documentB: { name: 'MIDC Water NOC Letter', value: '550 KLD Approved Quota' },
      severity: 'high',
      impact: '50 KLD deficit between environmental balance sheet & approved MIDC supply.',
      recommendation: 'Attach zero-liquid-discharge (ZLD) recycling flow diagram to account for 50 KLD recycled water.'
    }
  ]
};

// Verified Data Vault with Provenance Seals
export const MOCK_VERIFIED_VAULT = [
  {
    id: 'V-001',
    attribute: 'Company Registration & Identity',
    value: 'Maharashtra GreenChem Pvt Ltd (CIN: U24100MH2025PTC394821)',
    source: 'Ministry of Corporate Affairs (MCA21)',
    verifiedDate: '2026-01-18',
    trustScore: '100% Verified',
    status: 'Valid',
    icon: 'ShieldCheck'
  },
  {
    id: 'V-002',
    attribute: 'GSTIN Credential',
    value: '27AABCM8821K1ZB (Active - Maharashtra State Tax)',
    source: 'GST Network (GSTN API)',
    verifiedDate: '2026-01-18',
    trustScore: '100% Verified',
    status: 'Valid',
    icon: 'CheckCircle2'
  },
  {
    id: 'V-003',
    attribute: 'Land Allotment Title Deed',
    value: 'Plot C-45/1, MIDC Butibori Phase 2, Nagpur (25 Acres)',
    source: 'MIDC Land Revenue Portal',
    verifiedDate: '2026-02-15',
    trustScore: '100% Verified',
    status: 'Valid',
    icon: 'Building'
  },
  {
    id: 'V-004',
    attribute: 'Director Identification (DIN)',
    value: 'Vikram Rajaram Joshi (DIN: 08492011)',
    source: 'DigiLocker Verified Credential',
    verifiedDate: '2026-01-16',
    trustScore: '100% Verified',
    status: 'Valid',
    icon: 'UserCheck'
  },
  {
    id: 'V-005',
    attribute: 'Environmental Clearance No.',
    value: 'SEIAA-EC-0004921/2026',
    source: 'Environment Dept, Govt of Maharashtra',
    verifiedDate: '2026-05-10',
    trustScore: '100% Verified',
    status: 'Valid',
    icon: 'FileCheck'
  }
];

export const MOCK_DOCUMENTS = [
  { id: 'DOC-001', name: 'MIDC Land Allotment Deed', type: 'PDF', size: '3.4 MB', status: 'verified', uploadedDate: '2026-02-15', pages: 18, category: 'Land & Property', verifiedBy: 'MIDC Revenue Cell' },
  { id: 'DOC-002', name: 'Detailed Project Report (DPR)', type: 'PDF', size: '14.2 MB', status: 'verified', uploadedDate: '2026-01-20', pages: 84, category: 'Project', verifiedBy: 'Industries Dept' },
  { id: 'DOC-003', name: 'Environmental Impact Assessment (EIA)', type: 'PDF', size: '22.8 MB', status: 'verified', uploadedDate: '2026-04-12', pages: 165, category: 'Environmental', verifiedBy: 'SEIAA Committee' },
  { id: 'DOC-004', name: 'MPCB Consent Form (CTE Application)', type: 'PDF', size: '4.8 MB', status: 'review', uploadedDate: '2026-07-01', pages: 32, category: 'Environmental', hasDiscrepancy: true },
  { id: 'DOC-005', name: 'Factory Blueprint & Layout Drawing', type: 'DWG/PDF', size: '18.5 MB', status: 'review', uploadedDate: '2026-07-15', pages: 28, category: 'Construction', hasDiscrepancy: true },
  { id: 'DOC-006', name: 'Hazardous Waste Management Scheme', type: 'PDF', size: '2.1 MB', status: 'missing', uploadedDate: null, pages: null, category: 'Safety', isCritical: true },
  { id: 'DOC-007', name: 'Fire Safety NOC Certificate', type: 'PDF', size: '1.9 MB', status: 'verified', uploadedDate: '2026-06-20', pages: 6, category: 'Safety', verifiedBy: 'State Fire Services' },
  { id: 'DOC-008', name: 'MSEDCL Power Load Sanction Letter', type: 'PDF', size: '1.1 MB', status: 'verified', uploadedDate: '2026-06-05', pages: 4, category: 'Utilities', verifiedBy: 'MSEDCL' },
];

export const MOCK_INSPECTIONS = [
  {
    id: 'INS-001',
    title: 'Joint Pre-Commissioning Safety & Eco Inspection',
    type: 'Multi-Department Joint Inspection',
    departments: ['DISH Maharashtra', 'MPCB Nagpur', 'Fire Services'],
    date: '2026-09-18',
    time: '10:30 AM',
    leadInspector: 'Er. Rajesh Shinde (DISH Joint Director)',
    status: 'scheduled',
    location: 'Plot No. C-45/1, MIDC Butibori Phase 2, Nagpur',
    isCombined: true,
    savedVisitsCount: 3,
    savedTravelDays: 4
  },
  {
    id: 'INS-002',
    title: 'Water Outlet & Effluent Treatment Verification',
    type: 'MPCB Special Inspection',
    departments: ['MPCB Regional Office'],
    date: '2026-08-10',
    time: '02:00 PM',
    leadInspector: 'Priya Bhosle (MPCB FO)',
    status: 'completed',
    location: 'Plot No. C-45/1, MIDC Butibori Phase 2',
    reportStatus: 'Passed with Recommendations'
  }
];

export const MOCK_INSPECTOR_ROUTE = {
  inspectorName: 'Er. Rajesh Shinde',
  designation: 'Joint Field Safety Inspector',
  date: '2026-09-18',
  totalUnits: 4,
  totalDistanceKm: 42.5,
  optimizedTimeHours: 5.2,
  mileageSavedPct: 34.8,
  stops: [
    { seq: 1, name: 'Depot / Regional HQ', location: 'MIDC Admin Building, Civil Lines Nagpur', arrival: '09:00 AM', status: 'origin' },
    { seq: 2, name: 'Maharashtra GreenChem (Red Unit)', location: 'Plot C-45/1 Butibori Phase 2', arrival: '09:45 AM', duration: '90 mins', type: 'Joint DISH + MPCB + Fire' },
    { seq: 3, name: 'Nagpur Auto Parts Ltd', location: 'Plot B-12 Butibori Phase 1', arrival: '11:45 AM', duration: '45 mins', type: 'DISH Safety Audit' },
    { seq: 4, name: 'Vidarbha Polymers Unit II', location: 'Plot D-08 Hingna MIDC', arrival: '02:00 PM', duration: '60 mins', type: 'MPCB Pollution Check' },
    { seq: 5, name: 'SunLight Pharma Ext', location: 'Plot A-99 Kalmeshwar MIDC', arrival: '03:45 PM', duration: '50 mins', type: 'Boiler Verification' }
  ]
};

export const MOCK_INCENTIVES = [
  {
    id: 'INC-001',
    scheme: 'PSI 2025 – Industrial Promotion Subsidy (IPS)',
    authority: 'Industries Dept., Govt. of Maharashtra',
    category: 'Capital Subsidy',
    matchPercentage: 96,
    potentialValue: '₹32.40 Crore',
    effortLevel: 'Low Effort',
    status: 'eligible',
    deadline: '2026-12-31',
    keyRequirement: 'Commitment to 400 local employees (Achieved)'
  },
  {
    id: 'INC-002',
    scheme: 'Vidarbha Regional Industrial Concession',
    authority: 'Maharashtra State Innovation Society',
    category: 'Regional Concession',
    matchPercentage: 92,
    potentialValue: '₹14.80 Crore',
    effortLevel: 'Medium Effort',
    status: 'eligible',
    deadline: '2026-10-31',
    keyRequirement: 'Plant setup in Vidarbha / D+ Zone District'
  },
  {
    id: 'INC-003',
    scheme: 'Power Tariff Rebate (₹1.00 / Unit for 5 Years)',
    authority: 'MSEDCL & Energy Dept',
    category: 'Utility Subsidy',
    matchPercentage: 88,
    potentialValue: '₹4.20 Crore / year',
    effortLevel: 'Low Effort',
    status: 'eligible',
    deadline: '2027-03-31',
    keyRequirement: 'Minimum 3.0 MVA Connected Load'
  },
  {
    id: 'INC-004',
    scheme: 'Green Industry Circular Economy Grant',
    authority: 'Environment & Climate Change Dept',
    category: 'Eco Grant',
    matchPercentage: 84,
    potentialValue: '₹2.50 Crore',
    effortLevel: 'Medium Effort',
    status: 'eligible',
    deadline: '2026-11-15',
    keyRequirement: 'Zero Liquid Discharge (ZLD) plant design'
  }
];

export const MOCK_POLICY_SCANNER = {
  activePolicy: 'Maharashtra Industries, Investment & Services Policy 2025',
  lastAmended: 'August 2026',
  simulations: [
    {
      id: 'SIM-001',
      changeName: 'Lowering Ultra-Mega Investment Threshold (₹50 Cr -> ₹40 Cr in Vidarbha)',
      oldRule: 'Investment >= ₹50 Cr in D+ Zone',
      newRule: 'Investment >= ₹40 Cr in D+ Zone',
      affectedUnitsCount: 247,
      totalCapitalUnlocked: '₹3,420 Crore',
      jobImpactEstimate: '38,500 Direct Jobs',
      topBeneficiaryDistricts: ['Nagpur (62)', 'Chandrapur (45)', 'Amravati (41)', 'Yavatmal (38)']
    }
  ]
};

export const MOCK_ANALYTICS = {
  approvalTrend: [
    { month: 'Jan', approved: 142, rejected: 12, pending: 45 },
    { month: 'Feb', approved: 168, rejected: 15, pending: 52 },
    { month: 'Mar', approved: 195, rejected: 18, pending: 60 },
    { month: 'Apr', approved: 220, rejected: 14, pending: 68 },
    { month: 'May', approved: 245, rejected: 20, pending: 74 },
    { month: 'Jun', approved: 280, rejected: 16, pending: 82 },
    { month: 'Jul', approved: 310, rejected: 22, pending: 91 },
    { month: 'Aug', approved: 340, rejected: 19, pending: 88 },
  ],
  districtPerformance: [
    { district: 'Pune', applications: 4820, avgDays: 22, slaCompliance: 92, bottleneckDept: 'MIDC Land' },
    { district: 'Nashik', applications: 2450, avgDays: 28, slaCompliance: 84, bottleneckDept: 'Town Planning' },
    { district: 'Nagpur', applications: 2180, avgDays: 26, slaCompliance: 88, bottleneckDept: 'MPCB Consent' },
    { district: 'Chhatrapati Sambhajinagar', applications: 1840, avgDays: 31, slaCompliance: 78, bottleneckDept: 'DISH Safety' },
    { district: 'Thane', applications: 3950, avgDays: 25, slaCompliance: 89, bottleneckDept: 'Fire NOC' },
    { district: 'Solapur', applications: 1240, avgDays: 34, slaCompliance: 72, bottleneckDept: 'MSEDCL Power' }
  ],
  stateSummary: {
    totalProjects: 16480,
    totalInvestmentCr: 248500,
    totalEmployment: 924000,
    avgApprovalDays: 26.4, // Down from 58 days on legacy single-window portal
    slaCompliance: 88.4,
    totalIncentivesDisbursedCr: 14200
  }
};

export const MOCK_NOTIFICATIONS = [
  { id: 'N001', type: 'urgent', title: 'MPCB Pre-Validation Alert', description: 'Cross-document investment mismatch detected (DPR ₹180 Cr vs MPCB Form ₹175 Cr). Fix before submission.', time: '10 mins ago', read: false },
  { id: 'N002', type: 'info', title: 'Joint Inspection Scheduled', description: 'Multi-dept joint inspection (DISH + MPCB + Fire) fixed for 18 Sep 2026 at 10:30 AM.', time: '2 hours ago', read: false },
  { id: 'N003', type: 'success', title: 'SEIAA Environmental Clearance Issued', description: 'State Environment Authority issued EC Order No. SEIAA-EC-0004921.', time: '1 day ago', read: true },
  { id: 'N004', type: 'warning', title: 'RTS Statutory Deadline Alert', description: 'Consent to Establish (CTE) SLA deadline is 12 Sep 2026. RTS Tier-1 auto-escalation active.', time: '2 days ago', read: true },
];

export const MOCK_GUIDED_STEPS = [
  { id: 1, stage: 'Stage 1', title: 'Digital Twin Onboarding', path: '/projects', role: 'entrepreneur', desc: 'Create persistent Industrial Digital Twin' },
  { id: 2, stage: 'Stage 2', title: 'AI Approval Graph', path: '/approval-navigator', role: 'entrepreneur', desc: 'Auto-discover 31 approvals & Critical Path' },
  { id: 3, stage: 'Stage 3', title: 'Document Intelligence', path: '/document-vault', role: 'entrepreneur', desc: 'Run OCR pre-validation & query prediction' },
  { id: 4, stage: 'Stage 4', title: 'Scrutiny & RTS Timers', path: '/officer', role: 'officer', desc: 'Government review queue & RTS 2015 SLA timers' },
  { id: 5, stage: 'Stage 5', title: 'Joint Field Inspection', path: '/inspections', role: 'inspector', desc: 'Combined visits & VRP route optimization' },
  { id: 6, stage: 'Stage 6', title: 'Incentives & What-If', path: '/incentives', role: 'entrepreneur', desc: 'Subsidies matching & expansion simulator' },
  { id: 7, stage: 'Stage 7', title: 'Command Center & Policy', path: '/policy', role: 'policy', desc: 'State bottleneck intelligence & GR scanner' }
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
    { name: 'A. Thorat', assigned: 19, completed: 11, overdue: 3 }
  ]
};

