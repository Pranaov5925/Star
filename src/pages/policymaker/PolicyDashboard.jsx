import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  TrendingUp,
  Building2,
  Layers,
  MapPin,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
  Download,
  Filter,
  BarChart3,
  Activity,
  Award,
  Zap,
  Globe,
  Sliders,
  DollarSign,
  Eye,
  Check
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import EnterpriseTable from '../../components/ui/EnterpriseTable';
import RightContextDrawer from '../../components/ui/RightContextDrawer';
import StatusChip from '../../components/ui/StatusChip';

const SECTOR_DISTRIBUTION = [
  { sector: 'Electric Vehicles & Clean Tech', units: 284, investment: '₹34,500 Cr', avgSla: '14.2d', growth: '+28.4%', anchor: 'Sahyadri Energy (Pune), Tata Motors' },
  { sector: 'Specialty Chemicals & Pharma', units: 312, investment: '₹28,200 Cr', avgSla: '18.6d', growth: '+19.2%', anchor: 'GreenChem (Nagpur), Aarti Industries' },
  { sector: 'Precision Auto & Heavy Engineering', units: 260, investment: '₹22,400 Cr', avgSla: '13.8d', growth: '+14.5%', anchor: 'Bharat Forge, Mahindra & Mahindra' },
  { sector: 'Agro & Food Processing', units: 195, investment: '₹14,800 Cr', avgSla: '12.4d', growth: '+22.0%', anchor: 'Marathwada Bio-Refineries, Haldirams' },
  { sector: 'Electronics & Semiconductors', units: 112, investment: '₹11,600 Cr', avgSla: '11.8d', growth: '+42.5%', anchor: 'Foxconn-Vedanta JV (Talegaon), Kaynes' },
  { sector: 'Textiles & Technical Fabrics', units: 77, investment: '₹4,200 Cr', avgSla: '15.0d', growth: '+8.4%', anchor: 'Raymond (Amravati), Welspun' }
];

const INVESTMENT_TIERS = [
  { tier: 'Mega Projects (> ₹500 Cr)', count: 48, totalCapex: '₹62,400 Cr', share: '54.2%', color: '#0F2E5C' },
  { tier: 'Large Enterprises (₹50 Cr - ₹500 Cr)', count: 214, totalCapex: '₹36,800 Cr', share: '32.0%', color: '#1E3A8A' },
  { tier: 'Medium Industries (₹10 Cr - ₹50 Cr)', count: 480, totalCapex: '₹12,400 Cr', share: '10.8%', color: '#D97706' },
  { tier: 'MSME Units (< ₹10 Cr)', count: 498, totalCapex: '₹3,400 Cr', share: '3.0%', color: '#F59E0B' }
];

const STATE_CORRIDORS = [
  { id: 'CORR-01', corridor: 'Pune - Talegaon - Chakan Corridor', district: 'Pune', units: 420, investment: '₹44,200 Cr', sla: '14.2d', health: '99.4%', status: 'completed' },
  { id: 'CORR-02', corridor: 'Vidarbha Industrial Corridor (Butibori / MIHAN)', district: 'Nagpur', units: 184, investment: '₹18,600 Cr', sla: '15.8d', health: '98.4%', status: 'completed' },
  { id: 'CORR-03', corridor: 'AURIC & Shendra DMIC Smart City', district: 'Chhatrapati Sambhajinagar', units: 156, investment: '₹16,400 Cr', sla: '16.1d', health: '97.8%', status: 'completed' },
  { id: 'CORR-04', corridor: 'Thane - Tarapur Chemical Belt', district: 'Palghar', units: 240, investment: '₹19,200 Cr', sla: '19.4d', health: '94.2%', status: 'review' },
  { id: 'CORR-05', corridor: 'North Maharashtra Engineering Hub (Ambad)', district: 'Nashik', units: 128, investment: '₹9,800 Cr', sla: '15.0d', health: '98.0%', status: 'completed' },
  { id: 'CORR-06', corridor: 'Konkan Maritime & Petrochem Belt', district: 'Raigad', units: 112, investment: '₹6,800 Cr', sla: '18.2d', health: '95.6%', status: 'completed' }
];

