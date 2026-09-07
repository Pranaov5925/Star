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
  Filter,
  Activity,
  AlertCircle
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import StatusChip from '../../components/ui/StatusChip';
import EnterpriseTable from '../../components/ui/EnterpriseTable';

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

export default function CompliancePage({ defaultTab = 'filings', ...props }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlTab = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState(urlTab || defaultTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [feedbackToast, setFeedbackToast] = useState(null);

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
    <AppShell breadcrumbs={['Project Command', 'Compliance & Licences Hub']} portal="entrepreneur" {...props}>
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
          badge="STATUTORY GOVERNANCE & OPERATING PERMITS"
          title="Compliance, Licences & Renewals Hub"
          description="Unified register for periodic statutory returns, verified digital operating certificates, and automated 90-day renewal tracking."
          primaryAction={{
            label: 'Export Compliance Dossier',
            icon: ShieldCheck,
            onClick: () => showToast('Exporting complete statutory compliance dossier...')
          }}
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

          {/* TAB 3: RENEWALS RADAR (ENTERPRISE TABLE) */}
          {activeTab === 'renewals' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <div>
                  <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
                    Upcoming Permit & NOC Renewals
                  </h4>
                  <p style={{ fontSize: '12px', color: '#64748B', margin: '2px 0 0 0' }}>
                    Automated 90-day early warning radar for operating permits approaching expiry.
                  </p>
                </div>
                <button
                  onClick={() => showToast('All eligible renewals pre-filled successfully.')}
                  className="btn btn-primary btn-sm"
                >
                  Bulk Pre-Fill Renewals
                </button>
              </div>

              <EnterpriseTable
                columns={renewalColumns}
                data={RENEWALS}
                searchable={false}
              />
            </div>
          )}

          {/* TAB 4: ENVIRONMENTAL & SAFETY RISK MATRIX */}
          {activeTab === 'risk' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px' }}>
              {RISK_CATEGORIES.map((cat, idx) => (
                <div
                  key={idx}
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
                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>
                      {cat.domain}
                    </span>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        padding: '2px 8px',
                        borderRadius: 9999,
                        backgroundColor: '#ECFDF5',
                        color: cat.color,
                        fontFamily: 'var(--font-mono)'
                      }}
                    >
                      {cat.score}/100 • {cat.rating}
                    </span>
                  </div>

                  <p style={{ fontSize: '12px', color: '#64748B', lineHeight: 1.5, margin: 0 }}>
                    {cat.details}
                  </p>

                  <div
                    style={{
                      padding: '8px 12px',
                      borderRadius: '8px',
                      backgroundColor: '#FFFBEB',
                      border: '1px solid #FEF3C7',
                      fontSize: '11px',
                      color: '#92400E',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <AlertCircle size={13} color="#D97706" style={{ flexShrink: 0 }} />
                    <span>{cat.pendingAction}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </PageContainer>
    </AppShell>
  );
}
