import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ShieldCheck,
  Calendar,
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileCheck,
  RefreshCw,
  Sparkles,
  ArrowRight,
  Download,
  Award,
  Search,
  Check,
  FileText,
  Building,
  Activity,
  AlertCircle,
  ClipboardCheck
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import StatusChip from '../../components/ui/StatusChip';
import EnterpriseTable from '../../components/ui/EnterpriseTable';
import { useProject } from '../../context/ProjectContext';
import PreSubmissionChecklistModal from '../../components/ui/PreSubmissionChecklistModal';

/* ============================================================
   DATA REGISTERS: FILINGS, LICENCES, RENEWALS, RISK MATRIX
   ============================================================ */

const COMPLIANCE_ITEMS = [
  {
    id: 'CMP-MPCB-01',
    dept: 'MPCB',
    title: 'Monthly Hazardous Waste Manifest Filing (Form 10)',
    dueDate: '10 Sep 2026',
    status: 'pending',
    frequency: 'Monthly',
    risk: 'Medium',
    rule: 'Hazardous Waste Rules 2016 Rule 19'
  },
  {
    id: 'CMP-DISH-02',
    title: 'Half-Yearly Factory Safety Committee Meeting Minutes',
    dept: 'DISH',
    dueDate: '30 Sep 2026',
    status: 'pending',
    frequency: 'Half-Yearly',
    risk: 'Low',
    rule: 'Maharashtra Factory Rules 1963 Rule 73-J'
  },
  {
    id: 'CMP-FIR-01',
    title: 'Bi-Annual Fire Hydrant & Pump Flow Test Report',
    dept: 'FIRE',
    dueDate: '15 Oct 2026',
    status: 'completed',
    frequency: 'Bi-Annual',
    risk: 'Low',
    rule: 'Maharashtra Fire Act 2006 Form B'
  },
  {
    id: 'CMP-MPCB-02',
    title: 'Continuous Online Effluent Telemetry (CEMS) Calibration',
    dept: 'MPCB',
    dueDate: '25 Oct 2026',
    status: 'completed',
    frequency: 'Quarterly',
    risk: 'Low',
    rule: 'CPCB CEMS Real-Time Guidelines 2024'
  }
];

const LICENCES = [
  {
    id: 'LIC-FIR-2026-091',
    name: 'Provisional Fire Safety NOC & Building Clearance',
    dept: 'Directorate of Maharashtra Fire Services',
    issueDate: '02 Aug 2026',
    expiryDate: '01 Aug 2027',
    daysRemaining: 334,
    status: 'completed',
    docNumber: 'MFES/NOC/2026/P-849',
    type: 'NOC'
  },
  {
    id: 'LIC-MIDC-1975-014',
    name: 'MIDC 95-Year Industrial Plot Lease Deed & Possession Certificate',
    dept: 'Maharashtra Industrial Development Corp.',
    issueDate: '24 Jul 2026',
    expiryDate: '23 Jul 2121',
    daysRemaining: 34650,
    status: 'completed',
    docNumber: 'MIDC/NGP/LD/C-14',
    type: 'Lease Deed'
  },
  {
    id: 'LIC-PWR-2026-33K',
    name: '33kV Dedicated Feeder Technical Sanction & Charging Permit',
    dept: 'Maharashtra State Electricity Distribution Co.',
    issueDate: '18 Aug 2026',
    expiryDate: 'Permanent Sanction',
    daysRemaining: 99999,
    status: 'completed',
    docNumber: 'MSEDCL/NGP/HT/33-09',
    type: 'Sanction'
  }
];

const RENEWALS = [
  {
    id: 'RNW-2026-001',
    licenceName: 'Provisional Fire Safety NOC Renewal',
    dept: 'Fire Services (MFES)',
    expiryDate: '01 Aug 2027',
    daysRemaining: '334 Days',
    status: 'pending',
    renewalFee: '₹25,000',
    urgency: 'Low'
  },
  {
    id: 'RNW-2026-002',
    licenceName: 'MPCB Annual Green Consent Renewal (CTO)',
    dept: 'Maharashtra Pollution Control Board',
    expiryDate: '31 Dec 2027',
    daysRemaining: '485 Days',
    status: 'pending',
    renewalFee: '₹1,50,000',
    urgency: 'Low'
  }
];

const RISK_CATEGORIES = [
  {
    domain: 'Environmental & Pollution (MPCB)',
    score: 84,
    rating: 'Low Risk',
    color: '#16A34A',
    details: 'Zero Liquid Discharge recovery verified at 87.5%. Online CEMS telemetry linked.',
    pendingAction: 'Form 10 Hazardous Waste Manifest due in 3 days.'
  },
  {
    domain: 'Worker & Industrial Safety (DISH)',
    score: 92,
    rating: 'Safe Horizon',
    color: '#16A34A',
    details: 'Factory Building Plan structural integrity verified by Chartered Civil Engineer.',
    pendingAction: 'Half-yearly safety minutes submission due 30 Sep 2026.'
  },
  {
    domain: 'Fire & Life Safety (MFES)',
    score: 98,
    rating: 'Fully Certified',
    color: '#16A34A',
    details: 'Provisional Fire NOC active. Hydrant network static pressure 7.0 bar verified.',
    pendingAction: 'No immediate action required. Renewal due Aug 2027.'
  },
  {
    domain: 'High-Tension Power & Feeder (MSEDCL)',
    score: 88,
    rating: 'Approved',
    color: '#2563EB',
    details: 'Dedicated 33kV bay charging feasibility cleared by Chief Engineer Nagpur.',
    pendingAction: 'Transformer pre-commissioning test due before commercial charging.'
  }
];

