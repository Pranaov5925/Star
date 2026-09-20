import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ClipboardList,
  ClipboardCheck,
  Clock,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  FileText,
  Search,
  Filter,
  Eye,
  Check,
  X,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  UserCheck,
  Calendar,
  LayoutGrid,
  List,
  UploadCloud,
  Layers,
  Building2,
  ChevronRight,
  Send,
  AlertCircle,
  Award,
  Zap
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHero from '../../components/layout/PageHero';
import StatusChip from '../../components/ui/StatusChip';
import EnterpriseTable from '../../components/ui/EnterpriseTable';
import Modal from '../../components/ui/Modal';
import RightContextDrawer from '../../components/ui/RightContextDrawer';
import QueryActionModal from '../../components/ui/QueryActionModal';
import ApplicationStatusDonut from '../../components/ui/ApplicationStatusDonut';
import SLAGaugeChart from '../../components/ui/SLAGaugeChart';
import OfficerScrutinyChecklistModal from '../../components/ui/OfficerScrutinyChecklistModal';
import StatutoryCertificateModal from '../../components/ui/StatutoryCertificateModal';
import { useProject } from '../../context/ProjectContext';

const OFFICER_QUEUE = [
  {
    id: 'APP-MPCB-08491',
    applicant: 'Vikram Joshi (Director)',
    org: 'GreenChem Industries Pvt Ltd',
    project: 'GreenChem Chemical Plant (Nagpur MIDC)',
    approvalType: 'Consent to Establish (CTE - Red Category ZLD)',
    dept: 'MPCB',
    priority: 'Critical',
    status: 'query',
    slaDaysRemaining: 4,
    statutorySla: 45,
    riskScore: 78,
    assignedOfficer: 'Rajendra Joshi (Joint Director)',
    lastActivity: 'Query raised regarding RO permeate mass balance',
    feePaid: '₹2,40,000',
    submissionDate: '12 Aug 2026',
    docs: [
      { name: '7/12 Land Lease Deed', verified: true, confidence: '99.8%' },
      { name: 'ZLD Mass Balance P&ID', verified: false, flag: 'RO recovery deficit flagged by AI' },
      { name: 'Air Emission Dispersion Model', verified: true, confidence: '98.5%' }
    ]
  },
  {
    id: 'APP-DISH-09204',
    applicant: 'Vikram Joshi (Director)',
    org: 'GreenChem Industries Pvt Ltd',
    project: 'GreenChem Chemical Plant (Nagpur MIDC)',
    approvalType: 'Factory Building Plan Approval',
    dept: 'DISH',
    priority: 'High',
    status: 'review',
    slaDaysRemaining: 9,
    statutorySla: 30,
    riskScore: 24,
    assignedOfficer: 'Rajendra Joshi (Joint Director)',
    lastActivity: 'Structural cross-sections verified by AI OCR',
    feePaid: '₹1,10,000',
    submissionDate: '18 Aug 2026',
    docs: [
      { name: 'Architectural Floor Plans', verified: true, confidence: '99.4%' },
      { name: 'Chartered Engineer Stability Cert', verified: true, confidence: '99.0%' },
      { name: 'Fire Egress Width Calculation', verified: true, confidence: '98.2%' }
    ]
  },
  {
    id: 'APP-BAT-01029',
    applicant: 'Dr. Anand Deshpande',
    org: 'Sahyadri Energy Solutions Ltd',
    project: 'Sahyadri Battery Gigafactory (Pune)',
    approvalType: 'Mega Anchor Factory Sanction',
    dept: 'DISH / DI',
    priority: 'Medium',
    status: 'review',
    slaDaysRemaining: 18,
    statutorySla: 30,
    riskScore: 15,
    assignedOfficer: 'Rajendra Joshi (Joint Director)',
    lastActivity: 'Initial scrutiny passed with 0 discrepancies',
    feePaid: '₹5,50,000',
    submissionDate: '24 Aug 2026',
    docs: [
      { name: 'MIDC Plot Possession', verified: true, confidence: '100%' },
      { name: 'Hazardous Chemical Storage Plan', verified: true, confidence: '98.9%' }
    ]
  },
  {
    id: 'APP-AGR-00481',
    applicant: 'Kishore Patil',
    org: 'Marathwada Bio-Refineries',
    project: 'Agro-Biotech Hub (Shendra DMIC)',
    approvalType: 'Consent to Establish (Orange Category)',
    dept: 'MPCB',
    priority: 'Low',
    status: 'approved',
    slaDaysRemaining: 0,
    statutorySla: 21,
    riskScore: 8,
    assignedOfficer: 'Rajendra Joshi (Joint Director)',
    lastActivity: 'Digitally signed CTE issued',
    feePaid: '₹1,80,000',
    submissionDate: '04 Aug 2026',
    docs: [
      { name: 'Bio-Ethanol Distillation P&ID', verified: true, confidence: '99.1%' },
      { name: 'Effluent Treatment Plant Layout', verified: true, confidence: '98.7%' }
    ]
  }
];

