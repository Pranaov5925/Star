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
  DollarSign
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHero from '../../components/layout/PageHero';
import StatusChip from '../../components/ui/StatusChip';
import RightContextDrawer from '../../components/ui/RightContextDrawer';

/* ============================================================
   POLICY MAKER MACRO-ECONOMIC STATE DATA
   ============================================================ */

const SECTOR_DISTRIBUTION = [
  { sector: 'Electric Vehicles & Clean Tech', units: 284, investment: '₹34,500 Cr', avgSla: '14.2d', growth: '+28.4%' },
  { sector: 'Specialty Chemicals & Pharma', units: 312, investment: '₹28,200 Cr', avgSla: '18.6d', growth: '+19.2%' },
  { sector: 'Precision Auto & Heavy Engineering', units: 260, investment: '₹22,400 Cr', avgSla: '13.8d', growth: '+14.5%' },
  { sector: 'Agro & Food Processing', units: 195, investment: '₹14,800 Cr', avgSla: '12.4d', growth: '+22.0%' },
  { sector: 'Electronics & Semiconductors', units: 112, investment: '₹11,600 Cr', avgSla: '11.8d', growth: '+42.5%' },
  { sector: 'Textiles & Technical Fabrics', units: 77, investment: '₹4,200 Cr', avgSla: '15.0d', growth: '+8.4%' }
];

const INVESTMENT_TIERS = [
  { tier: 'Mega Projects (> ₹500 Cr)', count: 48, totalCapex: '₹62,400 Cr', share: '54.2%', color: '#2563EB' },
  { tier: 'Large Enterprises (₹50 Cr - ₹500 Cr)', count: 214, totalCapex: '₹36,800 Cr', share: '32.0%', color: '#3B82F6' },
  { tier: 'Medium Industries (₹10 Cr - ₹50 Cr)', count: 480, totalCapex: '₹12,400 Cr', share: '10.8%', color: '#60A5FA' },
  { tier: 'MSME Units (< ₹10 Cr)', count: 498, totalCapex: '₹3,400 Cr', share: '3.0%', color: '#93C5FD' }
];

const STATE_CORRIDORS = [
  { corridor: 'Pune - Talegaon - Chakan Corridor', district: 'Pune', units: 420, investment: '₹44,200 Cr', sla: '14.2d', health: '99.4%' },
  { corridor: 'Vidarbha Industrial Corridor (Butibori / MIHAN)', district: 'Nagpur', units: 184, investment: '₹18,600 Cr', sla: '15.8d', health: '98.4%' },
  { corridor: 'AURIC & Shendra DMIC Smart City', district: 'Sambhajinagar', units: 156, investment: '₹16,400 Cr', sla: '16.1d', health: '97.8%' },
  { corridor: 'Thane - Tarapur Chemical Belt', district: 'Palghar', units: 240, investment: '₹19,200 Cr', sla: '19.4d', health: '94.2%' },
  { corridor: 'North Maharashtra Engineering Hub (Ambad)', district: 'Nashik', units: 128, investment: '₹9,800 Cr', sla: '15.0d', health: '98.0%' },
  { corridor: 'Konkan Maritime & Petrochem Belt', district: 'Raigad', units: 112, investment: '₹6,800 Cr', sla: '18.2d', health: '95.6%' }
];

const POLICY_REFORMS = [
  {
    title: 'Automated ZLD Mass Balance Pre-Scrutiny Reform',
    dept: 'MPCB / Environment Dept',
    status: 'Active Law',
    impact: '-14 Days Average Turnaround Reduction statewide',
    description: 'Statutory mandate allowing AI OCR verification of effluent recovery calculations before officer review under Water Act Sec 25.'
  },
  {
    title: 'Parallel Directed Acyclic Graph (DAG) Routing Protocol',
    dept: 'Directorate of Industries',
    status: 'Active Law',
    impact: '₹1,200 Cr Saved in Construction Idle Capital',
    description: 'Enables simultaneous processing of DISH building plans and MSEDCL 33kV power feasibility alongside MPCB CTE scrutiny.'
  }
];