const POLICY_REFORMS = [
  {
    title: 'Automated ZLD Mass Balance Pre-Scrutiny Reform',
    dept: 'MPCB / Environment Dept',
    status: 'Enacted Law',
    impact: '-14 Days Average Turnaround Reduction statewide',
    description: 'Statutory mandate allowing AI OCR verification of effluent recovery calculations before officer review under Water Act Sec 25.'
  },
  {
    title: 'Parallel Directed Acyclic Graph (DAG) Routing Protocol',
    dept: 'Directorate of Industries',
    status: 'Enacted Law',
    impact: '₹1,200 Cr Saved in Construction Idle Capital',
    description: 'Enables simultaneous processing of DISH building plans and MSEDCL 33kV power feasibility alongside MPCB CTE scrutiny.'
  },
  {
    title: 'Unified Single-Window Joint Field Audit Protocol',
    dept: 'Joint Ministerial Taskforce',
    status: 'Active Law',
    impact: '48-Hour Synchronized Joint Inspection Visits',
    description: 'Prohibits piecemeal departmental factory inspections; requires single synchronized on-site audit by DISH, MPCB, and Fire officers.'
  },
  {
    title: 'Direct Benefit Transfer (DBT) Industrial Incentive Gateway',
    dept: 'Finance & Industries Dept',
    status: 'Active Law',
    impact: '₹2,480 Cr Subsidies Disbursed in Under 30 Days',
    description: 'Automated Aadhaar-linked subsidy disbursements under Maharashtra Package Scheme of Incentives (PSI 2024).'
  }
];

