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
  AlertCircle,
  Eye,
  Send
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import EnterpriseTable from '../../components/ui/EnterpriseTable';
import RightContextDrawer from '../../components/ui/RightContextDrawer';
import StatusChip from '../../components/ui/StatusChip';
import OfficerWorkloadChart from '../../components/ui/OfficerWorkloadChart';
import DistrictHeatmapChart from '../../components/ui/DistrictHeatmapChart';
import ApplicationStatusDonut from '../../components/ui/ApplicationStatusDonut';

const FUNNEL_STAGES = [
  { stage: '1. Single-Window Applications Filed', count: 142, drop: '0%' },
  { stage: '2. Under Departmental Desk Scrutiny', count: 128, drop: '-9.8%' },
  { stage: '3. Technical Documents AI Verified', count: 114, drop: '-10.9%' },
  { stage: '4. Joint Site Inspection Completed', count: 96, drop: '-15.7%' },
  { stage: '5. Ready for Final Statutory Sanction', count: 88, drop: '-8.3%' },
  { stage: '6. Approved & Digitally Dispatched', count: 84, drop: '95.4% Net Conversion' }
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
    aiRecommendation: 'Activate automated AI Vector OCR pre-validation for ZLD P&ID flowsheets to eliminate manual engineering checks.'
  },
  {
    id: 'BOT-DISH-02',
    dept: 'DISH (Industrial Safety)',
    title: 'Chartered Structural Stability Certificate Validation',
    affectedApps: '8 Applications Delayed',
    avgDelay: '+4.2 Days',
    priority: 'High',
    reason: 'Waiting for physical verification of chartered engineer council registration credentials.',
    aiRecommendation: 'Direct API integration with Council of Architecture and IEI database for instant automated verification.'
  }
];

const OFFICER_PERFORMANCE = [
  {
    id: 'OFF-01',
    name: 'Shri Rajendra Joshi',
    role: 'Joint Director (DISH)',
    department: 'DISH Industrial Safety',
    assigned: 18,
    completed: 16,
    pending: 2,
    avgDays: '11.4 Days',
    slaScore: '98.4%',
    workload: '88% (Optimal)',
    status: 'completed'
  },
  {
    id: 'OFF-02',
    name: 'Shri S. Patil',
    role: 'Sub-Regional Officer (MPCB)',
    department: 'MPCB Nagpur II',
    assigned: 24,
    completed: 20,
    pending: 4,
    avgDays: '14.2 Days',
    slaScore: '96.0%',
    workload: '92% (High Workload)',
    status: 'review'
  },
  {
    id: 'OFF-03',
    name: 'Er. Rajesh Shinde',
    role: 'Senior Field Inspector',
    department: 'Joint Taskforce DISH/MPCB',
    assigned: 14,
    completed: 13,
    pending: 1,
    avgDays: '4.8 Days',
    slaScore: '100%',
    workload: '75% (Optimal)',
    status: 'completed'
  },
  {
    id: 'OFF-04',
    name: 'Shri P. V. Kulkarni',
    role: 'Executive Engineer (MSEDCL)',
    department: 'MSEDCL HT Infrastructure',
    assigned: 16,
    completed: 14,
    pending: 2,
    avgDays: '16.5 Days',
    slaScore: '94.8%',
    workload: '80% (Optimal)',
    status: 'completed'
  }
];