export default function OfficerDashboard(props) {
  const navigate = useNavigate();
  const { updateClearanceStatus } = useProject();
  const [selectedApp, setSelectedApp] = useState(null);
  const [drawerTab, setDrawerTab] = useState('review');
  const [decisionModal, setDecisionModal] = useState(null);
  const [checklistApp, setChecklistApp] = useState(null);
  const [applicationsQueue, setApplicationsQueue] = useState(OFFICER_QUEUE);
  const [queryText, setQueryText] = useState('Query under Section 25 of Water Act: Please furnish revised RO permeate mass balance showing >= 90% recovery.');
  const [feedbackToast, setFeedbackToast] = useState(null);
  const [viewingCertificate, setViewingCertificate] = useState(null);

  const showToast = (msg) => {
    setFeedbackToast(msg);
    setTimeout(() => setFeedbackToast(null), 3500);
  };

  const handleSimulateDeemedApproval = () => {
    const targetApp = applicationsQueue.find(a => a.id === 'APP-MPCB-08491') || applicationsQueue[0];
    setApplicationsQueue(prev =>
      prev.map(app => (app.id === targetApp.id ? { ...app, status: 'approved', slaDaysRemaining: 0, lastActivity: 'Auto-Deemed Sanction Issued under Maharashtra RTS Act 2015 § 10' } : app))
    );
    if (updateClearanceStatus) {
      updateClearanceStatus(targetApp.id, 'approved', 'Section 10 Deemed Approval: 45-day statutory SLA elapsed without desk rejection.');
    }
    setViewingCertificate({
      certNumber: `MH-DEEMED-RTS-2026-08491-ZLD`,
      title: 'SECTION 10 DEEMED STATUTORY CLEARANCE ORDER',
      dept: 'MAHARASHTRA POLLUTION CONTROL BOARD & RTS COMMISSION',
      subDept: 'Maharashtra Right to Public Services Act 2015 • Statutory Enforcement Division',
      act: 'Maharashtra RTS Act 2015 § 10 & Water Act 1974 § 25',
      applicantName: targetApp.applicant,
      enterpriseName: targetApp.org,
      location: targetApp.project,
      category: 'RED CATEGORY (Specialty Chemicals) — AUTO DEEMED SANCTION',
      investment: '₹85.00 Crores',
      issueDate: '20 Sep 2026',
      validUntil: '19 Sep 2031 (5 Years Statutory Validity)',
      approvingOfficer: 'State Single Window System Automation Engine (SHA-256 Validated)',
      dscSerial: 'MH-RTS-DEEMED-AUTO-SHA256-99A04B11C3'
    });
    showToast(`Section 10 Deemed Sanction Auto-Issued for ${targetApp.id}! Certificate Issued.`);
  };

  const handleApproveFromChecklist = (appId, remarks) => {
    setApplicationsQueue(prev =>
      prev.map(app => (app.id === appId ? { ...app, status: 'approved', slaDaysRemaining: 0, lastActivity: 'Statutory Sanction digitally signed' } : app))
    );
    if (updateClearanceStatus) {
      updateClearanceStatus(appId, 'approved', remarks);
    }
    setViewingCertificate({
      certNumber: `MH-MPCB-CTE-2026-08491-ZLD`,
      title: 'CONSENT TO ESTABLISH (CTE) SANCTION ORDER',
      dept: 'MAHARASHTRA POLLUTION CONTROL BOARD (MPCB)',
      subDept: 'Kalpataru Point, Sion Circle, Mumbai / Regional Office Nagpur',
      act: 'Water Act 1974 § 25 & Air Act 1981 § 21',
      applicantName: 'Vikram Joshi (Director)',
      enterpriseName: 'GreenChem Industries Pvt Ltd',
      location: 'Plot C-14, Butibori Industrial Zone, Nagpur MIDC',
      category: 'RED CATEGORY — SPECIALTY CHEMICALS (Zero Liquid Discharge)',
      investment: '₹85.00 Crores',
      issueDate: '20 Sep 2026',
      validUntil: '19 Sep 2031 (5 Years Statutory Validity)',
      approvingOfficer: 'Dr. Anita Kulkarni (Regional Officer MPCB)',
      dscSerial: 'MH-GOV-DSC-CLASS3-SHA256-88F4A19B7203E'
    });
    showToast(`Statutory Clearance Issued for ${appId} with DSC SHA-256 Signature.`);
  };

  const handleQueryFromChecklist = (appId, remarks) => {
    setApplicationsQueue(prev =>
      prev.map(app => (app.id === appId ? { ...app, status: 'query', lastActivity: `Formal query: ${remarks}` } : app))
    );
    if (updateClearanceStatus) {
      updateClearanceStatus(appId, 'query', remarks);
    }
    showToast(`Official 14-Day Scrutiny Query Issued for ${appId}.`);
  };

  const queueColumns = [
    {
      key: 'id',
      label: 'Application ID',
      width: '140px',
      render: (val, row) => (
        <div>
          <div style={{ fontWeight: 700, color: '#0F2E5C', fontFamily: 'var(--font-mono)' }}>{val}</div>
          <span
            style={{
              fontSize: '10px',
              fontWeight: 700,
              padding: '1px 6px',
              borderRadius: 4,
              fontFamily: 'var(--font-mono)',
              backgroundColor: row.priority === 'Critical' ? '#FEF2F2' : row.priority === 'High' ? '#FFFBEB' : '#F0FDF4',
              color: row.priority === 'Critical' ? '#DC2626' : row.priority === 'High' ? '#D97706' : '#16A34A'
            }}
          >
            {row.priority}
          </span>
        </div>
      )
    },
    {
      key: 'applicant',
      label: 'Applicant & Manufacturing Unit',
      render: (val, row) => (
        <div>
          <div style={{ fontWeight: 600, color: '#0F172A' }}>{val}</div>
          <div style={{ fontSize: '11px', color: '#64748B' }}>{row.org}</div>
          <div style={{ fontSize: '10px', color: '#94A3B8', fontFamily: 'var(--font-mono)' }}>{row.project}</div>
        </div>
      )
    },
    {
      key: 'approvalType',
      label: 'Statutory Clearance Mandate',
      render: (val, row) => (
        <div>
          <div style={{ fontWeight: 500, color: '#0F172A' }}>{val}</div>
          <div style={{ fontSize: '11px', color: '#64748B' }}>Dept: {row.dept}</div>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Scrutiny Status',
      width: '130px',
      type: 'status'
    },
    {
      key: 'slaDaysRemaining',
      label: 'RTS SLA Countdown',
      width: '150px',
      render: (val, row) => (
        <div>
          <div style={{ fontWeight: 700, color: row.status === 'approved' ? '#059669' : val <= 5 ? '#DC2626' : '#0F2E5C', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
            {row.status === 'approved' ? '✓ Sanction Issued' : `⏱️ ${val} Days Left`}
          </div>
          <div style={{ fontSize: '10px', color: '#64748B' }}>Statutory: {row.statutorySla}d limit</div>
        </div>
      )
    },
    {
      key: 'riskScore',
      label: 'AI Risk Score',
      width: '110px',
      render: (val) => {
        const color = val >= 70 ? '#DC2626' : val >= 40 ? '#D97706' : '#16A34A';
        const bgColor = val >= 70 ? '#FEF2F2' : val >= 40 ? '#FFFBEB' : '#F0FDF4';
        const label = val >= 70 ? 'HIGH' : val >= 40 ? 'MED' : 'LOW';
        return (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontWeight: 700, color, fontFamily: 'var(--font-mono)', fontSize: '13px' }}>{val}</span>
              <span style={{ fontSize: '9px', fontWeight: 700, color, backgroundColor: bgColor, padding: '1px 5px', borderRadius: 4 }}>{label}</span>
            </div>
            <div style={{ height: 5, backgroundColor: '#E2E8F0', borderRadius: 3, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${val}%`, backgroundColor: color, borderRadius: 3, transition: 'width 0.4s ease' }} />
            </div>
          </div>
        );
      }
    },
    {
      key: 'actions',
      label: 'Action',
      width: '130px',
      sortable: false,
      render: (_, row) => (
        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setChecklistApp(row);
            }}
            className="btn btn-sm"
            style={{
              backgroundColor: '#0F2E5C',
              color: '#FFFFFF',
              fontSize: '11px',
              padding: '4px 10px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
            title="Open Statutory Online Scrutiny Checklist"
          >
            <ClipboardList size={12} color="#F59E0B" />
            <span>Checklist</span>
          </button>
          {row.status === 'approved' && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setViewingCertificate({
                  certNumber: `MH-${row.dept}-CTE-2026-${row.id.split('-')[2] || '08491'}`,
                  title: `${row.approvalType} Sanction Order`,
                  dept: `${row.dept} (Govt. of Maharashtra)`,
                  subDept: 'Statutory Regional Directorate, Nagpur Industrial Division',
                  act: 'Water Act 1974 § 25 & Maharashtra Factory Rules 1963',
                  applicantName: row.applicant,
                  enterpriseName: row.org,
                  location: row.project,
                  category: `${row.priority} Priority Manufacturing Unit`,
                  investment: '₹85.00 Crores',
                  issueDate: '20 Sep 2026',
                  validUntil: '19 Sep 2031 (5 Years Validity)',
                  approvingOfficer: row.assignedOfficer,
                  dscSerial: 'MH-GOV-DSC-CLASS3-SHA256-88F4A19B7203E'
                });
              }}
              className="btn btn-sm"
              style={{
                backgroundColor: '#059669',
                color: '#FFFFFF',
                fontSize: '11px',
                padding: '4px 8px',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
              title="View Digitally Signed Statutory Certificate"
            >
              <Award size={12} />
              <span>Cert</span>
            </button>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedApp(row);
              setDrawerTab('review');
            }}
            className="btn btn-secondary btn-sm"
            style={{ fontSize: '11px', padding: '4px 8px' }}
            title="View Details"
          >
            <ChevronRight size={13} />
          </button>
        </div>
      )
    }
  ];

  return (
    <AppShell breadcrumbs={['Scrutiny Desk', 'Application Queue']} portal="officer" {...props}>
      <PageContainer>
        {/* TOAST NOTIFICATION */}
        {feedbackToast && (
          <div
            style={{
              position: 'fixed',
              top: '80px',
              right: '24px',
              backgroundColor: '#0F172A',
              color: '#FFFFFF',
              padding: '12px 20px',
              borderRadius: '8px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
              zIndex: 9999,
              fontSize: '13px',
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <CheckCircle2 size={16} color="#16A34A" />
            <span>{feedbackToast}</span>
          </div>
        )}

        {/* OFFICER HERO */}
        <PageHero
          badge="MAHARASHTRA STATUTORY SCRUTINY DESK"
          title="Government Officer Scrutiny Command Center"
          subtitle="DISH, MPCB & MIDC Consolidated Scrutiny Desk • Vidarbha Industrial Zone (Nagpur Division)"
          status="review"
          actions={[
            {
              label: '⚡ Simulate RTS SLA Expiry (Day 46/45)',
              icon: Zap,
              onClick: handleSimulateDeemedApproval,
              primary: true
            }
          ]}
          metrics={[
            { label: 'PENDING SCRUTINY', value: '3 Applications', color: '#0F2E5C', sub: '1 Critical Priority' },
            { label: 'RTS SLA TIMELINE', value: '4 Days to Next Limit', color: '#EA580C', sub: 'Zero Breached This Month' },
            { label: 'DISPOSED YTD', value: '48 Clearances', color: '#16A34A', sub: 'Avg 14.2 Days Turnaround' },
            { label: 'AI PRE-VERIFICATION', value: '98.2% Accuracy', color: '#0F172A', sub: 'Automated OCR Verification' }
          ]}
        />

        {/* SLA GAUGE & APPLICATION STATUS CHARTS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))', gap: '20px', marginTop: '20px', marginBottom: '24px' }}>
          <SLAGaugeChart
            delayProbability={68}
            statutorySLA={45}
            elapsedDays={38}
            predictedDelayDays={8}
            department="MPCB Nagpur Scrutiny Desk"
          />
          <ApplicationStatusDonut />
        </div>

        {/* SCRUTINY QUEUE (POWERED BY ENTERPRISE TABLE) */}
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', overflow: 'hidden' }}>
          <div style={{ padding: '20px 24px 12px 24px', borderBottom: '1px solid #E2E8F0' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
              Active Statutory Scrutiny Register
            </h3>
            <p style={{ fontSize: '12px', color: '#64748B', marginTop: 2, margin: 0 }}>
              Applications ranked by Maharashtra RTS Act statutory SLA deadline urgency. Click any row to open the dual-pane scrutiny drawer.
            </p>
          </div>

          <EnterpriseTable
            columns={queueColumns}
            data={applicationsQueue}
            searchPlaceholder="Search by application ID, manufacturing unit, or department..."
            onRowClick={(row) => {
              setSelectedApp(row);
              setDrawerTab('checklist');
            }}
            searchable={true}
          />
        </div>

        {/* SPLIT SCRUTINY WORKSPACE DRAWER */}
        <RightContextDrawer
          isOpen={!!selectedApp}
          onClose={() => setSelectedApp(null)}
          title={selectedApp?.approvalType}
          subtitle={`${selectedApp?.id} • ${selectedApp?.org}`}
          width="680px"
          tabs={[
            { id: 'checklist', label: 'Statutory Checklist' },
            { id: 'review', label: 'Dossier Review' },
            { id: 'ai', label: 'AI Pre-Scrutiny' },
            { id: 'queries', label: 'Query Thread' },
            { id: 'decision', label: 'Officer Sign-Off' }
          ]}
          activeTab={drawerTab}
          onTabChange={(tab) => setDrawerTab(tab)}
          footer={
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: selectedApp?.slaDaysRemaining <= 5 ? '#DC2626' : '#0F2E5C', fontFamily: 'var(--font-mono)' }}>
                RTS SLA: {selectedApp?.slaDaysRemaining} Days Remaining
              </span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => setChecklistApp(selectedApp)}
                  className="btn btn-sm"
                  style={{ backgroundColor: '#0F2E5C', color: '#FFF', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  <ClipboardList size={13} color="#F59E0B" />
                  <span>Full Checklist Modal</span>
                </button>
                <button
                  onClick={() => setDecisionModal('QUERY')}
                  className="btn btn-secondary btn-sm"
                  style={{ color: '#D97706', borderColor: '#FDE68A', fontSize: '11px' }}
                >
                  Raise Query
                </button>
                <button
                  onClick={() => setDecisionModal('APPROVE')}
                  className="btn btn-sm"
                  style={{ backgroundColor: '#059669', color: '#FFF', fontSize: '11px' }}
                >
                  <Check size={14} style={{ marginRight: 4 }} />
                  Digital Sign (NOC)
                </button>
              </div>
            </div>
          }
        >
          {selectedApp && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {drawerTab === 'checklist' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {/* Mandate Banner */}
                  <div
                    style={{
                      padding: '12px 14px',
                      backgroundColor: '#FFFBEB',
                      border: '1px solid #FCD34D',
                      borderRadius: '8px',
                      fontSize: '12px',
                      color: '#92400E',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <ClipboardCheck size={16} color="#D97706" />
                      <span>
                        <strong>Statutory Scrutiny Checklist: </strong>
                        Maharashtra Right to Public Services Act 2015
                      </span>
                    </div>
                    <span style={{ fontSize: '10px', fontWeight: 700, backgroundColor: '#D97706', color: '#FFF', padding: '2px 6px', borderRadius: '4px' }}>
                      RTS MANDATED
                    </span>
                  </div>

                  {/* Checklist Rule Items */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ padding: '12px', border: '1px solid #CBD5E1', borderRadius: '8px', backgroundColor: '#FFFFFF', borderLeft: '4px solid #D97706' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                          <strong style={{ fontSize: '13px', color: '#0F2E5C', display: 'block' }}>
                            1. Zero Liquid Discharge (ZLD) Mass Balance & RO Permeate Recovery
                          </strong>
                          <span style={{ fontSize: '11px', color: '#64748B' }}>
                            Water (Prevention & Control of Pollution) Act 1974 — Section 25
                          </span>
                        </div>
                        <span style={{ fontSize: '10px', fontWeight: 700, padding: '2px 6px', borderRadius: '4px', backgroundColor: '#FFFBEB', color: '#B45309' }}>
                          ACTION PENDING
                        </span>
                      </div>
                      <p style={{ fontSize: '11px', color: '#334155', margin: '6px 0 0 0', backgroundColor: '#F8FAFC', padding: '6px 8px', borderRadius: '4px' }}>
                        <strong>AI Pre-Check: </strong>Revised P&ID uploaded to vault. RO recovery deficit addressed by applicant.
                      </p>
                    </div>

                    <div style={{ padding: '12px', border: '1px solid #CBD5E1', borderRadius: '8px', backgroundColor: '#FFFFFF', borderLeft: '4px solid #059669' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                          <strong style={{ fontSize: '13px', color: '#0F2E5C', display: 'block' }}>
                            2. Stack Chimney Height & APC Air Scrubber System
                          </strong>
                          <span style={{ fontSize: '11px', color: '#64748B' }}>
                            Air (Prevention & Control of Pollution) Act 1981 — Section 21
                          </span>
                        </div>
                        <span style={{ fontSize: '10px', fontWeight: 700, padding: '2px 6px', borderRadius: '4px', backgroundColor: '#ECFDF5', color: '#047857' }}>
                          COMPLIANT
                        </span>
                      </div>
                      <p style={{ fontSize: '11px', color: '#334155', margin: '6px 0 0 0', backgroundColor: '#F8FAFC', padding: '6px 8px', borderRadius: '4px' }}>
                        <strong>AI Pre-Check: </strong>Chimney stack height verified at 32m (min 30m required). Bag filter 99.2% verified.
                      </p>
                    </div>

                    <div style={{ padding: '12px', border: '1px solid #CBD5E1', borderRadius: '8px', backgroundColor: '#FFFFFF', borderLeft: '4px solid #059669' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                          <strong style={{ fontSize: '13px', color: '#0F2E5C', display: 'block' }}>
                            3. Boundary Setback & 50-Tonne Fire Tender Egress Width
                          </strong>
                          <span style={{ fontSize: '11px', color: '#64748B' }}>
                            Maharashtra Factories Rules 1963 — Rule 4(1)
                          </span>
                        </div>
                        <span style={{ fontSize: '10px', fontWeight: 700, padding: '2px 6px', borderRadius: '4px', backgroundColor: '#ECFDF5', color: '#047857' }}>
                          COMPLIANT
                        </span>
                      </div>
                      <p style={{ fontSize: '11px', color: '#334155', margin: '6px 0 0 0', backgroundColor: '#F8FAFC', padding: '6px 8px', borderRadius: '4px' }}>
                        <strong>AI Pre-Check: </strong>Peripheral clear road verified at 6.2m East / 7.1m North. Exceeds 6.0m statutory minimum.
                      </p>
                    </div>

                    <div style={{ padding: '12px', border: '1px solid #CBD5E1', borderRadius: '8px', backgroundColor: '#FFFFFF', borderLeft: '4px solid #059669' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                          <strong style={{ fontSize: '13px', color: '#0F2E5C', display: 'block' }}>
                            4. Secondary Containment & CHWTSDF Ranjangaon Authorization
                          </strong>
                          <span style={{ fontSize: '11px', color: '#64748B' }}>
                            Hazardous and Other Wastes (Management) Rules 2016
                          </span>
                        </div>
                        <span style={{ fontSize: '10px', fontWeight: 700, padding: '2px 6px', borderRadius: '4px', backgroundColor: '#ECFDF5', color: '#047857' }}>
                          COMPLIANT
                        </span>
                      </div>
                      <p style={{ fontSize: '11px', color: '#334155', margin: '6px 0 0 0', backgroundColor: '#F8FAFC', padding: '6px 8px', borderRadius: '4px' }}>
                        <strong>AI Pre-Check: </strong>Secondary containment dyke volume 115%. Valid MEPL Ranjangaon membership #991 attached.
                      </p>
                    </div>
                  </div>

                  {/* 1-Click Action Buttons */}
                  <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                    <button
                      onClick={() => handleApproveFromChecklist(selectedApp.id, 'Statutory Scrutiny Checklist fully satisfied. Approved with DSC.')}
                      className="btn btn-sm"
                      style={{
                        backgroundColor: '#059669',
                        color: '#FFFFFF',
                        flex: 1,
                        padding: '8px',
                        fontSize: '12px',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px'
                      }}
                    >
                      <CheckCircle2 size={15} />
                      <span>Approve via Statutory Checklist (DSC)</span>
                    </button>
                    <button
                      onClick={() => setChecklistApp(selectedApp)}
                      className="btn btn-secondary btn-sm"
                      style={{ fontSize: '11px', padding: '8px 12px' }}
                    >
                      <span>Open Full Dialog</span>
                    </button>
                  </div>
                </div>
              )}

              {drawerTab === 'review' && (
                <>
                  <div style={{ padding: '14px', borderRadius: '10px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div>
                      <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>APPLICANT</div>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A', marginTop: 2 }}>{selectedApp.applicant}</div>
                      <div style={{ fontSize: '11px', color: '#64748B' }}>{selectedApp.org}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>FEE RECEIPT</div>
                      <div style={{ fontSize: '13px', fontWeight: 700, color: '#16A34A', marginTop: 2 }}>{selectedApp.feePaid}</div>
                      <div style={{ fontSize: '11px', color: '#64748B' }}>e-Challan GRAS Verified</div>
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: 8 }}>
                      SUBMITTED TECHNICAL DOSSIER ({selectedApp.docs.length} FILES)
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {selectedApp.docs.map((doc, idx) => (
                        <div
                          key={idx}
                          style={{
                            padding: '12px',
                            borderRadius: '8px',
                            backgroundColor: '#FFFFFF',
                            border: '1px solid #E2E8F0',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            fontSize: '12px'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <FileText size={15} color="#2563EB" />
                            <span style={{ fontWeight: 600, color: '#0F172A' }}>{doc.name}</span>
                          </div>
                          {doc.verified ? (
                            <span style={{ fontSize: '11px', color: '#16A34A', fontWeight: 600 }}>✓ Verified</span>
                          ) : (
                            <span style={{ fontSize: '11px', color: '#DC2626', fontWeight: 600 }}>● {doc.flag}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {drawerTab === 'ai' && (
                <div style={{ padding: '16px', borderRadius: '12px', backgroundColor: '#EEF2FF', border: '1px solid #C7D2FE' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 6 }}>
                    <Sparkles size={16} color="#4F46E5" />
                    <span style={{ fontSize: '12px', fontWeight: 700, color: '#4F46E5', fontFamily: 'var(--font-mono)' }}>
                      AI OCR PRE-SCRUTINY FINDINGS
                    </span>
                  </div>
                  <p style={{ fontSize: '13px', color: '#3730A3', lineHeight: 1.5, margin: 0 }}>
                    Maharashtra GIS boundary reconciliation complete (100% boundary alignment with MIDC Plot C-14). The Zero Liquid Discharge (ZLD) RO permeate mass balance reports 87.5% recovery, triggering a statutory query under CPCB Red Category criteria (90.0% mandated).
                  </p>
                </div>
              )}

              {drawerTab === 'queries' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ padding: '14px', borderRadius: '8px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>OFFICIAL SCRUTINY QUERY</div>
                    <div style={{ fontSize: '12px', color: '#0F172A', marginTop: 4 }}>
                      "Clarification requested on RO permeate mass balance and MEE condensate recovery."
                    </div>
                  </div>
                </div>
              )}

              {drawerTab === 'decision' && (
                <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 700, color: '#166534' }}>
                    <Award size={15} />
                    <span>DIGITAL SIGNATURE READY (DSC CLASS 3)</span>
                  </div>
                  <p style={{ fontSize: '12px', color: '#15803D', marginTop: 6, lineHeight: 1.45, margin: '6px 0 0 0' }}>
                    Issuing statutory clearance will generate a QR-verified, digitally signed approval certificate and synchronize the record to the applicant's Document Vault.
                  </p>
                </div>
              )}
            </div>
          )}
        </RightContextDrawer>

        {/* DECISION / QUERY MODAL */}
        <Modal
          isOpen={!!decisionModal}
          onClose={() => setDecisionModal(null)}
          title={decisionModal === 'APPROVE' ? 'Issue Digitally Signed Statutory NOC' : 'Raise Official Scrutiny Query'}
          subtitle={`Application ID: ${selectedApp?.id} • ${selectedApp?.org}`}
          footer={
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => setDecisionModal(null)} className="btn btn-secondary btn-sm">
                Cancel
              </button>
              <button
                onClick={() => {
                  const isApprove = decisionModal === 'APPROVE';
                  setDecisionModal(null);
                  setSelectedApp(null);
                  showToast(
                    isApprove
                      ? 'Clearance NOC Digitally Signed & Dispatched to Applicant Vault!'
                      : 'Statutory query dispatched. RTS SLA timer paused.'
                  );
                }}
                className={`btn ${decisionModal === 'APPROVE' ? 'btn-success' : 'btn-primary'} btn-sm`}
              >
                Confirm & Dispatch
              </button>
            </div>
          }
        >
          {decisionModal === 'APPROVE' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
              <p>You are executing digital sign-off for <strong>{selectedApp?.approvalType}</strong>.</p>
              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0', color: '#166534' }}>
                ✓ Token: Class 3 Government Digital Signature (DSC) verified and active.
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <label className="form-label">Query Description & Statutory Rule Reference</label>
              <textarea
                className="form-input"
                rows={3}
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
              />
              <span style={{ fontSize: '11px', color: '#64748B' }}>
                Under Maharashtra RTS Act 2015, raising an official query pauses the statutory disposal countdown until applicant reply.
              </span>
            </div>
          )}
        </Modal>
        {/* OFFICIAL ONLINE SCRUTINY CHECKLIST MODAL */}
        <OfficerScrutinyChecklistModal
          isOpen={!!checklistApp}
          application={checklistApp}
          onClose={() => setChecklistApp(null)}
          onApprove={handleApproveFromChecklist}
          onRaiseQuery={handleQueryFromChecklist}
        />
        {/* QR-VERIFIED STATUTORY SANCTION CERTIFICATE MODAL */}
        <StatutoryCertificateModal
          isOpen={!!viewingCertificate}
          onClose={() => setViewingCertificate(null)}
          certificateData={viewingCertificate || undefined}
        />
      </PageContainer>
    </AppShell>
  );
}
