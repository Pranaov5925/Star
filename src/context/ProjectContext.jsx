import React, { createContext, useContext, useState, useEffect } from 'react';

/* ============================================================
   ORGANIZATIONS MASTER DATA
   ============================================================ */
export const INITIAL_ORGANIZATIONS = [
  {
    id: 'org-1',
    name: 'GreenChem Industries Pvt Ltd',
    division: 'Nagpur Manufacturing Division',
    cin: 'U24100MH2018PTC312489',
    gstin: '27AABCG1234F1Z5',
    sector: 'Specialty Chemicals & Agro-Inputs'
  },
  {
    id: 'org-2',
    name: 'Sahyadri Energy Solutions Ltd',
    division: 'Pune Clean Mobility Division',
    cin: 'U31909MH2020PLC345912',
    gstin: '27AASCS9876E1Z2',
    sector: 'Electric Vehicles & Clean Energy Systems'
  },
  {
    id: 'org-3',
    name: 'Marathwada Bio-Refineries Corp',
    division: 'Chhatrapati Sambhajinagar Unit',
    cin: 'U15400MH2019PTC329871',
    gstin: '27AABCM5678D1Z9',
    sector: 'Bio-Fuels & Agro-Processing'
  }
];

/* ============================================================
   PROJECTS MASTER DATA (HIERARCHICALLY LINKED BY orgId)
   ============================================================ */
