import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart3,
  TrendingUp,
  ShieldCheck,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Users,
  Building2,
  Layers,
  MapPin,
  Sparkles,
  ArrowRight,
  Download,
  Filter,
  Check,
  ChevronRight,
  Droplet,
  Flame,
  Zap,
  Activity,
  AlertCircle
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHero from '../../components/layout/PageHero';
import StatusChip from '../../components/ui/StatusChip';
import RightContextDrawer from '../../components/ui/RightContextDrawer';

/* ============================================================
   DATA DEFINITIONS FOR DEPARTMENT HEAD OBSERVATORY
   ============================================================ */

const FUNNEL_STAGES = [
  { stage: '1. Applications Submitted', count: 142, drop: '0%' },
  { stage: '2. Under Scrutiny', count: 128, drop: '-9.8%' },
  { stage: '3. Documents Verified', count: 114, drop: '-10.9%' },
  { stage: '4. Joint Inspection', count: 96, drop: '-15.7%' },
  { stage: '5. Ready for Sanction', count: 88, drop: '-8.3%' },
  { stage: '6. Approved & Dispatched', count: 84, drop: '95.4% Conversion' }
];

const BOTTLENECKS = [
  {
    id: 'BOT-MPCB-01',
    dept: 'MPCB (Pollution Control)',
    title: 'Zero Liquid Discharge (ZLD) RO Recovery Calculations',
    affectedApps: '14 Applications Delayed',
    avgDelay: '+6.4 Days',
    priority: 'Critical',
    reason: 'Manual engineering review of RO permeate mass balance diagrams creates desk queuing.',
    aiRecommendation: 'Activate automated AI Vector OCR pre-validation for ZLD P&ID flowsheets to eliminate officer calculation steps.'
  },
  {
    id: 'BOT-DISH-02',
    dept: 'DISH (Industrial Safety)',
    title: 'Chartered Structural Stability Certificate Validation',
    affectedApps: '8 Applications Delayed',
    avgDelay: '+4.2 Days',
    priority: 'High',
    reason: 'Waiting for physical verification of chartered engineer council registration numbers.',
    aiRecommendation: 'Direct API integration with Council of Architecture and IEI database for instant pre-clearance.'
  }
];

const OFFICER_PERFORMANCE = [
  {
    name: 'Shri Rajendra Joshi',
    role: 'Joint Director (DISH)',
    assigned: 18,
    completed: 16,
    pending: 2,
    avgDays: '11.4 Days',
    slaScore: '98.4%',
    workload: 88,
    status: 'Optimal'
  },
  {
    name: 'Shri S. Patil',
    role: 'Sub-Regional Officer (MPCB)',
    assigned: 24,
    completed: 20,
    pending: 4,
    avgDays: '14.2 Days',
    slaScore: '96.0%',
    workload: 92,
    status: 'High Workload'
  },
  {
    name: 'Er. Rajesh Shinde',
    role: 'Senior Field Inspector',
    assigned: 14,
    completed: 13,
    pending: 1,
    avgDays: '4.8 Days',
    slaScore: '100%',
    workload: 75,
    status: 'Optimal'
  },
  {
    name: 'Shri P. V. Kulkarni',
    role: 'Executive Engineer (MSEDCL)',
    assigned: 16,
    completed: 14,
    pending: 2,
    avgDays: '16.5 Days',
    slaScore: '94.8%',
    workload: 80,
    status: 'Optimal'
  }
];

const DISTRICT_SLA_HEATMAP = [
  { district: 'Pune (Chakan / Talegaon)', apps: 420, avgDays: '14.2d', slaScore: '99.2%', breaches: 0, status: 'Leading' },
  { district: 'Nagpur (Butibori / MIHAN)', apps: 184, avgDays: '15.8d', slaScore: '98.4%', breaches: 0, status: 'Optimal' },
  { district: 'Chhatrapati Sambhajinagar (Shendra)', apps: 156, avgDays: '16.1d', slaScore: '97.8%', breaches: 1, status: 'Optimal' },
  { district: 'Thane & Palghar (Tarapur)', apps: 240, avgDays: '19.4d', slaScore: '94.2%', breaches: 2, status: 'Review' },
  { district: 'Nashik (Ambad / Sinnar)', apps: 128, avgDays: '15.0d', slaScore: '98.0%', breaches: 0, status: 'Optimal' },
  { district: 'Raigad (Roha / Patalganga)', apps: 172, avgDays: '18.2d', slaScore: '95.6%', breaches: 1, status: 'Optimal' }
];