const QUARTERS = [
  {
    id: 'Q1',
    name: 'Q1 2026',
    stage: 'Pre-Establishment Clearances',
    status: 'completed',
    statutes: 'MIDC Allotment & Fire Provisional NOC',
    pct: '100%',
    days: 'Completed'
  },
  {
    id: 'Q2',
    name: 'Q2 2026',
    stage: 'Civil Sanctions & Environmental CTE',
    status: 'active',
    statutes: 'MPCB CTE (Red Category) & DISH Plan',
    pct: '75%',
    days: 'Current Phase'
  },
  {
    id: 'Q3',
    name: 'Q3 2026',
    stage: 'Plant Erection & Joint Audit',
    status: 'upcoming',
    statutes: 'Single-Window Joint Audit & 33kV Sanction',
    pct: '30%',
    days: 'Scheduled Oct 2026'
  },
  {
    id: 'Q4',
    name: 'Q4 2026',
    stage: 'Commercial Commissioning',
    status: 'upcoming',
    statutes: 'Consent to Operate (CTO) & Form 4 License',
    pct: '0%',
    days: 'Target Q1 2027'
  }
];

const MATRIX_RISKS = [
  {
    id: 'RSK-01',
    title: 'Hazardous Waste Manifest Form 10 Filing',
    dept: 'MPCB',
    impact: 'High',
    probability: 'Medium',
    penalty: '₹1,00,000 / Day + CTO Cancellation Notice',
    statute: 'Hazardous Waste Management Rules 2016 (Rule 19)',
    mitigation: 'Manifest draft pre-generated from Weighbridge slip. Desk Officer query answered.',
    actionLabel: 'Sign & File Form 10 Now'
  },
  {
    id: 'RSK-02',
    title: 'Worker Safety Exit Photoluminescent Signage',
    dept: 'DISH',
    impact: 'Medium',
    probability: 'High',
    penalty: 'Inspection Query Notice under Sec 38',
    statute: 'Maharashtra Factory Rules 1963 (Rule 73-J)',
    mitigation: 'Electrical vendor dispatched to replace auxiliary battery packs before Joint Audit on 10 Sep.',
    actionLabel: 'Upload Electrical Invoice'
  },
  {
    id: 'RSK-03',
    title: 'Fire Hydrant Secondary Ring Pressure Drop',
    dept: 'FIRE',
    impact: 'High',
    probability: 'Low',
    penalty: '₹50,000 + Provisional NOC Suspension',
    statute: 'Maharashtra Fire Prevention Act 2006 (Form B)',
    mitigation: 'Underground static tank (350k L) verified. Pressure logs synchronized to SCADA.',
    actionLabel: 'View Sensor Telemetry'
  },
  {
    id: 'RSK-04',
    title: 'Transformer Dielectric Oil Breakdown Test',
    dept: 'MSEDCL',
    impact: 'Low',
    probability: 'Low',
    penalty: 'Feeder energization delayed by 3 days',
    statute: 'MERC Electricity Supply Code 2021',
    mitigation: 'Breakdown test completed on 18 Aug with 68 kV rating (Standard >50 kV). Verified.',
    actionLabel: 'Download Test Report'
  }
];