export default function PolicyDashboard(props) {
  const navigate = useNavigate();
  const [selectedCorridor, setSelectedCorridor] = useState(null);

  return (
    <AppShell breadcrumbs={['State Leadership Portal', 'Macro Observatory']} portal="policy" {...props}>
      <PageContainer>
        
        {/* ============================================================
            1. STATE LEADERSHIP MACRO-ECONOMIC HERO
            ============================================================ */}
        <PageHero
          badge="STATE OF MAHARASHTRA • CHIEF SECRETARY & PRINCIPAL SECRETARY OBSERVATORY"
          title="State Industrial Growth & Regulatory Intelligence Observatory"
          subtitle="Real-time macro-economic intelligence tracking capital mobilization, regulatory velocity, and RTS Act enforcement across all 36 Maharashtra districts."
          status="completed"
          actions={[
            { label: 'Export State Cabinet Briefing (PDF)', icon: Download, onClick: () => alert('Exporting Cabinet Briefing Dossier...'), primary: true },
            { label: 'Simulate Regulatory Reform', icon: Sliders, onClick: () => alert('Opening policy simulation model...') }
          ]}
          metrics={[
            { label: 'TOTAL REGISTERED UNITS', value: '1,240 Units', color: '#0F172A', sub: 'Across 36 Districts' },
            { label: 'REALIZED CAPITAL OUTLAY', value: '₹1.15L Cr', color: '#16A34A', sub: '+24.2% YoY Growth' },
            { label: 'STATEWIDE AVERAGE SLA', value: '15.8 Days', color: '#2563EB', sub: 'Down from 45 Statutory Days' },
            { label: 'RTS ACT COMPLIANCE', value: '98.4%', color: '#16A34A', sub: 'Zero Statutory Violations' }
          ]}
          aiSummary="Macro-Economic Insight: The Pune-Chakan and Shendra DMIC corridors account for 52.7% of all newly registered manufacturing capital in Q3 2026. Automated parallel clearance routing has accelerated factory commissioning timelines by an average of 18 calendar days statewide."
        />

        {/* ============================================================
            2. INDUSTRIAL SECTOR BREAKDOWN
            ============================================================ */}
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#0F172A' }}>
                Industrial Sector Capital Mobilization & Velocity
              </h3>
              <p style={{ fontSize: '12px', color: '#64748B' }}>
                Breakdown of active manufacturing investments across key Maharashtra industrial focus sectors.
              </p>
            </div>
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
              6 HIGH-GROWTH SECTORS
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
            {SECTOR_DISTRIBUTION.map((s, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: '#F8FAFC',
                  border: '1px solid #E2E8F0',
                  borderRadius: '12px',
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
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
                    <div style={{ color: '#64748B', fontFamily: 'var(--font-mono)' }}>AVG SLA</div>
                    <div style={{ fontWeight: 700, color: '#2563EB', fontSize: '14px', marginTop: 2 }}>{s.avgSla}</div>
                  </div>
                </div>

                <div style={{ fontSize: '11px', color: '#64748B' }}>
                  {s.units} Active Industrial Units
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================
            3. INVESTMENT TIERS & CORRIDORS MATRIX
            ============================================================ */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px' }}>
          
          {/* LEFT: STATE INDUSTRIAL CORRIDORS */}
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#0F172A' }}>
                  Maharashtra Industrial Growth Corridors
                </h3>
                <p style={{ fontSize: '12px', color: '#64748B' }}>
                  Regional hubs monitored for statutory compliance velocity.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {STATE_CORRIDORS.map((cor, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedCorridor(cor)}
                  style={{
                    padding: '14px 16px',
                    borderRadius: '10px',
                    backgroundColor: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    transition: 'all 150ms ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#2563EB';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#E2E8F0';
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <MapPin size={13} color="#2563EB" />
                      <span style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>{cor.corridor}</span>
                    </div>
                    <div style={{ fontSize: '11px', color: '#64748B', marginTop: 2 }}>
                      {cor.units} Units • {cor.district}
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A', fontFamily: 'var(--font-mono)' }}>{cor.investment}</div>
                    <div style={{ fontSize: '11px', color: '#16A34A', fontWeight: 600 }}>{cor.health} RTS Score</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: INVESTMENT SCALE TIERS */}
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#0F172A' }}>
                  Capital Scale Distribution
                </h3>
                <p style={{ fontSize: '12px', color: '#64748B' }}>
                  MSME vs Mega Project Tier Split.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {INVESTMENT_TIERS.map((tier, idx) => (
                <div key={idx} style={{ padding: '14px', borderRadius: '10px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>{tier.tier}</span>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: tier.color, fontFamily: 'var(--font-mono)' }}>{tier.share}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#64748B' }}>
                    <span>{tier.count} Registered Units</span>
                    <span style={{ fontWeight: 600, color: '#0F172A' }}>{tier.totalCapex}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ============================================================
            4. ACTIVE STATUTORY POLICY REFORMS & IMPACT
            ============================================================ */}
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <div>
              <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#0F172A' }}>
                Enacted State Regulatory Reforms & Economic Impact
              </h3>
              <p style={{ fontSize: '12px', color: '#64748B' }}>
                Direct impact of MAITRI 2.0+ regulatory orchestration on state ease of doing business.
              </p>
            </div>
            <span style={{ fontSize: '11px', color: '#16A34A', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
              ● 100% Gazette Compliant
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {POLICY_REFORMS.map((ref, idx) => (
              <div key={idx} style={{ padding: '18px', borderRadius: '12px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                    {ref.dept}
                  </span>
                  <span style={{ fontSize: '11px', fontWeight: 600, color: '#16A34A', backgroundColor: '#F0FDF4', padding: '2px 8px', borderRadius: 4 }}>
                    {ref.status}
                  </span>
                </div>
                <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#0F172A' }}>{ref.title}</h4>
                <p style={{ fontSize: '12px', color: '#64748B', lineHeight: 1.45 }}>{ref.description}</p>
                <div style={{ marginTop: 'auto', paddingTop: '8px', borderTop: '1px solid #E2E8F0', fontSize: '12px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)' }}>
                  ✓ {ref.impact}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CORRIDOR DETAIL DRAWER */}
        <RightContextDrawer
          isOpen={!!selectedCorridor}
          onClose={() => setSelectedCorridor(null)}
          title={selectedCorridor?.corridor}
          subtitle={`Corridor Observatory • ${selectedCorridor?.district} District`}
          tabs={[
            { id: 'macro', label: 'Macro Overview' },
            { id: 'investments', label: 'Capital Projects' }
          ]}
          activeTab="macro"
          footer={
            <button onClick={() => setSelectedCorridor(null)} className="btn btn-secondary btn-sm" style={{ width: '100%' }}>
              Close Corridor Observatory
            </button>
          }
        >
          {selectedCorridor && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>TOTAL REALIZED CAPEX</div>
                  <div style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A', fontFamily: 'var(--font-mono)', marginTop: 2 }}>{selectedCorridor.investment}</div>
                </div>
                <div>
                  <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>SLA COMPLIANCE</div>
                  <div style={{ fontSize: '20px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)', marginTop: 2 }}>{selectedCorridor.health}</div>
                </div>
              </div>

              <div>
                <h4 style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A', marginBottom: 4 }}>Corridor Significance</h4>
                <p style={{ fontSize: '13px', color: '#475569', lineHeight: 1.5 }}>
                  Designated as a Tier-1 high-density growth cluster under the Maharashtra Industrial Policy 2024 with direct access to Dedicated Freight Corridors (DFC) and Samruddhi Mahamarg.
                </p>
              </div>
            </div>
          )}
        </RightContextDrawer>

      </PageContainer>
    </AppShell>
  );
}