export const INITIAL_PROJECTS = [
  // --- Projects owned by GreenChem (org-1) ---
  {
    id: 'proj-greenchem-1',
    orgId: 'org-1',
    name: 'GreenChem Chemical Plant (Phase 1)',
    location: 'Plot C-14, Butibori Industrial Zone, Nagpur MIDC',
    district: 'Nagpur',
    sector: 'Specialty Chemicals (Red Category ZLD)',
    investment: '₹85.00 Cr',
    landSize: '12.5 Acres',
    status: 'in-progress',
    health: 92,
    stage: 'Stage 4: Environment & Fire',
    stageNumber: 4,
    approvalsCompleted: 5,
    totalApprovals: 14,
    pendingActions: 1,
    urgentQuery: 'MPCB CTE • 4 Days to SLA Limit',
    upcomingInspection: {
      date: '18 Sep 2026',
      title: 'Joint Field Safety & Environmental Audit',
      dept: 'MPCB & DISH Joint Site Audit'
    },
    rtsSlaCompliance: '100% On-Time',
    complianceScore: 88,
    documentsCount: 18,
    activeClearances: [
      {
        id: 'CLR-MPCB-08491',
        code: 'CTE-RED-084',
        name: 'Consent to Establish (CTE - Red Category Zero Liquid Discharge)',
        dept: 'MPCB Nagpur Regional Office',
        officer: 'Shri S. Patil (Sub-Regional Officer)',
        status: 'query',
        slaRemaining: '4 Days Remaining',
        statutorySla: 45,
        urgency: 'high',
        note: 'Query raised regarding RO permeate mass balance. Revised P&ID uploaded to vault.'
      },
      {
        id: 'CLR-DISH-09142',
        code: 'DISH-BP-091',
        name: 'DISH Factory Building Plan & Structural Safety Sanction',
        dept: 'Directorate of Industrial Safety & Health',
        officer: 'Er. Rajesh Shinde (Joint Director DISH)',
        status: 'review',
        slaRemaining: '14 Days Remaining',
        statutorySla: 30,
        urgency: 'normal',
        note: 'Structural engineer verification passed. Scrutiny report pending digital signature.'
      }
    ],
    lifecycleStages: [
      { id: 1, name: 'Planning & DPR', status: 'completed', approvals: ['MIDC Land In-Principle', 'Project Feasibility'] },
      { id: 2, name: 'Land Allotment', status: 'completed', approvals: ['MIDC Plot Possession', '95-Year Lease Deed'] },
      { id: 3, name: 'Pre-Construction', status: 'completed', approvals: ['Topographic Survey', 'Soil Investigation'] },
      { id: 4, name: 'Environment & Fire', status: 'active', approvals: ['MPCB CTE (ZLD)', 'Provisional Fire NOC'] },
      { id: 5, name: 'Factory Sanction', status: 'pending', approvals: ['DISH Building Plan', 'Structural Safety'] },
      { id: 6, name: 'Joint Inspection', status: 'pending', approvals: ['MPCB & DISH Audit', 'Hydrant Pressure Test'] },
      { id: 7, name: 'Power Charging', status: 'pending', approvals: ['MSEDCL 33kV Feeder', 'Transformer Safety'] },
      { id: 8, name: 'Commercial Ops', status: 'pending', approvals: ['Consent to Operate (CTO)', 'Form 4 License'] },
      { id: 9, name: 'PSI 2024 Incentives', status: 'pending', approvals: ['Stamp Duty Refund', 'Power Rebate Claim'] }
    ],
    recentActivities: [
      { id: 'act-1', title: 'Query Clarification Submitted', desc: 'RO permeate mass balance schematic uploaded to MPCB CTE dossier.', time: '2 hours ago', type: 'upload', badge: 'MPCB' },
      { id: 'act-2', title: 'Provisional Fire NOC Issued', desc: 'Directorate of Maharashtra Fire Services approved safety certificate #P-849.', time: 'Yesterday', type: 'success', badge: 'MFES' },
      { id: 'act-3', title: '33kV Feeder Charging Sanctioned', desc: 'MSEDCL technical committee completed dedicated HT bay charging feasibility.', time: '3 days ago', type: 'info', badge: 'MSEDCL' },
      { id: 'act-4', title: 'Joint Field Inspection Scheduled', desc: 'Combined MPCB and DISH site audit confirmed for Plot C-14, Butibori Phase II.', time: '5 days ago', type: 'calendar', badge: 'DISH / MPCB' }
    ],
    aiInsights: [
      { type: 'action', text: 'Upload Chartered Engineer Structural Certificate to avoid DISH scrutiny delays.', sub: 'Required to clear prerequisite for Stage 5 Factory Plan Sanction.', action: 'Open Vault' },
      { type: 'info', text: 'Project is progressing 12% faster than regional MIDC Butibori benchmark.', sub: 'Estimated Commercial Operations Date (COD): 15 Dec 2026.', confidence: 94 },
      { type: 'suggestion', text: 'PSI 2024 Power Tariff Subsidy claim can be pre-filled now.', sub: 'Eligible for Group D+ industrial incentives based on plant location.', action: 'Explore PSI' }
    ]
  },
  {
    id: 'proj-greenchem-2',
    orgId: 'org-1',
    name: 'GreenChem Specialty Polymers Unit',
    location: 'Plot K-9, Tarapur MIDC, Palghar District',
    district: 'Palghar',
    sector: 'Polymers & Organic Synthesis (Orange Category)',
    investment: '₹42.00 Cr',
    landSize: '6.5 Acres',
    status: 'review',
    health: 95,
    stage: 'Stage 6: Joint Inspection',
    stageNumber: 6,
    approvalsCompleted: 9,
    totalApprovals: 12,
    pendingActions: 0,
    urgentQuery: 'All Scrutiny Queries Resolved',
    upcomingInspection: {
      date: '24 Sep 2026',
      title: 'Boiler & Pressure Vessel Hydro-Test',
      dept: 'Directorate of Steam Boilers'
    },
    rtsSlaCompliance: '96% On-Time',
    complianceScore: 92,
    documentsCount: 15,
    activeClearances: [
      {
        id: 'CLR-BLR-02194',
        code: 'BLR-REG-021',
        name: 'Boiler Registration & Pressure Vessel Safety Certificate',
        dept: 'Directorate of Steam Boilers, Thane Division',
        officer: 'Shri A. K. Deshpande (Inspector of Boilers)',
        status: 'review',
        slaRemaining: '8 Days Remaining',
        statutorySla: 21,
        urgency: 'normal',
        note: 'Steam piping isometric drawings verified. Awaiting on-site hydrostatic witness test.'
      }
    ],
    lifecycleStages: [
      { id: 1, name: 'Planning & DPR', status: 'completed', approvals: ['MIDC Land Possession', 'Water Allocation'] },
      { id: 2, name: 'Land Allotment', status: 'completed', approvals: ['7/12 Mutation', 'Zoning Sanction'] },
      { id: 3, name: 'Pre-Construction', status: 'completed', approvals: ['Architectural Drawing', 'Structural Sign-off'] },
      { id: 4, name: 'Environment & Fire', status: 'completed', approvals: ['MPCB CTE Issued', 'Fire NOC Received'] },
      { id: 5, name: 'Factory Sanction', status: 'completed', approvals: ['DISH Factory Plan Approved'] },
      { id: 6, name: 'Joint Inspection', status: 'active', approvals: ['Boiler Hydro-Test', 'Effluent Line Audit'] },
      { id: 7, name: 'Power Charging', status: 'pending', approvals: ['11kV Transformer Sanction'] },
      { id: 8, name: 'Commercial Ops', status: 'pending', approvals: ['Consent to Operate (CTO)'] },
      { id: 9, name: 'PSI 2024 Incentives', status: 'pending', approvals: ['Capital Subsidy Claim'] }
    ],
    recentActivities: [
      { id: 'act-21', title: 'Boiler Inspection Date Confirmed', desc: 'Directorate of Boilers scheduled pressure test for 24 Sep.', time: '1 day ago', type: 'calendar', badge: 'BOILERS' },
      { id: 'act-22', title: 'DISH Plan Approved', desc: 'Factory safety license cleared with zero objections.', time: '4 days ago', type: 'success', badge: 'DISH' }
    ],
    aiInsights: [
      { type: 'info', text: 'Tarapur unit is on schedule for pre-Diwali commercial commissioning.', sub: 'All environmental clearances secured 6 days ahead of RTS statutory limit.', confidence: 96 },
      { type: 'suggestion', text: 'Pre-fill Form 4 Factory Operating License dossier.', sub: 'Allows instantaneous commercial rollout once boiler hydro-test passes.', action: 'Pre-fill Form 4' }
    ]
  },

  // --- Projects owned by Sahyadri Energy (org-2) ---
  {
    id: 'proj-sahyadri-1',
    orgId: 'org-2',
    name: 'Sahyadri Advanced Battery Gigafactory',
    location: 'Plot E-22, MIDC Chakan Phase II, Pune',
    district: 'Pune',
    sector: 'Electric Vehicles & Lithium-Ion Cells (Mega Project)',
    investment: '₹1,250.00 Cr',
    landSize: '50.0 Acres',
    status: 'in-progress',
    health: 96,
    stage: 'Stage 5: Factory Sanction',
    stageNumber: 5,
    approvalsCompleted: 11,
    totalApprovals: 16,
    pendingActions: 1,
    urgentQuery: 'DISH Factory Plan • Scrutiny Desk Signing',
    upcomingInspection: {
      date: '22 Sep 2026',
      title: 'High-Voltage Cleanroom Safety Audit',
      dept: 'DISH & Electrical Inspectorate'
    },
    rtsSlaCompliance: '100% On-Time',
    complianceScore: 94,
    documentsCount: 24,
    activeClearances: [
      {
        id: 'CLR-DISH-CHAKAN',
        code: 'DISH-BP-104',
        name: 'Automated Battery Pack Cleanroom & Hazardous Dry Room Sanction',
        dept: 'DISH Pune Division (Chakan Sub-Office)',
        officer: 'Er. V. M. Bhosale (Deputy Director DISH)',
        status: 'review',
        slaRemaining: '6 Days Remaining',
        statutorySla: 30,
        urgency: 'normal',
        note: 'HVAC humidity controls and nitrogen inerting systems certified by Chartered Safety Assessor.'
      },
      {
        id: 'CLR-PWR-132KV',
        code: 'MSETCL-EHV-02',
        name: '132kV Extra High Voltage Dedicated Substation Charging Permit',
        dept: 'Maharashtra State Electricity Transmission Co. (MSETCL)',
        officer: 'Chief Engineer (EHV Projects, Pune)',
        status: 'pending',
        slaRemaining: '18 Days Remaining',
        statutorySla: 45,
        urgency: 'normal',
        note: 'Tower line stringing complete. Bay equipment relay testing in progress.'
      }
    ],
    lifecycleStages: [
      { id: 1, name: 'Planning & DPR', status: 'completed', approvals: ['State High Power Committee Clearance', 'Mega Project MoA'] },
      { id: 2, name: 'Land Allotment', status: 'completed', approvals: ['50-Acre MIDC Chakan Possession', 'Registered Lease Deed'] },
      { id: 3, name: 'Pre-Construction', status: 'completed', approvals: ['Environmental Clearance (SEIAA)', 'Geotechnical Sign-off'] },
      { id: 4, name: 'Environment & Fire', status: 'completed', approvals: ['MPCB CTE (Red Category Cell)', 'Fire Services Master NOC'] },
      { id: 5, name: 'Factory Sanction', status: 'active', approvals: ['Cleanroom DISH Sanction', 'Automated Egress Plan'] },
      { id: 6, name: 'Joint Inspection', status: 'pending', approvals: ['Multi-Agency Gigafactory Audit'] },
      { id: 7, name: 'Power Charging', status: 'pending', approvals: ['132kV Substation Energization'] },
      { id: 8, name: 'Commercial Ops', status: 'pending', approvals: ['Consent to Operate (CTO)', 'Form 4 Operating License'] },
      { id: 9, name: 'PSI 2024 Incentives', status: 'pending', approvals: ['Customs Duty Waiver', 'Mega Capital Subsidy'] }
    ],
    recentActivities: [
      { id: 'act-31', title: '132kV Bay Relay Calibration Complete', desc: 'MSETCL engineers completed numerical relay protection tests.', time: '3 hours ago', type: 'info', badge: 'MSETCL' },
      { id: 'act-32', title: 'State Cabinet Mega Project Sanction', desc: 'Government of Maharashtra confirmed Ultra-Mega Industrial status.', time: '2 days ago', type: 'success', badge: 'INDUSTRIES' }
    ],
    aiInsights: [
      { type: 'info', text: 'Qualifies for 100% Industrial Stamp Duty Exemption under Maharashtra EV Policy 2025.', sub: 'Estimated upfront fiscal savings: ₹3.75 Cr.', action: 'Claim Exemption' },
      { type: 'action', text: 'Schedule 132kV Substation pre-charging dry run before final energization.', sub: 'Prevents MERC grid synchronization delays.', action: 'View Power Plan' }
    ]
  },
  {
    id: 'proj-sahyadri-2',
    orgId: 'org-2',
    name: 'Sahyadri Solar PV Cell Fabrication Facility',
    location: 'Plot D-4, MIDC Kurkumbh, Pune District',
    district: 'Pune',
    sector: 'Solar Photovoltaic & Semi-Conductor Fabrication',
    investment: '₹310.00 Cr',
    landSize: '20.0 Acres',
    status: 'review',
    health: 90,
    stage: 'Stage 2: Land Allotment',
    stageNumber: 2,
    approvalsCompleted: 3,
    totalApprovals: 10,
    pendingActions: 0,
    urgentQuery: 'Plot Demarcation Sign-Off Pending',
    upcomingInspection: {
      date: '15 Oct 2026',
      title: 'MIDC Boundary Demarcation & Survey',
      dept: 'MIDC Engineering Division Kurkumbh'
    },
    rtsSlaCompliance: '100% On-Time',
    complianceScore: 86,
    documentsCount: 11,
    activeClearances: [
      {
        id: 'CLR-LND-KURKUMBH',
        code: 'MIDC-LD-008',
        name: 'MIDC Final Plot Allotment Order & Joint Measurement',
        dept: 'MIDC Regional Office Pune',
        officer: 'Smt. Anjali Deshmukh (Area Manager MIDC)',
        status: 'review',
        slaRemaining: '5 Days Remaining',
        statutorySla: 15,
        urgency: 'normal',
        note: 'Cadastral map digitized. Physical peg-marking scheduled with MIDC surveyor.'
      }
    ],
    lifecycleStages: [
      { id: 1, name: 'Planning & DPR', status: 'completed', approvals: ['Solar Park In-Principle Approval', 'Water Feasibility'] },
      { id: 2, name: 'Land Allotment', status: 'active', approvals: ['Plot Allotment Order', 'Possession Certificate'] },
      { id: 3, name: 'Pre-Construction', status: 'pending', approvals: ['Topographic Survey', 'Soil Load Testing'] },
      { id: 4, name: 'Environment & Fire', status: 'pending', approvals: ['MPCB CTE (Solar Cell)', 'Provisional Fire NOC'] },
      { id: 5, name: 'Factory Sanction', status: 'pending', approvals: ['Cleanroom Plan Sanction'] },
      { id: 6, name: 'Joint Inspection', status: 'pending', approvals: ['Site Scrutiny'] },
      { id: 7, name: 'Power Charging', status: 'pending', approvals: ['Dedicated Solar Grid Infeed'] },
      { id: 8, name: 'Commercial Ops', status: 'pending', approvals: ['Consent to Operate'] },
      { id: 9, name: 'PSI 2024 Incentives', status: 'pending', approvals: ['Green Energy Incentive'] }
    ],
    recentActivities: [
      { id: 'act-41', title: 'Water Connection Sanctioned', desc: 'MIDC Kurkumbh allocated 2.5 MLD industrial water quota.', time: '2 days ago', type: 'success', badge: 'MIDC WATER' }
    ],
    aiInsights: [
      { type: 'suggestion', text: 'Pre-apply for MPCB Consent to Establish (CTE) in parallel with land possession.', sub: 'Saves 35 statutory working days under single-window routing.', action: 'Initiate CTE' }
    ]
  },

  // --- Projects owned by Marathwada Bio-Refineries (org-3) ---
  {
    id: 'proj-marathwada-1',
    orgId: 'org-3',
    name: 'Marathwada Agro-Biotech Processing Hub',
    location: 'Sector 8, Shendra DMIC Smart City, Chhatrapati Sambhajinagar',
    district: 'Chhatrapati Sambhajinagar',
    sector: 'Agro-Biotech & Cold Storage (Orange Category)',
    investment: '₹34.50 Cr',
    landSize: '8.0 Acres',
    status: 'review',
    health: 84,
    stage: 'Stage 2: Land Allotment',
    stageNumber: 2,
    approvalsCompleted: 4,
    totalApprovals: 10,
    pendingActions: 2,
    urgentQuery: 'DMIC Ground Rent Assessment Dispute',
    upcomingInspection: {
      date: '28 Sep 2026',
      title: 'Shendra Industrial Master Plan Scrutiny',
      dept: 'AURIC (DMIC) Town Planning'
    },
    rtsSlaCompliance: '92% On-Time',
    complianceScore: 80,
    documentsCount: 12,
    activeClearances: [
      {
        id: 'CLR-AURIC-04',
        code: 'AURIC-TP-04',
        name: 'AURIC Smart City Master Plan Conformity Certificate',
        dept: 'Aurangabad Industrial City (AURIC) Authority',
        officer: 'Shri R. N. Mane (Chief Town Planner)',
        status: 'query',
        slaRemaining: '3 Days Remaining',
        statutorySla: 21,
        urgency: 'high',
        note: 'Clarification requested regarding cold storage loading bay turning radius. Updated layout submitted.'
      }
    ],
    lifecycleStages: [
      { id: 1, name: 'Planning & DPR', status: 'completed', approvals: ['DPR Clearance', 'Agro-Export Feasibility'] },
      { id: 2, name: 'Land Allotment', status: 'active', approvals: ['AURIC Smart City Plot Lease', 'Zoning Clearance'] },
      { id: 3, name: 'Pre-Construction', status: 'pending', approvals: ['Cold Store Structural Sanction'] },
      { id: 4, name: 'Environment & Fire', status: 'pending', approvals: ['MPCB CTE (Orange)', 'Fire NOC'] },
      { id: 5, name: 'Factory Sanction', status: 'pending', approvals: ['Food Safety FSSAI Approval', 'DISH Plan'] },
      { id: 6, name: 'Joint Inspection', status: 'pending', approvals: ['Joint Cold Chain Audit'] },
      { id: 7, name: 'Power Charging', status: 'pending', approvals: ['33kV Solar Hybrid Feeder'] },
      { id: 8, name: 'Commercial Ops', status: 'pending', approvals: ['Consent to Operate (CTO)'] },
      { id: 9, name: 'PSI 2024 Incentives', status: 'pending', approvals: ['MOFPI Cold Chain Grant'] }
    ],
    recentActivities: [
      { id: 'act-51', title: 'AURIC Query Submitted', desc: 'Loading dock turning radius drawing uploaded to DMIC portal.', time: '4 hours ago', type: 'upload', badge: 'AURIC' },
      { id: 'act-52', title: 'FSSAI Central Licence Pre-Screening', desc: 'FSSAI verified product specification dossiers.', time: '3 days ago', type: 'info', badge: 'FSSAI' }
    ],
    aiInsights: [
      { type: 'action', text: 'Resolve AURIC loading bay query within 72 hours to prevent statutory penalty.', sub: 'Turnaround deadline protected under Maharashtra RTS Act.', action: 'Open Query' },
      { type: 'info', text: 'Eligible for 50% Capital Grant under Pradhan Mantri Kisan SAMPADA Yojana.', sub: 'Maximum allowable grant: ₹10.00 Cr.', action: 'View Grant' }
    ]
  },
  {
    id: 'proj-marathwada-2',
    orgId: 'org-3',
    name: 'Marathwada Bio-Ethanol Distillation Complex',
    location: 'Plot M-18, MIDC Waluj Industrial Area, Sambhajinagar',
    district: 'Chhatrapati Sambhajinagar',
    sector: '1G/2G Bio-Ethanol (Green Fuel & Zero Carbon)',
    investment: '₹65.00 Cr',
    landSize: '14.0 Acres',
    status: 'in-progress',
    health: 88,
    stage: 'Stage 3: Pre-Construction',
    stageNumber: 3,
    approvalsCompleted: 6,
    totalApprovals: 12,
    pendingActions: 0,
    urgentQuery: 'All Pre-Construction Approvals Active',
    upcomingInspection: {
      date: '08 Oct 2026',
      title: 'Distillation Column Foundation Inspection',
      dept: 'DISH & Town Planning'
    },
    rtsSlaCompliance: '98% On-Time',
    complianceScore: 85,
    documentsCount: 16,
    activeClearances: [
      {
        id: 'CLR-PESO-ETHANOL',
        code: 'PESO-ST-09',
        name: 'PESO Bulk Flammable Liquid Storage License',
        dept: 'Petroleum & Explosives Safety Organization (PESO)',
        officer: 'Joint Chief Controller of Explosives, West Circle',
        status: 'review',
        slaRemaining: '12 Days Remaining',
        statutorySla: 45,
        urgency: 'normal',
        note: 'Flameproof electrical installation drawings and safety distance matrix submitted.'
      }
    ],
    lifecycleStages: [
      { id: 1, name: 'Planning & DPR', status: 'completed', approvals: ['Sugar Mill By-product Tie-up', 'Ethanol DPR'] },
      { id: 2, name: 'Land Allotment', status: 'completed', approvals: ['Waluj Plot Lease', 'Possession Certificate'] },
      { id: 3, name: 'Pre-Construction', status: 'active', approvals: ['Civil Foundations Sanction', 'PESO Clearance'] },
      { id: 4, name: 'Environment & Fire', status: 'pending', approvals: ['MPCB CTE (Distillery)', 'Fire NOC'] },
      { id: 5, name: 'Factory Sanction', status: 'pending', approvals: ['DISH Boiler & Column Sanction'] },
      { id: 6, name: 'Joint Inspection', status: 'pending', approvals: ['Joint Hazardous Area Audit'] },
      { id: 7, name: 'Power Charging', status: 'pending', approvals: ['Co-gen Grid Synchronization'] },
      { id: 8, name: 'Commercial Ops', status: 'pending', approvals: ['Excise License', 'CTO'] },
      { id: 9, name: 'PSI 2024 Incentives', status: 'pending', approvals: ['Ethanol Blending Subsidy'] }
    ],
    recentActivities: [
      { id: 'act-61', title: 'PESO Initial Scrutiny Passed', desc: 'Technical vetting completed by Petroleum Safety inspectors.', time: '1 day ago', type: 'success', badge: 'PESO' }
    ],
    aiInsights: [
      { type: 'info', text: 'OMC (BPCL/HPCL/IOCL) long-term ethanol off-take agreement pre-approved.', sub: 'Guaranteed 10-year procurement rate under National Biofuel Policy.', confidence: 98 }
    ]
  }
];

