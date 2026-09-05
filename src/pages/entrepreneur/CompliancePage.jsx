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
  Filter
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import StatusChip from '../../components/ui/StatusChip';

/* ============================================================
   DATA REGISTERS: FILINGS, LICENCES, RENEWALS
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
    daysRemaining: 334,
    status: 'pending',
    renewalFee: '₹25,000',
    urgency: 'Low (Within Safety Horizon)'
  },
  {
    id: 'RNW-2026-002',
    licenceName: 'MPCB Annual Green Consent Renewal (CTO)',
    dept: 'Maharashtra Pollution Control Board',
    expiryDate: '31 Dec 2027',
    daysRemaining: 485,
    status: 'pending',
    renewalFee: '₹1,50,000',
    urgency: 'Low'
  }
];

export default function CompliancePage({ defaultTab = 'filings', ...props }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlTab = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState(urlTab || defaultTab);
  const [searchQuery, setSearchQuery] = useState('');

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

  return (
    <AppShell breadcrumbs={['Dashboard', 'Compliance & Licences Hub']} portal="entrepreneur" {...props}>
      <PageContainer>
                {/* STREAMLINED HEADER */}
        <PageHeader
          badge="STATUTORY GOVERNANCE & OPERATING PERMITS"
          title="Compliance, Licences & Renewals Hub"
          description="Unified register for statutory returns, verified digital operating certificates, and automated 90-day renewal radar."
          primaryAction={{
            label: 'Export Audit Trail',
            icon: ShieldCheck,
            onClick: () => alert('Exporting statutory compliance dossier...')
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
            <div style={{ fontSize: '12px', color: '#64748B', marginTop: 2 }}>GPS Logs Synchronized</div>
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
            <div style={{ display: 'flex', gap: '8px' }}>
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
                  gap: '6px'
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
                  gap: '6px'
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
                  gap: '6px'
                }}
              >
                <RefreshCw size={15} />
                <span>Renewal Radar ({RENEWALS.length})</span>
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

          {/* TAB 1: STATUTORY FILINGS */}
          {activeTab === 'filings' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
                  Statutory Obligation Register & Deadlines
                </h4>
                <button onClick={() => alert('Exported statutory audit log.')} className="btn btn-secondary btn-sm">
                  Export Audit Trail
                </button>
              </div>

              <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0', textAlign: 'left', fontSize: '12px', color: '#64748B' }}>
                    <th style={{ padding: '12px 16px' }}>Code</th>
                    <th style={{ padding: '12px 16px' }}>Compliance Activity</th>
                    <th style={{ padding: '12px 16px' }}>Department</th>
                    <th style={{ padding: '12px 16px' }}>Due Date</th>
                    <th style={{ padding: '12px 16px' }}>Frequency</th>
                    <th style={{ padding: '12px 16px' }}>Status</th>
                    <th style={{ padding: '12px 16px' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPLIANCE_ITEMS.map((item) => (
                    <tr key={item.id} style={{ borderBottom: '1px solid #F1F5F9', fontSize: '13px' }}>
                      <td style={{ padding: '12px 16px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>{item.id}</td>
                      <td style={{ padding: '12px 16px', fontWeight: 600, color: '#0F172A' }}>
                        <div>{item.title}</div>
                        <div style={{ fontSize: '11px', color: '#64748B', marginTop: 2 }}>{item.rule}</div>
                      </td>
                      <td style={{ padding: '12px 16px', color: '#64748B' }}>{item.dept}</td>
                      <td style={{ padding: '12px 16px', fontWeight: 600, color: '#0F172A', fontFamily: 'var(--font-mono)' }}>{item.dueDate}</td>
                      <td style={{ padding: '12px 16px', color: '#64748B' }}>{item.frequency}</td>
                      <td style={{ padding: '12px 16px' }}>
                        <StatusChip status={item.status} size="sm" />
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        <button
                          onClick={() => alert(`Opening e-filing for ${item.id}`)}
                          className="btn btn-primary btn-sm"
                          style={{ fontSize: '11px', padding: '4px 10px' }}
                        >
                          {item.status === 'completed' ? 'View Filing' : 'File Return'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* TAB 2: ACTIVE LICENCES & NOCS */}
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
                      onClick={() => alert(`Downloading digitally signed certificate: ${lic.docNumber}`)}
                      className="btn btn-primary btn-sm"
                      style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                    >
                      <Download size={13} />
                      <span>Download Certificate</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: RENEWALS RADAR */}
          {activeTab === 'renewals' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <div>
                  <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
                    Upcoming Permit & NOC Renewals
                  </h4>
                  <p style={{ fontSize: '12px', color: '#64748B', margin: '2px 0 0 0' }}>
                    Automated early-warning radar for permits approaching expiry.
                  </p>
                </div>
                <button onClick={() => alert('All eligible renewals initiated.')} className="btn btn-primary btn-sm">
                  Bulk Pre-Fill Renewals
                </button>
              </div>

              <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0', textAlign: 'left', fontSize: '12px', color: '#64748B' }}>
                    <th style={{ padding: '12px 16px' }}>Renewal Code</th>
                    <th style={{ padding: '12px 16px' }}>Statutory Permit</th>
                    <th style={{ padding: '12px 16px' }}>Department</th>
                    <th style={{ padding: '12px 16px' }}>Expiry Date</th>
                    <th style={{ padding: '12px 16px' }}>Days Remaining</th>
                    <th style={{ padding: '12px 16px' }}>Fee</th>
                    <th style={{ padding: '12px 16px' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {RENEWALS.map((r) => (
                    <tr key={r.id} style={{ borderBottom: '1px solid #F1F5F9', fontSize: '13px' }}>
                      <td style={{ padding: '12px 16px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>{r.id}</td>
                      <td style={{ padding: '12px 16px', fontWeight: 600, color: '#0F172A' }}>{r.licenceName}</td>
                      <td style={{ padding: '12px 16px', color: '#64748B' }}>{r.dept}</td>
                      <td style={{ padding: '12px 16px', color: '#0F172A' }}>{r.expiryDate}</td>
                      <td style={{ padding: '12px 16px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)' }}>{r.daysRemaining}d</td>
                      <td style={{ padding: '12px 16px', color: '#64748B' }}>{r.renewalFee}</td>
                      <td style={{ padding: '12px 16px' }}>
                        <button onClick={() => alert(`Initiating renewal for ${r.licenceName}`)} className="btn btn-secondary btn-sm" style={{ fontSize: '11px', padding: '4px 10px' }}>
                          Renew Early
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </PageContainer>
    </AppShell>
  );
}