const DISTRICT_SLA_HEATMAP = [
  { id: 'DIST-PUN', district: 'Pune (Chakan / Talegaon Corridor)', region: 'Western Maharashtra', apps: 420, avgDays: '14.2d', slaScore: '99.2%', breaches: 0, status: 'completed', capex: '₹44,200 Cr' },
  { id: 'DIST-NAG', district: 'Nagpur (Butibori / MIHAN Corridor)', region: 'Vidarbha Zone', apps: 184, avgDays: '15.8d', slaScore: '98.4%', breaches: 0, status: 'completed', capex: '₹18,600 Cr' },
  { id: 'DIST-CSN', district: 'Chhatrapati Sambhajinagar (Shendra DMIC)', region: 'Marathwada Zone', apps: 156, avgDays: '16.1d', slaScore: '97.8%', breaches: 1, status: 'review', capex: '₹16,400 Cr' },
  { id: 'DIST-THN', district: 'Thane & Palghar (Tarapur Belt)', region: 'Konkan Division', apps: 240, avgDays: '19.4d', slaScore: '94.2%', breaches: 2, status: 'warning', capex: '₹19,200 Cr' },
  { id: 'DIST-NSK', district: 'Nashik (Ambad / Sinnar MIDC)', region: 'North Maharashtra', apps: 128, avgDays: '15.0d', slaScore: '98.0%', breaches: 0, status: 'completed', capex: '₹9,800 Cr' },
  { id: 'DIST-RGD', district: 'Raigad (Roha / Patalganga Corridor)', region: 'Konkan Division', apps: 172, avgDays: '18.2d', slaScore: '95.6%', breaches: 1, status: 'review', capex: '₹6,800 Cr' }
];