/* ============================================================
   PROJECT CONTEXT & CUSTOM HOOK
   ============================================================ */
const ProjectContext = createContext();

export function ProjectProvider({ children }) {
  const [organizations, setOrganizations] = useState(() => {
    const saved = localStorage.getItem('udyam-organizations');
    return saved ? JSON.parse(saved) : INITIAL_ORGANIZATIONS;
  });

  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('udyam-projects');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  // Selected organization state
  const [selectedOrg, setSelectedOrgState] = useState(() => {
    const savedOrgId = localStorage.getItem('udyam-active-org-id');
    const found = INITIAL_ORGANIZATIONS.find((o) => o.id === savedOrgId);
    return found || INITIAL_ORGANIZATIONS[0];
  });

  // Available projects owned by the currently selected organization
  const availableProjects = projects.filter((p) => p.orgId === selectedOrg.id);

  // Active project state
  const [activeProject, setActiveProjectState] = useState(() => {
    const savedProjId = localStorage.getItem('udyam-active-proj-id');
    const initialAvailable = INITIAL_PROJECTS.filter((p) => p.orgId === selectedOrg.id);
    const found = initialAvailable.find((p) => p.id === savedProjId);
    return found || initialAvailable[0] || INITIAL_PROJECTS[0];
  });

  // Keep localStorage updated
  useEffect(() => {
    localStorage.setItem('udyam-active-org-id', selectedOrg.id);
  }, [selectedOrg]);

  useEffect(() => {
    if (activeProject) {
      localStorage.setItem('udyam-active-proj-id', activeProject.id);
    }
  }, [activeProject]);

  /**
   * Set selected organization:
   * 1. Updates selectedOrg
   * 2. Automatically resets activeProject to the first valid project of that organization
   */
  const setSelectedOrg = (orgOrId) => {
    const org = typeof orgOrId === 'string'
      ? organizations.find((o) => o.id === orgOrId)
      : orgOrId;

    if (!org) return;

    setSelectedOrgState(org);

    // Compute new organization's projects
    const orgProjects = projects.filter((p) => p.orgId === org.id);
    if (orgProjects.length > 0) {
      setActiveProjectState(orgProjects[0]);
    }
  };

  /**
   * Set active project:
   * Ensures the project belongs to the current organization (or synchronizes organization)
   */
  const setActiveProject = (projOrId) => {
    const proj = typeof projOrId === 'string'
      ? projects.find((p) => p.id === projOrId)
      : projOrId;

    if (!proj) return;

    // If the project belongs to another organization, switch organization too
    if (proj.orgId !== selectedOrg.id) {
      const parentOrg = organizations.find((o) => o.id === proj.orgId);
      if (parentOrg) {
        setSelectedOrgState(parentOrg);
      }
    }

    setActiveProjectState(proj);
  };

  /**
   * Add a new project under the selected organization
   */
  const addProject = (newProjectData) => {
    const newProject = {
      ...newProjectData,
      id: newProjectData.id || `proj-${Date.now()}`,
      orgId: newProjectData.orgId || selectedOrg.id,
      status: newProjectData.status || 'in-progress',
      health: newProjectData.health || 100,
      approvalsCompleted: newProjectData.approvalsCompleted || 0,
      totalApprovals: newProjectData.totalApprovals || 12,
      pendingActions: 0,
      urgentQuery: 'All Clear',
      upcomingInspection: { date: 'TBD', title: 'Initial Site Survey', dept: 'MIDC' },
      rtsSlaCompliance: '100% On-Time',
      complianceScore: 100,
      documentsCount: 0,
      activeClearances: [],
      lifecycleStages: [
        { id: 1, name: 'Planning & DPR', status: 'active', approvals: ['DPR Registration'] },
        { id: 2, name: 'Land Allotment', status: 'pending', approvals: ['MIDC Application'] },
        { id: 3, name: 'Pre-Construction', status: 'pending', approvals: ['Survey'] },
        { id: 4, name: 'Environment & Fire', status: 'pending', approvals: ['MPCB CTE', 'Fire NOC'] },
        { id: 5, name: 'Factory Sanction', status: 'pending', approvals: ['DISH Plan'] },
        { id: 6, name: 'Joint Inspection', status: 'pending', approvals: ['Field Audit'] },
        { id: 7, name: 'Power Charging', status: 'pending', approvals: ['Feeder Sanction'] },
        { id: 8, name: 'Commercial Ops', status: 'pending', approvals: ['Consent to Operate'] },
        { id: 9, name: 'PSI 2024 Incentives', status: 'pending', approvals: ['Incentive Claim'] }
      ],
      recentActivities: [
        { id: `act-${Date.now()}`, title: 'Project Created', desc: 'Initiated statutory clearance registration on MAITRI 2.0+ platform.', time: 'Just now', type: 'info', badge: 'PORTAL' }
      ],
      aiInsights: [
        { type: 'suggestion', text: 'Complete Industrial DPR to fast-track in-principle approval.', sub: 'Upload required documents in Document Vault.', action: 'Open Vault' }
      ]
    };

    const updatedProjects = [newProject, ...projects];
    setProjects(updatedProjects);
    localStorage.setItem('udyam-projects', JSON.stringify(updatedProjects));
    setActiveProjectState(newProject);
    return newProject;
  };

  /**
   * Cross-department approval & sanction synchronization
   */
  const updateClearanceStatus = (clearanceId, newStatus, remarks = '') => {
    if (!activeProject) return;

    const isApproval = newStatus === 'approved';
    const updatedClearances = (activeProject.activeClearances || []).map((clr) => {
      if (clr.id === clearanceId || clr.id.includes(clearanceId) || clearanceId.includes(clr.id)) {
        return {
          ...clr,
          status: newStatus,
          slaRemaining: isApproval ? 'Sanction Issued' : clr.slaRemaining,
          note: remarks || clr.note
        };
      }
      return clr;
    });

    const updatedStages = (activeProject.lifecycleStages || []).map((stg) => {
      if (isApproval && stg.id === 4) {
        return { ...stg, status: 'completed' };
      }
      if (isApproval && stg.id === 5) {
        return { ...stg, status: 'active' };
      }
      return stg;
    });

    const newActivity = {
      id: `act-${Date.now()}`,
      title: isApproval ? 'Statutory Sanction Issued' : 'Scrutiny Query Raised',
      desc: isApproval
        ? `MPCB Consent to Establish approved with digital signature (DSC SHA-256). Structural sanctions (DISH) unblocked.`
        : `Formal query issued: ${remarks || 'Clarification required on technical parameters.'}`,
      time: 'Just now',
      type: isApproval ? 'success' : 'upload',
      badge: isApproval ? 'MPCB' : 'DISH'
    };

    const updatedProject = {
      ...activeProject,
      activeClearances: updatedClearances,
      lifecycleStages: updatedStages,
      approvalsCompleted: isApproval ? Math.min(activeProject.totalApprovals, activeProject.approvalsCompleted + 1) : activeProject.approvalsCompleted,
      pendingActions: isApproval ? Math.max(0, activeProject.pendingActions - 1) : 1,
      urgentQuery: isApproval ? 'All Clearances On Track' : 'Scrutiny Query Pending Response',
      recentActivities: [newActivity, ...(activeProject.recentActivities || [])]
    };

    const updatedProjects = projects.map(p => p.id === activeProject.id ? updatedProject : p);
    setProjects(updatedProjects);
    setActiveProjectState(updatedProject);
    localStorage.setItem('udyam-projects', JSON.stringify(updatedProjects));
  };

  /**
   * Entrepreneur resolves query by uploading document
   */
  const resolveClearanceQuery = (clearanceId, docName = 'RO Permeate P&ID Mass Balance') => {
    if (!activeProject) return;

    const updatedClearances = (activeProject.activeClearances || []).map((clr) => {
      if (clr.id === clearanceId || clr.id.includes(clearanceId) || clearanceId.includes(clr.id)) {
        return {
          ...clr,
          status: 'review',
          slaRemaining: '4 Days (Resumed)',
          note: `Clarification document "${docName}" submitted by applicant. Ready for officer checklist review.`
        };
      }
      return clr;
    });

    const newActivity = {
      id: `act-${Date.now()}`,
      title: 'Query Clarification Submitted',
      desc: `Uploaded ${docName} to MPCB dossier. Statutory scrutiny clock resumed under RTS Act 2015.`,
      time: 'Just now',
      type: 'upload',
      badge: 'MPCB'
    };

    const updatedProject = {
      ...activeProject,
      activeClearances: updatedClearances,
      pendingActions: 0,
      urgentQuery: 'Query Response Submitted — Awaiting Desk Verification',
      recentActivities: [newActivity, ...(activeProject.recentActivities || [])]
    };

    const updatedProjects = projects.map(p => p.id === activeProject.id ? updatedProject : p);
    setProjects(updatedProjects);
    setActiveProjectState(updatedProject);
    localStorage.setItem('udyam-projects', JSON.stringify(updatedProjects));
  };

  return (
    <ProjectContext.Provider
      value={{
        organizations,
        selectedOrg,
        setSelectedOrg,
        projects,
        availableProjects,
        activeProject,
        setActiveProject,
        addProject,
        updateClearanceStatus,
        resolveClearanceQuery
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
}

export function useProject() {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
}
