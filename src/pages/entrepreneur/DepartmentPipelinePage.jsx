import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Layers,
  Building,
  Droplet,
  Flame,
  ShieldCheck,
  Zap,
  Building2,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  RefreshCw,
  Database,
  FileCheck,
  Share2
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHero from '../../components/layout/PageHero';
import { useProject } from '../../context/ProjectContext';

const DEPARTMENTS = [
  {
    id: 'MIDC',
    name: 'Maharashtra Industrial Development Corporation',
    code: 'MIDC',
    color: '#B45309',
    icon: Building,
    role: 'Land Allotment, Cadastral Zoning & Industrial Water Supply',
    status: 'completed',
    statusLabel: 'Stage Certified (Lease Executed)',
    syncActive: true,
    dataReused: [
      { field: 'Plot Cadastral Area', value: '12.50 Acres (Plot C-14, Butibori Phase II)' },
      { field: 'Registered 95-Yr Lease', value: 'Deed #LD-8491 (Sub-Registrar Nagpur)' },
      { field: 'Water Allocation', value: '200 KLD Sanctioned from Headworks' }
    ],
    dependentClearance: 'MPCB CTE & Fire Provisional NOC'
  },
  {
    id: 'MPCB',
    name: 'Maharashtra Pollution Control Board',
    code: 'MPCB',
    color: '#D97706',
    icon: Droplet,
    role: 'Water (Sec 25), Air (Sec 21) & Hazardous Waste Authorization',
    status: 'query',
    statusLabel: 'Query Clarification Submitted (Desk Scrutiny)',
    syncActive: true,
    dataReused: [
      { field: 'Pollution Classification', value: 'Red Category (ZLD Chemical Synthesis)' },
      { field: 'Effluent Mass Balance', value: '45 KLD RO Permeate + MEE Zero Discharge' },
      { field: 'Hazardous Waste CHWTSDF', value: 'MEPL Ranjangaon #991 Tied-up' }
    ],
    dependentClearance: 'Unblocks DISH Factory Plan & Joint Field Audit'
  },
  {
    id: 'MFES',
    name: 'Directorate of Maharashtra Fire Services',
    code: 'MFES',
    color: '#059669',
    icon: Flame,
    role: 'Provisional Fire NOC & Hydrant Ring Setback Verification',
    status: 'completed',
    statusLabel: 'Provisional NOC Issued (#P-849)',
    syncActive: true,
    dataReused: [
      { field: 'Peripheral Setback', value: '6.2m East / 7.1m North (50T Ladder Tender Access)' },
      { field: 'Fire Hydrant Deluge', value: '150mm Ring Main + 250,000L Underground Static Tank' },
      { field: 'Travel Distance', value: 'Max 24.5m to Pressurized Exit Staircase' }
    ],
    dependentClearance: 'Incorporated into DISH Building Plan'
  },
  {
    id: 'DISH',
    name: 'Directorate of Industrial Safety & Health',
    code: 'DISH',
    color: '#D97706',
    icon: ShieldCheck,
    role: 'Factories Act 1948 Section 6 Structural Plan & Form 4 License',
    status: 'review',
    statusLabel: 'Under Desk Scrutiny (14d Remaining)',
    syncActive: true,
    dataReused: [
      { field: 'Structural Stability', value: 'Empanelled Chartered Engineer Cert #SE-491' },
      { field: 'Worker Capacity', value: '150 Occupants (Shift peak 90 operators)' },
      { field: 'Solvent Yard Ventilation', value: 'Flame-proof Class 1 Div 1 Electrical Fixtures' }
    ],
    dependentClearance: 'Unblocks Civil Erection & Equipment Installation'
  },
  {
    id: 'MSEDCL',
    name: 'Maharashtra State Electricity Distribution Co.',
    code: 'MSEDCL',
    color: '#EA580C',
    icon: Zap,
    role: '33kV Dedicated Express Feeder & HT Substation Safety',
    status: 'pending',
    statusLabel: 'Feasibility Ready (Starts with Phase 3)',
    syncActive: true,
    dataReused: [
      { field: 'Sanctioned Load', value: '750 kVA Connected (Express 33kV Feeder)' },
      { field: 'Transformer Yard Footprint', value: '180 sq.m dedicated substation yard' },
      { field: 'Earth Pit Resistance', value: '< 1.0 Ohm grid specification' }
    ],
    dependentClearance: 'Prerequisite for Power Charging & Commissioning'
  },
  {
    id: 'DI',
    name: 'Directorate of Industries (Incentives & Schemes)',
    code: 'DI (Govt of MH)',
    color: '#059669',
    icon: Building2,
    role: 'Package Scheme of Incentives (PSI 2024) & RTS 2015 Oversight',
    status: 'pending',
    statusLabel: 'Eligible Post Commercial Commissioning',
    syncActive: true,
    dataReused: [
      { field: 'Eligible Capital Investment', value: '₹85.00 Cr (Group D+ Zone Vidarbha)' },
      { field: 'Projected Subsidy Benefit', value: '60% Gross Capital Subsidy (₹51.00 Cr)' },
      { field: 'Electricity Duty Waiver', value: '100% Exemption for 10 Years' }
    ],
    dependentClearance: 'Triggered upon CTO & Form 4 License issuance'
  }
];