export default function PolicyDashboard(props) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('sectors');
  const [selectedCorridor, setSelectedCorridor] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4500);
  };

  const handleCorridorClick = (corr) => {
    setSelectedCorridor(corr);
    setDrawerOpen(true);
  };

  const corridorColumns = [
    {
      key: 'corridor',
      label: 'STRATEGIC INDUSTRIAL CORRIDOR',
      render: (val, row) => (
        <div>
          <div style={{ fontWeight: 600, fontSize: '13px', color: '#0F172A' }}>{val}</div>
          <div style={{ fontSize: '11px', color: '#64748B' }}>Primary District: {row.district}</div>
        </div>
      )
    },
    {
      key: 'investment',
      label: 'CAPITAL REALIZED',
      width: '140px',
      render: (val) => <span style={{ fontWeight: 700, color: '#0F172A', fontFamily: 'var(--font-mono)' }}>{val}</span>
    },
    {
      key: 'units',
      label: 'UNITS',
      width: '100px',
      render: (val) => <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{val}</span>
    },
    {
      key: 'sla',
      label: 'AVERAGE SLA',
      width: '120px',
      render: (val) => <span style={{ color: '#0F2E5C', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>{val}</span>
    },
    {
      key: 'health',
      label: 'CORRIDOR HEALTH',
      width: '140px',
      render: (val) => <span style={{ color: '#16A34A', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>{val}</span>
    },
    {
      key: 'status',
      label: 'STATUS',
      width: '110px',
      render: (val) => <StatusChip status={val} size="sm" />
    },
    {
      key: 'action',
      label: 'ACTION',
      width: '110px',
      sortable: false,
      render: (_, row) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleCorridorClick(row);
          }}
          className="btn btn-secondary btn-sm"
          style={{ fontSize: '11px', padding: '4px 8px', display: 'flex', alignItems: 'center', gap: '4px' }}
        >
          <Eye size={12} />
          <span>Dossier</span>
        </button>
      )
    }
  ];

  return (
    <AppShell breadcrumbs={['State Leadership Portal', 'Macro Observatory']} portal="policy" {...props}>
      <PageContainer>
        {/* TOAST FEEDBACK */}
        {toastMessage && (
          <div
            style={{
              position: 'fixed',
              top: '20px',
              right: '20px',
              zIndex: 2000,
              backgroundColor: '#0F172A',
              color: '#FFFFFF',
              padding: '12px 18px',
              borderRadius: '10px',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.25)',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '13px',
              border: '1px solid #334155',
              animation: 'slideInRight 200ms ease'
            }}
          >
            <CheckCircle2 size={18} color="#10B981" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* STREAMLINED HEADER */}
        <PageHeader
          badge="GOVERNMENT OF MAHARASHTRA • CHIEF SECRETARY & PRINCIPAL SECRETARY OBSERVATORY"
          title="State Industrial Growth & Regulatory Intelligence Radar"
          description="Real-time macro-economic intelligence tracking capital mobilization, regulatory velocity, and RTS Act enforcement across all 36 Maharashtra districts."
          primaryAction={{
            label: 'Export Cabinet Briefing (PDF)',
            icon: Download,
            onClick: () => showToast('Compiling State Cabinet Industrial Briefing Dossier (PDF)...')
          }}
          secondaryActions={[
            {
              label: 'Simulate Regulatory Reform',
              icon: Sliders,
              onClick: () => showToast('Opening Maharashtra Regulatory Simulation Model...')
            }
          ]}
        />

        {/* 4 STATE-LEVEL MACRO KPI CARDS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: 42, height: 42, borderRadius: 8, backgroundColor: 'rgba(15, 46, 92, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0F2E5C' }}>
              <Building2 size={20} />
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>TOTAL REGISTERED UNITS</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A' }}>
                1,240 Units <span style={{ fontSize: '12px', fontWeight: 400, color: '#16A34A' }}>36 Districts</span>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: 42, height: 42, borderRadius: 8, backgroundColor: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10B981' }}>
              <TrendingUp size={20} />
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>REALIZED CAPITAL OUTLAY</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#10B981' }}>
                ₹1.15L Cr <span style={{ fontSize: '12px', fontWeight: 400, color: '#16A34A' }}>+24.2% YoY</span>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: 42, height: 42, borderRadius: 8, backgroundColor: '#FFFBEB', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D97706' }}>
              <Clock size={20} />
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>STATEWIDE AVERAGE SLA</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A' }}>
                15.8 Days <span style={{ fontSize: '12px', fontWeight: 400, color: '#64748B' }}>vs 45d SLA</span>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: 42, height: 42, borderRadius: 8, backgroundColor: '#F8FAFC', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748B' }}>
              <ShieldCheck size={20} />
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>RTS ACT 2015 COMPLIANCE</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A' }}>
                98.4% <span style={{ fontSize: '12px', fontWeight: 400, color: '#10B981' }}>Zero Breaches</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 EXECUTIVE TABS */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
          {[
            { id: 'sectors', label: 'Capital Mobilization & Focus Sectors' },
            { id: 'corridors', label: 'Strategic Industrial Corridors' },
            { id: 'reforms', label: 'GR Policy Scanner & Regulatory Reforms' }
          ].map((tab) => (

            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '13px',
                fontWeight: activeTab === tab.id ? 600 : 500,
                backgroundColor: activeTab === tab.id ? '#0F2E5C' : '#FFFFFF',
                color: activeTab === tab.id ? '#FFFFFF' : '#475569',
                border: activeTab === tab.id ? '1px solid #0F2E5C' : '1px solid #E2E8F0',
                cursor: 'pointer',
                transition: 'all 150ms ease'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: SECTORS & CAPITAL TIERS */}
        {activeTab === 'sectors' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* SECTORS GRID */}
            <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#0F172A' }}>
                    Industrial Sector Capital Mobilization & Growth
                  </h3>
                  <p style={{ fontSize: '12px', color: '#64748B' }}>
                    Active manufacturing investments across key Maharashtra focus sectors.
                  </p>
                </div>
                <span style={{ fontSize: '12px', fontWeight: 700, color: '#0F2E5C', fontFamily: 'var(--font-mono)' }}>
                  6 FOCUS SECTORS
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '16px' }}>
                {SECTOR_DISTRIBUTION.map((s, idx) => (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: '#F8FAFC',
                      border: '1px solid #E2E8F0',
                      borderRadius: '12px',
                      padding: '18px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '11px', fontWeight: 700, color: '#0F2E5C', fontFamily: 'var(--font-mono)' }}>
                        SECTOR {idx + 1}
                      </span>
                      <span style={{ fontSize: '11px', fontWeight: 700, color: '#16A34A', backgroundColor: '#F0FDF4', padding: '2px 8px', borderRadius: 4, fontFamily: 'var(--font-mono)' }}>
                        {s.growth} YoY
                      </span>
                    </div>

                    <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#0F172A' }}>{s.sector}</h4>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '11px', paddingTop: '6px', borderTop: '1px solid #E2E8F0' }}>
                      <div>
                        <div style={{ color: '#64748B', fontFamily: 'var(--font-mono)' }}>TOTAL CAPEX</div>
                        <div style={{ fontWeight: 700, color: '#0F172A', fontSize: '14px', marginTop: 2 }}>{s.investment}</div>
                      </div>
                      <div>
                        <div style={{ color: '#64748B', fontFamily: 'var(--font-mono)' }}>UNITS / TURNAROUND</div>
                        <div style={{ fontWeight: 600, color: '#0F2E5C', fontSize: '12px', marginTop: 2 }}>{s.units} units • {s.avgSla}</div>
                      </div>
                    </div>

                    <div style={{ fontSize: '11px', color: '#64748B', marginTop: 2 }}>
                      Anchor: <strong style={{ color: '#334155' }}>{s.anchor}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CAPITAL TIERS DISTRIBUTION */}
            <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
              <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#0F172A', marginBottom: 4 }}>
                Capital Scale & Enterprise Distribution
              </h3>
              <p style={{ fontSize: '12px', color: '#64748B', marginBottom: 16 }}>
                Breakdown of project volume by capital expenditure bracket.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
                {INVESTMENT_TIERS.map((tier, idx) => (
                  <div key={idx} style={{ padding: '16px', borderRadius: '10px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: '12px', fontWeight: 600, color: '#0F172A' }}>{tier.tier}</div>
                    <div style={{ fontSize: '18px', fontWeight: 700, color: '#0F2E5C', marginTop: 4 }}>{tier.totalCapex}</div>
                    <div style={{ fontSize: '12px', color: '#64748B', marginTop: 2 }}>{tier.count} Units • {tier.share} of state capex</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: STRATEGIC CORRIDORS */}
        {activeTab === 'corridors' && (
          <EnterpriseTable
            columns={corridorColumns}
            data={STATE_CORRIDORS}
            onRowClick={handleCorridorClick}
            title="Strategic Industrial Corridors of Maharashtra"
            emptyMessage="No corridor data found."
            pageSize={6}
          />
        )}

        {/* TAB 3: REGULATORY REFORMS & IMPACT */}
        {activeTab === 'reforms' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* LIVE GOVERNMENT RESOLUTION (GR) POLICY SCANNER CARD */}
            <div style={{ backgroundColor: '#0F172A', color: '#FFFFFF', borderRadius: '16px', padding: '20px', border: '1px solid #334155', boxShadow: '0 10px 25px rgba(0, 0, 0, 0.25)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '12px', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ padding: '8px', borderRadius: '10px', backgroundColor: 'rgba(245, 158, 11, 0.15)', border: '1px solid rgba(245, 158, 11, 0.3)', color: '#F59E0B' }}>
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 700, color: '#F8FAFC', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span>GR Policy Change Scanner & Impact Engine</span>
                      <span style={{ fontSize: '10px', backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10B981', padding: '2px 8px', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                        Active Simulation: PSI 2025
                      </span>
                    </div>
                    <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: 2 }}>
                      Simulate modifying Maharashtra industrial policy thresholds to instantly identify newly eligible units & capital unlocked across districts.
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => showToast('GR Simulation Executed: 247 newly eligible industrial units identified in Nagpur, Chandrapur & Amravati!')}
                  style={{
                    backgroundColor: '#0F2E5C',
                    color: '#FFFFFF',
                    fontSize: '12px',
                    fontWeight: 600,
                    padding: '8px 16px',
                    borderRadius: '8px',
                    border: 'none',
                    cursor: 'pointer',
                    marginLeft: 'auto'
                  }}
                >
                  Run Live Policy Simulation
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', paddingTop: '12px', borderTop: '1px solid #1E293B' }}>
                <div style={{ backgroundColor: '#1E293B', padding: '12px', borderRadius: '10px' }}>
                  <span style={{ fontSize: '10px', color: '#94A3B8', display: 'block', uppercase: 'true' }}>POLICY AMENDMENT</span>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: '#F8FAFC' }}>Ultra-Mega Threshold: ₹50 Cr ➔ ₹40 Cr</span>
                </div>
                <div style={{ backgroundColor: '#1E293B', padding: '12px', borderRadius: '10px' }}>
                  <span style={{ fontSize: '10px', color: '#94A3B8', display: 'block', uppercase: 'true' }}>NEWLY ELIGIBLE UNITS</span>
                  <span style={{ fontSize: '16px', fontWeight: 700, color: '#10B981' }}>247 Industrial Units</span>
                </div>
                <div style={{ backgroundColor: '#1E293B', padding: '12px', borderRadius: '10px' }}>
                  <span style={{ fontSize: '10px', color: '#94A3B8', display: 'block', uppercase: 'true' }}>CAPITAL UNLOCKED</span>
                  <span style={{ fontSize: '16px', fontWeight: 700, color: '#38BDF8' }}>₹3,420 Crore</span>
                </div>
                <div style={{ backgroundColor: '#1E293B', padding: '12px', borderRadius: '10px' }}>
                  <span style={{ fontSize: '10px', color: '#94A3B8', display: 'block', uppercase: 'true' }}>TOP BENEFICIARY</span>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: '#F59E0B' }}>Vidarbha D+ Districts (Nagpur 62)</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '20px' }}>
            {POLICY_REFORMS.map((ref, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '16px',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#0F2E5C', fontFamily: 'var(--font-mono)' }}>
                    {ref.dept}
                  </span>
                  <span style={{ fontSize: '11px', fontWeight: 600, color: '#16A34A', backgroundColor: '#F0FDF4', padding: '2px 8px', borderRadius: 4 }}>
                    {ref.status}
                  </span>
                </div>

                <h4 style={{ fontSize: '16px', fontWeight: 600, color: '#0F172A' }}>
                  {ref.title}
                </h4>

                <div style={{ padding: '8px 12px', borderRadius: '8px', backgroundColor: 'rgba(15, 46, 92, 0.06)', border: '1px solid #CBD5E1', fontSize: '12px', color: '#0F2E5C', fontWeight: 600 }}>
                  Impact: {ref.impact}
                </div>

                <p style={{ fontSize: '12px', color: '#64748B', lineHeight: 1.5 }}>
                  {ref.description}
                </p>
              </div>
            ))}
          </div>
          </div>
        )}

        {/* CONTEXTUAL CORRIDOR DRAWER */}
        {selectedCorridor && (
          <RightContextDrawer
            isOpen={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            title={selectedCorridor.corridor}
            subtitle={`Primary District: ${selectedCorridor.district} • Investment: ${selectedCorridor.investment}`}
            width="480px"
            tabs={[
              { id: 'overview', label: 'Corridor Overview' },
              { id: 'infra', label: 'Infrastructure Readiness' },
              { id: 'anchor', label: 'Anchor Clusters' }
            ]}
            activeTab="overview"
            onTabChange={() => {}}
            footer={
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                <span style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
                  SLA Score: {selectedCorridor.health}
                </span>
                <button
                  onClick={() => {
                    showToast(`Exported strategic corridor dossier for ${selectedCorridor.corridor}.`);
                  }}
                  className="btn btn-primary btn-sm"
                  style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <Download size={13} />
                  <span>Download Corridor Dossier</span>
                </button>
              </div>
            }
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ padding: '14px', borderRadius: '10px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>TOTAL REALIZED INVESTMENT</div>
                <div style={{ fontSize: '22px', fontWeight: 700, color: '#0F172A', marginTop: 4 }}>{selectedCorridor.investment}</div>
                <div style={{ fontSize: '12px', color: '#10B981', marginTop: 2 }}>{selectedCorridor.units} Active Industrial Plants</div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div style={{ padding: '12px', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: '10px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>AVERAGE SLA</div>
                  <div style={{ fontSize: '16px', fontWeight: 700, color: '#0F2E5C', marginTop: 2 }}>{selectedCorridor.sla}</div>
                </div>
                <div style={{ padding: '12px', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: '10px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>HEALTH SCORE</div>
                  <div style={{ fontSize: '16px', fontWeight: 700, color: '#16A34A', marginTop: 2 }}>{selectedCorridor.health}</div>
                </div>
              </div>

              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', marginBottom: 6 }}>INFRASTRUCTURE CONNECTIVITY</div>
                <p style={{ fontSize: '12px', color: '#475569', lineHeight: 1.5 }}>
                  Direct access to Samruddhi Mahamarg expressway corridor, dedicated 220kV power substations, and central effluent treatment plants (CETP).
                </p>
              </div>
            </div>
          </RightContextDrawer>
        )}
      </PageContainer>
    </AppShell>
  );
}