export default function DepartmentDashboard(props) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('pipeline');
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4500);
  };

  const handleDistrictClick = (dist) => {
    setSelectedDistrict(dist);
    setDrawerOpen(true);
  };

  const officerColumns = [
    {
      key: 'name',
      label: 'OFFICER NAME & DESK',
      render: (val, row) => (
        <div>
          <div style={{ fontWeight: 600, fontSize: '13px', color: '#0F172A' }}>{val}</div>
          <div style={{ fontSize: '11px', color: '#64748B' }}>{row.role} • {row.department}</div>
        </div>
      )
    },
    {
      key: 'assigned',
      label: 'ASSIGNED',
      width: '100px',
      render: (val) => <span style={{ fontWeight: 600, fontFamily: 'var(--font-mono)' }}>{val} Files</span>
    },
    {
      key: 'completed',
      label: 'COMPLETED',
      width: '110px',
      render: (val) => <span style={{ fontWeight: 600, color: '#10B981', fontFamily: 'var(--font-mono)' }}>{val} Files</span>
    },
    {
      key: 'pending',
      label: 'PENDING',
      width: '100px',
      render: (val) => <span style={{ fontWeight: 600, color: val > 2 ? '#EA580C' : '#64748B', fontFamily: 'var(--font-mono)' }}>{val}</span>
    },
    {
      key: 'avgDays',
      label: 'AVG DISPOSAL',
      width: '130px',
      render: (val) => <span style={{ fontWeight: 600, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>{val}</span>
    },
    {
      key: 'slaScore',
      label: 'SLA ON-TIME',
      width: '120px',
      render: (val) => <span style={{ fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)' }}>{val}</span>
    },
    {
      key: 'workload',
      label: 'WORKLOAD LOAD',
      width: '160px',
      render: (val) => (
        <span style={{ fontSize: '11px', fontWeight: 600, color: val.includes('High') ? '#DC2626' : '#16A34A', backgroundColor: val.includes('High') ? '#FEF2F2' : '#F0FDF4', padding: '3px 8px', borderRadius: 4 }}>
          {val}
        </span>
      )
    }
  ];

  const districtColumns = [
    {
      key: 'district',
      label: 'DISTRICT & INDUSTRIAL CORRIDOR',
      render: (val, row) => (
        <div>
          <div style={{ fontWeight: 600, fontSize: '13px', color: '#0F172A' }}>{val}</div>
          <div style={{ fontSize: '11px', color: '#64748B' }}>Zone: {row.region}</div>
        </div>
      )
    },
    {
      key: 'capex',
      label: 'CAPEX MOBILIZED',
      width: '140px',
      render: (val) => <span style={{ fontWeight: 700, color: '#0F172A', fontFamily: 'var(--font-mono)' }}>{val}</span>
    },
    {
      key: 'apps',
      label: 'UNITS',
      width: '110px',
      render: (val) => <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{val}</span>
    },
    {
      key: 'avgDays',
      label: 'TURNAROUND',
      width: '130px',
      render: (val) => <span style={{ color: '#2563EB', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>{val}</span>
    },
    {
      key: 'slaScore',
      label: 'RTS COMPLIANCE',
      width: '140px',
      render: (val) => <span style={{ color: '#10B981', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>{val}</span>
    },
    {
      key: 'status',
      label: 'STATUS',
      width: '110px',
      render: (val) => <StatusChip status={val} size="sm" />
    },
    {
      key: 'action',
      label: 'DRILLDOWN',
      width: '110px',
      sortable: false,
      render: (_, row) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleDistrictClick(row);
          }}
          className="btn btn-secondary btn-sm"
          style={{ fontSize: '11px', padding: '4px 8px', display: 'flex', alignItems: 'center', gap: '4px' }}
        >
          <Eye size={12} />
          <span>Corridor</span>
        </button>
      )
    }
  ];

  return (
    <AppShell breadcrumbs={['Department Head Portal', 'Observatory']} portal="department" {...props}>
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
          badge="MAHARASHTRA REGULATORY OPERATIONS COMMAND"
          title="Dr. Anita Kulkarni — Regional Department Observatory"
          description="Maharashtra Pollution Control Board (MPCB) & Joint Regulatory Taskforce • Vidarbha & Marathwada Zones"
          primaryAction={{
            label: 'Export Performance Report',
            icon: Download,
            onClick: () => showToast('Generating certified Departmental Performance Dossier (PDF)...')
          }}
          secondaryActions={[
            {
              label: 'Bottleneck Radar',
              icon: AlertTriangle,
              onClick: () => setActiveTab('pipeline')
            }
          ]}
        />

        {/* 4 HIGH-IMPACT EXECUTIVE KPI CARDS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: 42, height: 42, borderRadius: 8, backgroundColor: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563EB' }}>
              <Layers size={20} />
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>PROCESSED THIS MONTH</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A' }}>
                142 Dossiers <span style={{ fontSize: '12px', fontWeight: 400, color: '#16A34A' }}>95.4% Rate</span>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: 42, height: 42, borderRadius: 8, backgroundColor: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10B981' }}>
              <ShieldCheck size={20} />
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>STATUTORY SLA COMPLIANCE</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#10B981' }}>
                98.4% <span style={{ fontSize: '12px', fontWeight: 400, color: '#64748B' }}>Zero Penalties</span>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: 42, height: 42, borderRadius: 8, backgroundColor: '#FFFBEB', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D97706' }}>
              <Clock size={20} />
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>AVERAGE TURNAROUND</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A' }}>
                15.8 Days <span style={{ fontSize: '12px', fontWeight: 400, color: '#64748B' }}>vs 45d SLA</span>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: 42, height: 42, borderRadius: 8, backgroundColor: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563EB' }}>
              <Users size={20} />
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>ACTIVE DESK OFFICERS</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A' }}>
                5 Officers <span style={{ fontSize: '12px', fontWeight: 400, color: '#2563EB' }}>88% Optimal</span>
              </div>
            </div>
          </div>
        </div>

        {/* OFFICER WORKLOAD ALLOCATION & DISTRICT BOTTLENECK CHARTS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', gap: '20px', marginBottom: '24px' }}>
          <OfficerWorkloadChart onRebalance={() => showToast('Rebalanced task queue: 3 overdue files reallocated from M. Kulkarni to S. Desai!')} />
          <DistrictHeatmapChart />
        </div>

        {/* 3 PROGRESSIVE DISCLOSURE TABS */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
          {[
            { id: 'pipeline', label: 'Operational Velocity & Bottlenecks' },
            { id: 'officers', label: 'Officer Workload & Productivity' },
            { id: 'districts', label: 'District Multi-Corridor Performance' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '13px',
                fontWeight: activeTab === tab.id ? 600 : 500,
                backgroundColor: activeTab === tab.id ? '#2563EB' : '#FFFFFF',
                color: activeTab === tab.id ? '#FFFFFF' : '#475569',
                border: activeTab === tab.id ? '1px solid #2563EB' : '1px solid #E2E8F0',
                cursor: 'pointer',
                transition: 'all 150ms ease'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: PIPELINE VELOCITY & AI BOTTLENECKS */}
        {activeTab === 'pipeline' && (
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
        )}

        {/* TAB 2: OFFICER WORKLOAD & PERFORMANCE */}
        {activeTab === 'officers' && (
          <EnterpriseTable
            columns={officerColumns}
            data={OFFICER_PERFORMANCE}
            title="Departmental Officer Workload & Scrutiny Velocity"
            emptyMessage="No officer data found."
            pageSize={6}
          />
        )}

        {/* TAB 3: DISTRICT MULTI-CORRIDOR PERFORMANCE */}
        {activeTab === 'districts' && (
          <EnterpriseTable
            columns={districtColumns}
            data={DISTRICT_SLA_HEATMAP}
            onRowClick={handleDistrictClick}
            title="District-Wise Statutory SLA Performance Matrix"
            emptyMessage="No district data found."
            pageSize={6}
          />
        )}

        {/* CONTEXTUAL CORRIDOR DRILLDOWN DRAWER */}
        {selectedDistrict && (
          <RightContextDrawer
            isOpen={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            title={selectedDistrict.district}
            subtitle={`Zone: ${selectedDistrict.region} • Realized Capex: ${selectedDistrict.capex}`}
            width="480px"
            tabs={[
              { id: 'summary', label: 'Corridor Overview' },
              { id: 'officers', label: 'Allocated Officers' },
              { id: 'delays', label: 'Clearance Friction' }
            ]}
            activeTab="summary"
            onTabChange={() => {}}
            footer={
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                <button
                  onClick={() => showToast(`Dispatched proactive SLA advisory to ${selectedDistrict.district} taskforce.`)}
                  className="btn btn-secondary btn-sm"
                  style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <Send size={13} />
                  <span>Dispatch Corridor Nudge</span>
                </button>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="btn btn-primary btn-sm"
                >
                  Close Dossier
                </button>
              </div>
            }
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ padding: '14px', borderRadius: '10px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>REGISTERED CAPITAL MOBILIZATION</div>
                <div style={{ fontSize: '22px', fontWeight: 700, color: '#0F172A', marginTop: 4 }}>{selectedDistrict.capex}</div>
                <div style={{ fontSize: '12px', color: '#10B981', marginTop: 2 }}>{selectedDistrict.apps} Active Industrial Units</div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div style={{ padding: '12px', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: '10px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>AVERAGE SLA</div>
                  <div style={{ fontSize: '16px', fontWeight: 700, color: '#2563EB', marginTop: 2 }}>{selectedDistrict.avgDays}</div>
                </div>
                <div style={{ padding: '12px', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: '10px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>ON-TIME COMPLIANCE</div>
                  <div style={{ fontSize: '16px', fontWeight: 700, color: '#16A34A', marginTop: 2 }}>{selectedDistrict.slaScore}</div>
                </div>
              </div>

              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', marginBottom: 6 }}>REGULATORY DESK ALLOCATION</div>
                <p style={{ fontSize: '12px', color: '#475569', lineHeight: 1.5 }}>
                  Sub-Regional Office deployed 4 senior officers to handle industrial clearances under Maharashtra RTS Act 2015. Zero deemed refusal orders currently pending.
                </p>
              </div>
            </div>
          </RightContextDrawer>
        )}
      </PageContainer>
    </AppShell>
  );
}