export default function DepartmentPipelinePage(props) {
  const navigate = useNavigate();
  const { activeProject, updateClearanceStatus } = useProject();
  const [selectedDept, setSelectedDept] = useState(DEPARTMENTS[1]); // MPCB
  const [testSimulating, setTestSimulating] = useState(false);

  const handleSimulateApprove = () => {
    setTestSimulating(true);
    setTimeout(() => {
      setTestSimulating(false);
      if (updateClearanceStatus) {
        updateClearanceStatus('CLR-MPCB-08491', 'approved', 'Simulated approval from Department Pipeline Interconnection.');
      }
    }, 500);
  };

  return (
    <AppShell breadcrumbs={['System Connectivity', 'Interconnected Pipeline']} portal="entrepreneur" {...props}>
      <PageContainer>
        <PageHero
          badge="MAITRI 2.0 • INTERCONNECTED REGULATORY ECOSYSTEM"
          badgeIcon={Layers}
          title="End-to-End Department Interconnection Pipeline"
          subtitle="Verifies the end-to-end data flow across all 6 statutory departments: MIDC, MPCB, MFES, DISH, MSEDCL, and Directorate of Industries. Demonstrates single-window data reuse cutting duplicate entries by 60%."
          actions={[
            {
              label: 'Approval Highway',
              icon: ArrowRight,
              onClick: () => navigate('/approval-navigator'),
              primary: true
            },
            {
              label: 'Officer Scrutiny Queue',
              icon: ShieldCheck,
              onClick: () => navigate('/officer')
            }
          ]}
          metrics={[
            { label: 'CONNECTED DEPTS', value: '6 of 6 Active', color: '#D97706', sub: 'Zero Data Silos' },
            { label: 'DATA REUSE RATE', value: '64.8% Auto-Filled', color: '#059669', sub: 'Master Project Dossier' },
            { label: 'CROSS-SYNC STATUS', value: 'HSM Cryptographic', color: '#B45309', sub: 'Real-Time Webhook Bus' },
            { label: 'RTS COMPLIANCE', value: '100% On-Time', color: '#059669', sub: 'Maharashtra RTS Act 2015' }
          ]}
        />

        {/* INTERCONNECTION TOPOLOGY STRIP */}
        <div
          style={{
            marginTop: '20px',
            marginBottom: '24px',
            padding: '14px 20px',
            backgroundColor: '#FFFBEB',
            border: '1px solid #FCD34D',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Share2 size={18} color="#D97706" />
            <div style={{ fontSize: '12px', color: '#78350F' }}>
              <strong>Single Source of Truth: </strong>
              <span>
                Project profile of <strong>{activeProject?.name || 'GreenChem Chemical Plant'}</strong> (₹85.00 Cr, 12.5 Acres, Red ZLD) synchronizes across all departmental scrutiny desks in real time.
              </span>
            </div>
          </div>
          <button
            onClick={() => navigate('/document-vault')}
            className="btn btn-sm"
            style={{
              backgroundColor: '#D97706',
              color: '#FFFFFF',
              fontSize: '11px',
              padding: '6px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 2px 6px rgba(217, 119, 6, 0.3)'
            }}
          >
            <span>Inspect Master Dossier</span>
            <ArrowRight size={13} />
          </button>
        </div>

        {/* INTERCONNECTED DEPARTMENT GRID */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: '20px',
            marginBottom: '28px'
          }}
        >
          {DEPARTMENTS.map((dept) => {
            const Icon = dept.icon;
            const isSelected = selectedDept.id === dept.id;
            const isDone = dept.status === 'completed';
            const isQuery = dept.status === 'query';

            return (
              <div
                key={dept.id}
                onClick={() => setSelectedDept(dept)}
                className="gov-card"
                style={{
                  borderTop: `3px solid ${isDone ? '#059669' : isQuery ? '#D97706' : '#EA580C'}`,
                  cursor: 'pointer',
                  borderColor: isSelected ? '#D97706' : undefined,
                  boxShadow: isSelected ? '0 6px 18px rgba(217, 119, 6, 0.2)' : undefined,
                  transition: 'all 150ms ease'
                }}
              >
                <div className="gov-card-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '6px',
                        backgroundColor: '#FFFBEB',
                        color: '#D97706',
                        border: '1px solid #FDE68A',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Icon size={16} />
                    </div>
                    <div>
                      <strong style={{ fontSize: '13px', color: '#92400E' }}>{dept.code}</strong>
                      <span style={{ fontSize: '10px', color: '#64748B', display: 'block' }}>
                        {isDone ? 'Certified' : isQuery ? 'Query Under Review' : 'Active Channel'}
                      </span>
                    </div>
                  </div>

                  <span
                    style={{
                      fontSize: '10px',
                      fontWeight: 700,
                      padding: '2px 6px',
                      borderRadius: '4px',
                      backgroundColor: isDone ? '#ECFDF5' : isQuery ? '#FFFBEB' : '#F1F5F9',
                      color: isDone ? '#047857' : isQuery ? '#B45309' : '#475569',
                      fontFamily: 'var(--font-mono)'
                    }}
                  >
                    {isDone ? 'CERTIFIED' : isQuery ? 'QUERY DESK' : 'PENDING'}
                  </span>
                </div>

                <div className="gov-card-body" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <p style={{ fontSize: '12px', color: '#334155', margin: 0, lineHeight: 1.4 }}>
                    {dept.role}
                  </p>

                  <div style={{ backgroundColor: '#F8FAFC', padding: '8px 10px', borderRadius: '6px', border: '1px solid #E2E8F0', fontSize: '11px' }}>
                    <span style={{ color: '#64748B', display: 'block', marginBottom: '4px' }}>Reused Project Parameters:</span>
                    {dept.dataReused.map((data, idx) => (
                      <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2px' }}>
                        <span style={{ color: '#64748B' }}>{data.field}:</span>
                        <strong style={{ color: '#0F172A', maxWidth: '60%', textAlign: 'right', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                          {data.value}
                        </strong>
                      </div>
                    ))}
                  </div>

                  <div style={{ fontSize: '11px', color: '#78716C', borderTop: '1px solid #E7E5E4', paddingTop: '8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span>Pipeline Hand-off:</span>
                    <strong style={{ color: '#D97706' }}>{dept.dependentClearance.split('&')[0]}</strong>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </PageContainer>
    </AppShell>
  );
}