export default function DepartmentDashboard(props) {
  const navigate = useNavigate();
  const [selectedDistrict, setSelectedDistrict] = useState(null);

  return (
    <AppShell breadcrumbs={['Department Head Portal', 'Observatory']} portal="department" {...props}>
      <PageContainer>
        
        {/* ============================================================
            1. DEPARTMENT COMMAND HERO
            ============================================================ */}
        <PageHero
          badge="MAHARASHTRA REGULATORY OPERATIONS COMMAND"
          title="Dr. Anita Kulkarni — Regional Department Observatory"
          subtitle="Maharashtra Pollution Control Board (MPCB) & Joint Regulatory Taskforce • Vidarbha & Marathwada Zones"
          status="completed"
          actions={[
            { label: 'Export Departmental Performance Report', icon: Download, onClick: () => alert('Generating monthly performance PDF...'), primary: true },
            { label: 'Review Critical Bottlenecks', icon: AlertTriangle, onClick: () => alert('Filtering to 2 active bottlenecks...') }
          ]}
          metrics={[
            { label: 'PROCESSED THIS MONTH', value: '142 Dossiers', color: '#0F172A', sub: '95.4% Approval Conversion' },
            { label: 'STATUTORY SLA COMPLIANCE', value: '98.4%', color: '#16A34A', sub: 'Zero Statutory Violations' },
            { label: 'AVERAGE APPROVAL TIME', value: '15.8 Days', color: '#2563EB', sub: 'Statutory SLA: 45 Days' },
            { label: 'ACTIVE OFFICER WORKFORCE', value: '18 Officers', color: '#0F172A', sub: '91% Optimal Load' }
          ]}
          aiSummary="Operational Intelligence: Nagpur MIDC processing velocity improved by 18% following the deployment of automated ZLD mass balance pre-scrutiny. Desk 4 requires re-allocation of 2 officers to prevent weekend query backlog."
        />

        {/* ============================================================
            2. APPROVAL PIPELINE FUNNEL & BOTTLENECK RADAR
            ============================================================ */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))', minWidth: 0, gap: '24px' }}>
          
          {/* LEFT: APPROVAL FUNNEL */}
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#0F172A' }}>
                  Statutory Clearance Velocity Funnel
                </h3>
                <p style={{ fontSize: '12px', color: '#64748B' }}>
                  Progression from initial single-window filing to digital certificate issuance.
                </p>
              </div>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)' }}>
                95.4% Conversion
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {FUNNEL_STAGES.map((fn, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '12px 16px',
                    borderRadius: '8px',
                    backgroundColor: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: 24, height: 24, borderRadius: '50%', backgroundColor: '#2563EB', color: '#fff', fontSize: '11px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {idx + 1}
                    </div>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>{fn.stage}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <span style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A', fontFamily: 'var(--font-mono)' }}>{fn.count} Units</span>
                    <span style={{ fontSize: '11px', color: idx === 0 ? '#64748B' : idx === 5 ? '#16A34A' : '#EA580C', fontFamily: 'var(--font-mono)', minWidth: '70px', textAlign: 'right' }}>
                      {fn.drop}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: CRITICAL BOTTLENECK RADAR */}
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#0F172A' }}>
                  AI Bottleneck Early Warning Radar
                </h3>
                <p style={{ fontSize: '12px', color: '#64748B' }}>
                  Identified regulatory friction points across departmental desks.
                </p>
              </div>
              <span style={{ fontSize: '11px', fontWeight: 700, color: '#DC2626', backgroundColor: '#FEF2F2', padding: '2px 8px', borderRadius: 4, fontFamily: 'var(--font-mono)' }}>
                2 ACTION ALERTS
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {BOTTLENECKS.map((b) => (
                <div
                  key={b.id}
                  style={{
                    padding: '16px',
                    borderRadius: '12px',
                    backgroundColor: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#DC2626', fontFamily: 'var(--font-mono)' }}>
                      {b.dept} • {b.priority}
                    </span>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#EA580C', fontFamily: 'var(--font-mono)' }}>
                      {b.avgDelay} Avg Delay
                    </span>
                  </div>

                  <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A' }}>
                    {b.title}
                  </h4>

                  <p style={{ fontSize: '12px', color: '#64748B', lineHeight: 1.4 }}>
                    {b.reason}
                  </p>

                  <div style={{ padding: '8px 10px', borderRadius: '6px', backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE', fontSize: '11px', color: '#1E40AF', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Sparkles size={13} style={{ flexShrink: 0 }} />
                    <span><strong>AI Action:</strong> {b.aiRecommendation}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ============================================================
            3. DISTRICT SLA PERFORMANCE MATRIX
            ============================================================ */}
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <div>
              <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#0F172A' }}>
                District-Wise Statutory SLA Performance Matrix
              </h3>
              <p style={{ fontSize: '12px', color: '#64748B' }}>
                Multi-corridor compliance tracking under Maharashtra RTS Act 2015.
              </p>
            </div>
            <button onClick={() => alert('Exported district matrix.')} className="btn btn-secondary btn-sm">
              Export District Matrix
            </button>
          </div>

          <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0', textAlign: 'left', fontSize: '12px', color: '#64748B' }}>
                <th style={{ padding: '12px 14px' }}>Industrial Corridor & District</th>
                <th style={{ padding: '12px 14px' }}>Active Applications</th>
                <th style={{ padding: '12px 14px' }}>Avg Processing SLA</th>
                <th style={{ padding: '12px 14px' }}>RTS SLA Adherence</th>
                <th style={{ padding: '12px 14px' }}>Statutory Breaches</th>
                <th style={{ padding: '12px 14px' }}>Corridor Health</th>
                <th style={{ padding: '12px 14px' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {DISTRICT_SLA_HEATMAP.map((dist, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid #F1F5F9', fontSize: '13px' }}>
                  <td style={{ padding: '12px 14px', fontWeight: 600, color: '#0F172A' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <MapPin size={14} color="#2563EB" />
                      <span>{dist.district}</span>
                    </div>
                  </td>
                  <td style={{ padding: '12px 14px', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{dist.apps} Units</td>
                  <td style={{ padding: '12px 14px', fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#2563EB' }}>{dist.avgDays}</td>
                  <td style={{ padding: '12px 14px' }}>
                    <span style={{ fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)' }}>{dist.slaScore}</span>
                  </td>
                  <td style={{ padding: '12px 14px' }}>
                    <span style={{ fontWeight: 700, color: dist.breaches > 0 ? '#DC2626' : '#16A34A', fontFamily: 'var(--font-mono)' }}>
                      {dist.breaches} Breaches
                    </span>
                  </td>
                  <td style={{ padding: '12px 14px' }}>
                    <span style={{ fontSize: '11px', padding: '2px 8px', borderRadius: 4, backgroundColor: dist.status === 'Leading' ? '#F0FDF4' : '#EFF6FF', color: dist.status === 'Leading' ? '#166534' : '#2563EB', fontWeight: 600 }}>
                      {dist.status}
                    </span>
                  </td>
                  <td style={{ padding: '12px 14px' }}>
                    <button onClick={() => setSelectedDistrict(dist)} className="btn btn-ghost btn-sm" style={{ color: '#2563EB' }}>
                      Inspect Corridor
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ============================================================
            4. OFFICER WORKLOAD & PRODUCTIVITY REGISTER
            ============================================================ */}
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <div>
              <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#0F172A' }}>
                Officer Workload & Scrutiny Productivity
              </h3>
              <p style={{ fontSize: '12px', color: '#64748B' }}>
                Individual desk officer velocity and statutory clearance performance.
              </p>
            </div>
            <span style={{ fontSize: '11px', color: '#16A34A', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
              ● 100% Active Officer Sync
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            {OFFICER_PERFORMANCE.map((off, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: '#F8FAFC',
                  border: '1px solid #E2E8F0',
                  borderRadius: '12px',
                  padding: '18px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}
              >
                <div>
                  <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#0F172A' }}>{off.name}</h4>
                  <div style={{ fontSize: '11px', color: '#64748B' }}>{off.role}</div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '11px' }}>
                  <div style={{ padding: '8px', backgroundColor: '#FFFFFF', borderRadius: 6, border: '1px solid #E2E8F0' }}>
                    <div style={{ color: '#64748B', fontFamily: 'var(--font-mono)' }}>ASSIGNED</div>
                    <div style={{ fontWeight: 700, color: '#0F172A', fontSize: '13px', marginTop: 2 }}>{off.assigned}</div>
                  </div>
                  <div style={{ padding: '8px', backgroundColor: '#FFFFFF', borderRadius: 6, border: '1px solid #E2E8F0' }}>
                    <div style={{ color: '#64748B', fontFamily: 'var(--font-mono)' }}>AVG TIME</div>
                    <div style={{ fontWeight: 700, color: '#2563EB', fontSize: '13px', marginTop: 2 }}>{off.avgDays}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '11px', paddingTop: '8px', borderTop: '1px solid #E2E8F0' }}>
                  <span style={{ color: '#64748B' }}>SLA Compliance:</span>
                  <span style={{ fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)' }}>{off.slaScore}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* DISTRICT DRILLDOWN DRAWER */}
        <RightContextDrawer
          isOpen={!!selectedDistrict}
          onClose={() => setSelectedDistrict(null)}
          title={selectedDistrict?.district}
          subtitle={`Corridor Performance • ${selectedDistrict?.apps} Industrial Units`}
          tabs={[
            { id: 'overview', label: 'Corridor Overview' },
            { id: 'sla', label: 'SLA Analysis' },
            { id: 'officers', label: 'Assigned Desks' }
          ]}
          activeTab="overview"
          footer={
            <button onClick={() => setSelectedDistrict(null)} className="btn btn-secondary btn-sm" style={{ width: '100%' }}>
              Close Corridor View
            </button>
          }
        >
          {selectedDistrict && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>AVG TURNAROUND</div>
                  <div style={{ fontSize: '20px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)', marginTop: 2 }}>{selectedDistrict.avgDays}</div>
                </div>
                <div>
                  <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>RTS SCORE</div>
                  <div style={{ fontSize: '20px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)', marginTop: 2 }}>{selectedDistrict.slaScore}</div>
                </div>
              </div>

              <div>
                <h4 style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A', marginBottom: 4 }}>Key Industrial Clusters</h4>
                <p style={{ fontSize: '13px', color: '#475569', lineHeight: 1.5 }}>
                  Home to major anchor investments in Electric Vehicles, Heavy Engineering, Precision Electronics, and Specialty Chemicals.
                </p>
              </div>
            </div>
          )}
        </RightContextDrawer>

      </PageContainer>
    </AppShell>
  );
}