export default function CompliancePage({ defaultTab = 'filings', ...props }) {
  const { activeProject, selectedOrg } = useProject();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlTab = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState(urlTab || defaultTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRisk, setSelectedRisk] = useState(MATRIX_RISKS[0]);
  const [selectedQuarter, setSelectedQuarter] = useState(null);
  const [feedbackToast, setFeedbackToast] = useState(null);
  const [preAuditOpen, setPreAuditOpen] = useState(false);

  const showToast = (msg) => {
    setFeedbackToast(msg);
    setTimeout(() => setFeedbackToast(null), 3000);
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setSearchParams({ tab: tabId });
  };

  const filteredLicences = LICENCES.filter(
    (l) =>
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.docNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.dept.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Table Column Definitions for Filings
  const filingColumns = [
    {
      key: 'id',
      label: 'Filing Code',
      width: '130px',
      type: 'mono'
    },
    {
      key: 'title',
      label: 'Compliance Activity',
      render: (val, row) => (
        <div>
          <div style={{ fontWeight: 600, color: '#0F172A' }}>{val}</div>
          <div style={{ fontSize: '11px', color: '#64748B', marginTop: 2 }}>{row.rule}</div>
        </div>
      )
    },
    {
      key: 'dept',
      label: 'Department',
      width: '100px',
      muted: true
    },
    {
      key: 'dueDate',
      label: 'Due Date',
      width: '120px',
      render: (val) => (
        <span style={{ fontWeight: 600, color: '#0F172A', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
          {val}
        </span>
      )
    },
    {
      key: 'frequency',
      label: 'Cycle',
      width: '100px',
      muted: true
    },
    {
      key: 'status',
      label: 'Status',
      width: '120px',
      type: 'status'
    },
    {
      key: 'actions',
      label: 'Action',
      width: '120px',
      sortable: false,
      render: (_, row) => (
        <button
          onClick={() => showToast(`Opened e-filing submission for ${row.id}`)}
          className="btn btn-primary btn-sm"
          style={{ fontSize: '11px', padding: '4px 10px' }}
        >
          {row.status === 'completed' ? 'View Filing' : 'File Return'}
        </button>
      )
    }
  ];

  // Table Column Definitions for Renewals
  const renewalColumns = [
    {
      key: 'id',
      label: 'Renewal ID',
      width: '130px',
      type: 'mono'
    },
    {
      key: 'licenceName',
      label: 'Statutory Permit',
      render: (val) => <span style={{ fontWeight: 600, color: '#0F172A' }}>{val}</span>
    },
    {
      key: 'dept',
      label: 'Department',
      width: '140px',
      muted: true
    },
    {
      key: 'expiryDate',
      label: 'Expiry Date',
      width: '130px',
      render: (val) => (
        <span style={{ fontWeight: 600, color: '#0F172A', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
          {val}
        </span>
      )
    },
    {
      key: 'daysRemaining',
      label: 'Horizon',
      width: '120px',
      render: (val) => (
        <span style={{ fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
          {val}
        </span>
      )
    },
    {
      key: 'renewalFee',
      label: 'Statutory Fee',
      width: '110px',
      render: (val) => <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}>{val}</span>
    },
    {
      key: 'actions',
      label: 'Action',
      width: '120px',
      sortable: false,
      render: (_, row) => (
        <button
          onClick={() => showToast(`Initiated renewal for ${row.licenceName}`)}
          className="btn btn-secondary btn-sm"
          style={{ fontSize: '11px', padding: '4px 10px' }}
        >
          Renew Early
        </button>
      )
    }
  ];

  return (
    <AppShell breadcrumbs={['Project Command', activeProject?.name || 'Compliance Hub']} portal="entrepreneur" {...props}>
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

        {/* HEADER */}
        <PageHeader
          badge={`${selectedOrg?.name?.toUpperCase() || 'STATUTORY RADAR'} • ${activeProject?.name?.toUpperCase() || 'ACTIVE UNIT'}`}
          title="Compliance, Licences & Renewals Hub"
          description={`Unified register for periodic statutory returns, verified digital operating certificates, and automated 90-day renewal tracking for ${activeProject?.name || 'Active Project'}.`}
          primaryAction={{
            label: 'Export Compliance Dossier',
            icon: ShieldCheck,
            onClick: () => showToast('Exporting complete statutory compliance dossier...')
          }}
          secondaryActions={[
            {
              label: 'Pre-Submission Statutory Audit',
              icon: ClipboardCheck,
              onClick: () => setPreAuditOpen(true)
            }
          ]}
        />

        {/* METRICS SUMMARY STRIP */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>LICENCE VALIDITY</div>
            <div style={{ fontSize: '22px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)', marginTop: 4 }}>100%</div>
            <div style={{ fontSize: '12px', color: '#64748B', marginTop: 2 }}>All 3 NOCs Active</div>
          </div>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>PERIODIC RETURNS</div>
            <div style={{ fontSize: '22px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)', marginTop: 4 }}>92%</div>
            <div style={{ fontSize: '12px', color: '#64748B', marginTop: 2 }}>11 of 12 Filed On-Time</div>
          </div>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>AUDIT READINESS</div>
            <div style={{ fontSize: '22px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)', marginTop: 4 }}>95%</div>
            <div style={{ fontSize: '12px', color: '#64748B', marginTop: 2 }}>Telemetry Logs Synchronized</div>
          </div>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>NEXT RENEWAL</div>
            <div style={{ fontSize: '22px', fontWeight: 700, color: '#EA580C', fontFamily: 'var(--font-mono)', marginTop: 4 }}>334 Days</div>
            <div style={{ fontSize: '12px', color: '#64748B', marginTop: 2 }}>Provisional Fire NOC</div>
          </div>
        </div>

        {/* 4-QUARTER STATUTORY COMPLIANCE TIMELINE RADAR */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E2E8F0',
            borderRadius: '16px',
            padding: '20px 24px',
            marginBottom: '24px',
            boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A' }}>
                  4-Quarter Statutory Horizon Timeline Radar
                </span>
                <span
                  style={{
                    fontSize: '11px',
                    padding: '2px 8px',
                    borderRadius: 9999,
                    backgroundColor: '#EFF6FF',
                    color: '#2563EB',
                    fontWeight: 700,
                    fontFamily: 'var(--font-mono)'
                  }}
                >
                  LIVE TRACKING
                </span>
              </div>
              <p style={{ fontSize: '12px', color: '#64748B', margin: '2px 0 0 0' }}>
                Statutory clearances mapped sequentially across the industrial lifecycle phases.
              </p>
            </div>
            <div style={{ fontSize: '12px', color: '#16A34A', fontWeight: 600 }}>
              Overall Regulatory Progress: 68%
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '12px',
              position: 'relative'
            }}
          >
            {QUARTERS.map((q) => {
              const isSelected = selectedQuarter === q.id;
              const isCompleted = q.status === 'completed';
              const isActive = q.status === 'active';

              return (
                <div
                  key={q.id}
                  onClick={() => setSelectedQuarter(isSelected ? null : q.id)}
                  style={{
                    padding: '14px 16px',
                    borderRadius: '12px',
                    border: isSelected
                      ? '2px solid #2563EB'
                      : isActive
                      ? '1.5px solid #93C5FD'
                      : '1px solid #E2E8F0',
                    backgroundColor: isSelected
                      ? '#EFF6FF'
                      : isActive
                      ? '#F0F7FF'
                      : '#FFFFFF',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    transition: 'all 150ms ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                      {q.name}
                    </span>
                    <span
                      style={{
                        fontSize: '10px',
                        padding: '1px 6px',
                        borderRadius: 4,
                        backgroundColor: isCompleted ? '#DCFCE7' : isActive ? '#DBEAFE' : '#F1F5F9',
                        color: isCompleted ? '#166534' : isActive ? '#1E40AF' : '#64748B',
                        fontWeight: 600
                      }}
                    >
                      {q.days}
                    </span>
                  </div>

                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>
                    {q.stage}
                  </div>

                  <div style={{ fontSize: '11px', color: '#64748B', lineHeight: 1.3 }}>
                    {q.statutes}
                  </div>

                  <div style={{ marginTop: 'auto', paddingTop: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: '#64748B', marginBottom: '3px' }}>
                      <span>Progress</span>
                      <span style={{ fontWeight: 700, color: isCompleted ? '#16A34A' : '#2563EB' }}>{q.pct}</span>
                    </div>
                    <div style={{ height: 4, backgroundColor: '#E2E8F0', borderRadius: 2, overflow: 'hidden' }}>
                      <div
                        style={{
                          height: '100%',
                          width: q.pct,
                          backgroundColor: isCompleted ? '#16A34A' : '#2563EB',
                          borderRadius: 2
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* MAIN TABS CONTAINER */}
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
          {/* TAB HEADER */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid #E2E8F0',
              paddingBottom: '16px',
              marginBottom: '20px',
              flexWrap: 'wrap',
              gap: '12px'
            }}
          >
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                onClick={() => handleTabChange('filings')}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  backgroundColor: activeTab === 'filings' ? '#2563EB' : '#F1F5F9',
                  color: activeTab === 'filings' ? '#FFFFFF' : '#475569',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 150ms ease'
                }}
              >
                <ShieldCheck size={15} />
                <span>Statutory Filings ({COMPLIANCE_ITEMS.length})</span>
              </button>

              <button
                onClick={() => handleTabChange('licences')}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  backgroundColor: activeTab === 'licences' ? '#2563EB' : '#F1F5F9',
                  color: activeTab === 'licences' ? '#FFFFFF' : '#475569',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 150ms ease'
                }}
              >
                <Award size={15} />
                <span>Active Licences & NOCs ({LICENCES.length})</span>
              </button>

              <button
                onClick={() => handleTabChange('renewals')}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  backgroundColor: activeTab === 'renewals' ? '#2563EB' : '#F1F5F9',
                  color: activeTab === 'renewals' ? '#FFFFFF' : '#475569',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 150ms ease'
                }}
              >
                <RefreshCw size={15} />
                <span>Renewal Radar ({RENEWALS.length})</span>
              </button>

              <button
                onClick={() => handleTabChange('risk')}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  backgroundColor: activeTab === 'risk' ? '#2563EB' : '#F1F5F9',
                  color: activeTab === 'risk' ? '#FFFFFF' : '#475569',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 150ms ease'
                }}
              >
                <Activity size={15} />
                <span>Regulatory Risk Matrix</span>
              </button>
            </div>

            {activeTab === 'licences' && (
              <div style={{ position: 'relative' }}>
                <Search
                  size={14}
                  color="#94A3B8"
                  style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }}
                />
                <input
                  type="text"
                  placeholder="Filter permits..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    padding: '6px 12px 6px 30px',
                    borderRadius: '6px',
                    border: '1px solid #CBD5E1',
                    fontSize: '12px'
                  }}
                />
              </div>
            )}
          </div>

          {/* TAB 1: STATUTORY FILINGS (ENTERPRISE TABLE) */}
          {activeTab === 'filings' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <div>
                  <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
                    Statutory Obligation Register & Statutory Deadlines
                  </h4>
                  <p style={{ fontSize: '12px', color: '#64748B', marginTop: 2 }}>
                    Mandatory filings under Water, Air, Factory, and Fire statutory enactments.
                  </p>
                </div>
                <button
                  onClick={() => showToast('Exported statutory audit register.')}
                  className="btn btn-secondary btn-sm"
                >
                  Export Audit Register
                </button>
              </div>

              <EnterpriseTable
                columns={filingColumns}
                data={COMPLIANCE_ITEMS}
                searchable={false}
              />
            </div>
          )}

          {/* TAB 2: ACTIVE LICENCES & NOCS (CARD GRID) */}
          {activeTab === 'licences' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
              {filteredLicences.map((lic) => (
                <div
                  key={lic.id}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '14px',
                    padding: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                      {lic.docNumber}
                    </span>
                    <StatusChip status="completed" label="Active Permit" size="sm" />
                  </div>

                  <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#0F172A', lineHeight: 1.35, margin: 0 }}>
                    {lic.name}
                  </h3>

                  <div style={{ fontSize: '12px', color: '#64748B' }}>
                    {lic.dept}
                  </div>

                  <div style={{ padding: '10px 12px', borderRadius: '8px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '11px' }}>
                    <div>
                      <div style={{ color: '#64748B', fontFamily: 'var(--font-mono)' }}>ISSUED ON</div>
                      <div style={{ fontWeight: 600, color: '#0F172A', marginTop: 2 }}>{lic.issueDate}</div>
                    </div>
                    <div>
                      <div style={{ color: '#64748B', fontFamily: 'var(--font-mono)' }}>VALID UNTIL</div>
                      <div style={{ fontWeight: 600, color: '#16A34A', marginTop: 2 }}>{lic.expiryDate}</div>
                    </div>
                  </div>

                  <div style={{ marginTop: 'auto', paddingTop: '10px', borderTop: '1px solid #F1F5F9' }}>
                    <button
                      onClick={() => showToast(`Downloading digitally signed certificate: ${lic.docNumber}`)}
                      className="btn btn-primary btn-sm"
                      style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                    >
                      <Download size={13} />
                      <span>Download Digitally Signed Certificate</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: RENEWALS RADAR — CALENDAR EXPIRY VIEW */}
          {activeTab === 'renewals' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Expiry Band Legend */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
                    Renewal Radar — Permit Expiry Calendar
                  </h4>
                  <p style={{ fontSize: '12px', color: '#64748B', margin: '2px 0 0 0' }}>
                    Proactive 90/60/30-day early warning system. Initiate renewals before deadline to maintain uninterrupted operations.
                  </p>
                </div>
                <button
                  onClick={() => showToast('All eligible renewals pre-filled successfully using Vault documents.')}
                  className="btn btn-primary btn-sm"
                  style={{ backgroundColor: '#0F2E5C', border: 'none', display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <RefreshCw size={13} />
                  Bulk Pre-Fill Renewals
                </button>
              </div>

              {/* Urgency Band Indicators */}
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {[
                  { color: '#DC2626', bg: '#FEF2F2', border: '#FECACA', label: 'Critical: < 30 days' },
                  { color: '#D97706', bg: '#FFFBEB', border: '#FDE68A', label: 'Warning: 30–60 days' },
                  { color: '#D97706', bg: '#FEF3C7', border: '#FCD34D', label: 'Advisory: 60–90 days' },
                  { color: '#16A34A', bg: '#F0FDF4', border: '#BBF7D0', label: 'Healthy: > 90 days' },
                ].map(band => (
                  <div key={band.label} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 10px', borderRadius: '6px', backgroundColor: band.bg, border: `1px solid ${band.border}` }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: band.color }} />
                    <span style={{ fontSize: '11px', fontWeight: 600, color: band.color }}>{band.label}</span>
                  </div>
                ))}
              </div>

              {/* Renewal Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '16px' }}>
                {[
                  {
                    id: 'RNW-2026-001',
                    licenceName: 'Provisional Fire Safety NOC Renewal',
                    dept: 'Directorate of Maharashtra Fire Services (MFES)',
                    expiryDate: '01 Aug 2027',
                    daysRemaining: 334,
                    renewalFee: '₹25,000',
                    docRef: 'MFES/NOC/2026/P-849',
                    docsRequired: ['Building Occupancy Certificate', 'Fire Hydrant Flow Test Report', 'Sprinkler Inspection Form B']
                  },
                  {
                    id: 'RNW-2026-002',
                    licenceName: 'MPCB Annual Green Consent Renewal (CTO)',
                    dept: 'Maharashtra Pollution Control Board',
                    expiryDate: '31 Dec 2027',
                    daysRemaining: 485,
                    renewalFee: '₹1,50,000',
                    docRef: 'MPCB/NGP/CTO/2026/8491',
                    docsRequired: ['Annual Environmental Audit Report', 'CEMS Telemetry Calibration Certificate', 'ZLD Performance Report (Q3-Q4)']
                  },
                  {
                    id: 'RNW-2026-003',
                    licenceName: 'Factory Licence Renewal (Form 6)',
                    dept: 'Directorate of Industrial Safety & Health (DISH)',
                    expiryDate: '31 Dec 2026',
                    daysRemaining: 102,
                    renewalFee: '₹85,000',
                    docRef: 'DISH/MFR/2026/NGP-09204',
                    docsRequired: ['Factory Safety Committee Meeting Minutes', 'Chartered Structural Stability Certificate', 'Fire Egress Compliance Cert']
                  },
                  {
                    id: 'RNW-2026-004',
                    licenceName: 'Petroleum Storage Licence Renewal',
                    dept: 'PESO (Petroleum & Explosives Safety Org.)',
                    expiryDate: '15 Oct 2026',
                    daysRemaining: 25,
                    renewalFee: '₹12,000',
                    docRef: 'PESO/NGP/PSL/2026-441',
                    docsRequired: ['Tank Thickness Test Report', 'CCOE Inspector Clearance', 'Grounding Test Verification']
                  }
                ].map(rnw => {
                  const urgent = rnw.daysRemaining < 30;
                  const warning = rnw.daysRemaining >= 30 && rnw.daysRemaining < 60;
                  const advisory = rnw.daysRemaining >= 60 && rnw.daysRemaining < 90;
                  const healthy = rnw.daysRemaining >= 90;
                  const urgencyColor = urgent ? '#DC2626' : warning ? '#D97706' : advisory ? '#D97706' : '#16A34A';
                  const urgencyBg = urgent ? '#FEF2F2' : warning ? '#FFFBEB' : advisory ? '#FEF3C7' : '#F0FDF4';
                  const urgencyBorder = urgent ? '#FECACA' : warning ? '#FDE68A' : advisory ? '#FCD34D' : '#BBF7D0';
                  const urgencyLabel = urgent ? '⚠ URGENT — Act Now' : warning ? 'WARNING — Initiate Soon' : advisory ? 'ADVISORY — Plan Now' : '✓ HEALTHY';

                  // Timeline bar width
                  const barPct = Math.min(100, Math.max(5, (rnw.daysRemaining / 365) * 100));

                  return (
                    <div key={rnw.id} style={{
                      backgroundColor: '#FFFFFF',
                      border: `1px solid ${urgent ? '#FECACA' : warning ? '#FDE68A' : '#E2E8F0'}`,
                      borderRadius: '14px',
                      padding: '20px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '14px',
                      boxShadow: urgent ? '0 0 0 2px rgba(220,38,38,0.12)' : 'none'
                    }}>
                      {/* Header */}
                      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px' }}>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A', lineHeight: 1.3 }}>{rnw.licenceName}</div>
                          <div style={{ fontSize: '11px', color: '#64748B', marginTop: 3 }}>{rnw.dept}</div>
                        </div>
                        <span style={{
                          fontSize: '10px', fontWeight: 700, color: urgencyColor,
                          backgroundColor: urgencyBg, border: `1px solid ${urgencyBorder}`,
                          padding: '2px 7px', borderRadius: '5px', flexShrink: 0
                        }}>
                          {urgencyLabel}
                        </span>
                      </div>

                      {/* Expiry Timeline Bar */}
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '5px' }}>
                          <span style={{ color: '#64748B', fontFamily: 'var(--font-mono)' }}>Expires: <strong style={{ color: '#0F172A' }}>{rnw.expiryDate}</strong></span>
                          <span style={{ fontWeight: 700, color: urgencyColor, fontFamily: 'var(--font-mono)' }}>{rnw.daysRemaining} days left</span>
                        </div>
                        <div style={{ height: 8, backgroundColor: '#E2E8F0', borderRadius: 4, overflow: 'hidden' }}>
                          <div style={{
                            height: '100%', width: `${barPct}%`,
                            backgroundColor: urgencyColor, borderRadius: 4,
                            transition: 'width 0.5s ease'
                          }} />
                        </div>
                      </div>

                      {/* Required Docs (Vault Linkage) */}
                      <div>
                        <div style={{ fontSize: '10px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', marginBottom: '6px' }}>REQUIRED DOCUMENTS (FROM VAULT)</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          {rnw.docsRequired.map((doc, i) => (
                            <div key={i} style={{ fontSize: '11px', color: '#475569', display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <CheckCircle2 size={11} color="#16A34A" />
                              {doc}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Action Footer */}
                      <div style={{ paddingTop: '10px', borderTop: '1px solid #F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ fontSize: '11px', color: '#64748B' }}>Fee: <strong style={{ color: '#0F2E5C', fontFamily: 'var(--font-mono)' }}>{rnw.renewalFee}</strong></div>
                        <button
                          onClick={() => showToast(`Renewal initiated for ${rnw.licenceName}. Vault documents pre-filled. Reference: ${rnw.id}`)}
                          style={{
                            padding: '7px 14px', borderRadius: '8px', fontSize: '12px', fontWeight: 700,
                            backgroundColor: urgent ? '#DC2626' : '#0F2E5C',
                            color: '#FFFFFF', border: 'none', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', gap: '5px'
                          }}
                        >
                          <RefreshCw size={12} />
                          Start Renewal
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}


          {/* TAB 4: INTERACTIVE 3X3 RISK HEATMAP MATRIX & EXPOSURE DOSSIER */}
          {activeTab === 'risk' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Top: 3x3 Matrix Grid & Active Risk Dossier */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
                  gap: '20px',
                  alignItems: 'start'
                }}
              >
                {/* 3x3 Heatmap Grid */}
                <div
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '14px',
                    padding: '18px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A' }}>
                        3×3 STATUTORY RISK HEATMAP
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748B' }}>
                        Severity (Y-Axis: Impact) vs Probability (X-Axis)
                      </div>
                    </div>
                    <span style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
                      4 ACTIVE RISKS
                    </span>
                  </div>

                  {/* 3x3 Heatmap Cells */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {/* Column Headers: Low, Medium, High */}
                    <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr 1fr 1fr', gap: '6px', textAlign: 'center', fontSize: '10px', fontWeight: 700, color: '#64748B' }}>
                      <span />
                      <span>PROB: LOW</span>
                      <span>PROB: MED</span>
                      <span>PROB: HIGH</span>
                    </div>

                    {/* Row 1: High Impact */}
                    <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr 1fr 1fr', gap: '6px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', fontSize: '10px', fontWeight: 700, color: '#DC2626' }}>
                        HIGH IMP.
                      </div>
                      {/* High Imp, Low Prob (RSK-03) */}
                      <div
                        style={{
                          backgroundColor: '#FFFBEB',
                          border: '1px solid #FDE68A',
                          borderRadius: '8px',
                          padding: '8px',
                          minHeight: '70px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '4px'
                        }}
                      >
                        {MATRIX_RISKS.filter((r) => r.impact === 'High' && r.probability === 'Low').map((r) => (
                          <div
                            key={r.id}
                            onClick={() => setSelectedRisk(r)}
                            style={{
                              padding: '4px 6px',
                              borderRadius: '6px',
                              backgroundColor: selectedRisk.id === r.id ? '#D97706' : '#FFFFFF',
                              color: selectedRisk.id === r.id ? '#FFFFFF' : '#92400E',
                              border: '1px solid #F59E0B',
                              fontSize: '10px',
                              fontWeight: 600,
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between'
                            }}
                          >
                            <span>{r.id} ({r.dept})</span>
                            <span style={{ fontSize: '8px' }}>●</span>
                          </div>
                        ))}
                      </div>

                      {/* High Imp, Med Prob (RSK-01) */}
                      <div
                        style={{
                          backgroundColor: '#FEF2F2',
                          border: '1px solid #FECACA',
                          borderRadius: '8px',
                          padding: '8px',
                          minHeight: '70px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '4px'
                        }}
                      >
                        {MATRIX_RISKS.filter((r) => r.impact === 'High' && r.probability === 'Medium').map((r) => (
                          <div
                            key={r.id}
                            onClick={() => setSelectedRisk(r)}
                            style={{
                              padding: '4px 6px',
                              borderRadius: '6px',
                              backgroundColor: selectedRisk.id === r.id ? '#DC2626' : '#FFFFFF',
                              color: selectedRisk.id === r.id ? '#FFFFFF' : '#B91C1C',
                              border: '1px solid #EF4444',
                              fontSize: '10px',
                              fontWeight: 700,
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between'
                            }}
                          >
                            <span>{r.id} ({r.dept})</span>
                            <span style={{ fontSize: '8px' }}>⚡</span>
                          </div>
                        ))}
                      </div>

                      {/* High Imp, High Prob (None) */}
                      <div
                        style={{
                          backgroundColor: '#FEE2E2',
                          border: '1px dashed #FCA5A5',
                          borderRadius: '8px',
                          padding: '8px',
                          minHeight: '70px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '10px',
                          color: '#94A3B8'
                        }}
                      >
                        0 Critical
                      </div>
                    </div>

                    {/* Row 2: Medium Impact */}
                    <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr 1fr 1fr', gap: '6px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', fontSize: '10px', fontWeight: 700, color: '#D97706' }}>
                        MED IMP.
                      </div>
                      {/* Med Imp, Low Prob */}
                      <div
                        style={{
                          backgroundColor: '#F0FDF4',
                          border: '1px solid #BBF7D0',
                          borderRadius: '8px',
                          padding: '8px',
                          minHeight: '65px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '10px',
                          color: '#94A3B8'
                        }}
                      >
                        0 Low
                      </div>

                      {/* Med Imp, Med Prob */}
                      <div
                        style={{
                          backgroundColor: '#FEFCE8',
                          border: '1px solid #FEF08A',
                          borderRadius: '8px',
                          padding: '8px',
                          minHeight: '65px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '10px',
                          color: '#94A3B8'
                        }}
                      >
                        0 Med
                      </div>

                      {/* Med Imp, High Prob (RSK-02) */}
                      <div
                        style={{
                          backgroundColor: '#FFF7ED',
                          border: '1px solid #FED7AA',
                          borderRadius: '8px',
                          padding: '8px',
                          minHeight: '65px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '4px'
                        }}
                      >
                        {MATRIX_RISKS.filter((r) => r.impact === 'Medium' && r.probability === 'High').map((r) => (
                          <div
                            key={r.id}
                            onClick={() => setSelectedRisk(r)}
                            style={{
                              padding: '4px 6px',
                              borderRadius: '6px',
                              backgroundColor: selectedRisk.id === r.id ? '#EA580C' : '#FFFFFF',
                              color: selectedRisk.id === r.id ? '#FFFFFF' : '#C2410C',
                              border: '1px solid #F97316',
                              fontSize: '10px',
                              fontWeight: 600,
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between'
                            }}
                          >
                            <span>{r.id} ({r.dept})</span>
                            <span style={{ fontSize: '8px' }}>●</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Row 3: Low Impact */}
                    <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr 1fr 1fr', gap: '6px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', fontSize: '10px', fontWeight: 700, color: '#16A34A' }}>
                        LOW IMP.
                      </div>
                      {/* Low Imp, Low Prob (RSK-04) */}
                      <div
                        style={{
                          backgroundColor: '#F0FDF4',
                          border: '1px solid #BBF7D0',
                          borderRadius: '8px',
                          padding: '8px',
                          minHeight: '65px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '4px'
                        }}
                      >
                        {MATRIX_RISKS.filter((r) => r.impact === 'Low' && r.probability === 'Low').map((r) => (
                          <div
                            key={r.id}
                            onClick={() => setSelectedRisk(r)}
                            style={{
                              padding: '4px 6px',
                              borderRadius: '6px',
                              backgroundColor: selectedRisk.id === r.id ? '#16A34A' : '#FFFFFF',
                              color: selectedRisk.id === r.id ? '#FFFFFF' : '#15803D',
                              border: '1px solid #22C55E',
                              fontSize: '10px',
                              fontWeight: 600,
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between'
                            }}
                          >
                            <span>{r.id} ({r.dept})</span>
                            <span style={{ fontSize: '8px' }}>✓</span>
                          </div>
                        ))}
                      </div>

                      {/* Low Imp, Med Prob */}
                      <div
                        style={{
                          backgroundColor: '#F8FAFC',
                          border: '1px solid #E2E8F0',
                          borderRadius: '8px',
                          padding: '8px',
                          minHeight: '65px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '10px',
                          color: '#94A3B8'
                        }}
                      >
                        0 Low
                      </div>

                      {/* Low Imp, High Prob */}
                      <div
                        style={{
                          backgroundColor: '#F8FAFC',
                          border: '1px solid #E2E8F0',
                          borderRadius: '8px',
                          padding: '8px',
                          minHeight: '65px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '10px',
                          color: '#94A3B8'
                        }}
                      >
                        0 Low
                      </div>
                    </div>
                  </div>
                </div>

                {/* Selected Risk Exposure & Action Dossier */}
                {selectedRisk && (
                  <div
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E2E8F0',
                      borderRadius: '14px',
                      padding: '20px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                          {selectedRisk.id} • {selectedRisk.dept}
                        </span>
                        <span
                          style={{
                            fontSize: '10px',
                            padding: '1px 6px',
                            borderRadius: 4,
                            backgroundColor: selectedRisk.impact === 'High' ? '#FEF2F2' : '#FFFBEB',
                            color: selectedRisk.impact === 'High' ? '#DC2626' : '#D97706',
                            fontWeight: 700
                          }}
                        >
                          {selectedRisk.impact} Impact / {selectedRisk.probability} Prob
                        </span>
                      </div>
                    </div>

                    <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
                      {selectedRisk.title}
                    </h4>

                    {/* Penalty Exposure */}
                    <div style={{ padding: '10px 12px', borderRadius: '8px', backgroundColor: '#FEF2F2', border: '1px solid #FCA5A5' }}>
                      <div style={{ fontSize: '10px', fontWeight: 700, color: '#DC2626', fontFamily: 'var(--font-mono)' }}>
                        POTENTIAL STATUTORY PENALTY EXPOSURE
                      </div>
                      <div style={{ fontSize: '12px', fontWeight: 600, color: '#991B1B', marginTop: 2 }}>
                        {selectedRisk.penalty}
                      </div>
                    </div>

                    {/* Statute & Rule */}
                    <div style={{ fontSize: '11px', color: '#64748B' }}>
                      <strong>Statute:</strong> {selectedRisk.statute}
                    </div>

                    {/* Mitigation Protocol */}
                    <div style={{ padding: '10px 12px', borderRadius: '8px', backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0' }}>
                      <div style={{ fontSize: '10px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)' }}>
                        VERIFIED MITIGATION PROTOCOL
                      </div>
                      <div style={{ fontSize: '12px', color: '#166534', marginTop: 2, lineHeight: 1.4 }}>
                        {selectedRisk.mitigation}
                      </div>
                    </div>

                    {/* Action Button */}
                    <button
                      onClick={() => showToast(`Initiated action: ${selectedRisk.actionLabel}`)}
                      className="btn btn-primary btn-sm"
                      style={{ marginTop: '4px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                    >
                      <Sparkles size={14} />
                      <span>{selectedRisk.actionLabel}</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Bottom: Domain Risk Breakdown Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
                {RISK_CATEGORIES.map((cat, idx) => (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E2E8F0',
                      borderRadius: '12px',
                      padding: '16px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                      boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '12px', fontWeight: 600, color: '#0F172A' }}>
                        {cat.domain.split('(')[0]}
                      </span>
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 700,
                          padding: '1px 6px',
                          borderRadius: 9999,
                          backgroundColor: '#ECFDF5',
                          color: cat.color,
                          fontFamily: 'var(--font-mono)'
                        }}
                      >
                        {cat.score}/100
                      </span>
                    </div>

                    <p style={{ fontSize: '11px', color: '#64748B', lineHeight: 1.4, margin: 0 }}>
                      {cat.details}
                    </p>

                    <div
                      style={{
                        padding: '6px 10px',
                        borderRadius: '6px',
                        backgroundColor: '#FFFBEB',
                        border: '1px solid #FEF3C7',
                        fontSize: '11px',
                        color: '#92400E',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      <AlertCircle size={12} color="#D97706" style={{ flexShrink: 0 }} />
                      <span>{cat.pendingAction}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* PRE-SUBMISSION STATUTORY AUDIT MODAL */}
        <PreSubmissionChecklistModal
          isOpen={preAuditOpen}
          onClose={() => setPreAuditOpen(false)}
          targetApproval="Annual Environmental Statement (Form V) & Factory License Renewal"
        />
      </PageContainer>
    </AppShell>
  );
}
