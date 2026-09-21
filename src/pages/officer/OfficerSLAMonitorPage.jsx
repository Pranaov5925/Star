import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Clock,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Building,
  ArrowRight,
  TrendingUp,
  Download,
  AlertCircle,
  Eye,
  Filter,
  Users,
  Send,
  Calendar,
  FileText,
  Check
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import EnterpriseTable from '../../components/ui/EnterpriseTable';
import RightContextDrawer from '../../components/ui/RightContextDrawer';
import StatusChip from '../../components/ui/StatusChip';

const SLA_DATA = [
  {
    id: 'APP-MPCB-08491',
    applicant: 'GreenChem Industries Pvt Ltd',
    district: 'Nagpur (Butibori MIDC)',
    dept: 'MPCB (Pollution)',
    approval: 'Consent to Establish (CTE - Red Category ZLD)',
    officer: 'S. Patil (Sub-Regional Officer)',
    officerRole: 'Sub-Regional Scrutiny Desk II',
    daysRemaining: 4,
    statutorySla: 45,
    elapsedDays: 41,
    escalationStage: 'Collector Early Warning Alert Dispatched',
    priority: 'Critical',
    risk: 'High',
    status: 'sla-breach',
    milestones: [
      { date: '12 Aug 2026', title: 'Filing Acknowledged', note: 'UdyamSetu unique reference generated.' },
      { date: '18 Aug 2026', title: 'Desk Scrutiny Initiated', note: 'Assigned to Desk Officer S. Patil.' },
      { date: '28 Aug 2026', title: 'Engineering Query Raised', note: 'Mass balance calculation requested.' },
      { date: '03 Sep 2026', title: 'RTS 5-Day Breach Trigger', note: 'Automated notification dispatched to Regional Officer.' }
    ]
  },
  {
    id: 'APP-DISH-09204',
    applicant: 'GreenChem Industries Pvt Ltd',
    district: 'Nagpur (Butibori MIDC)',
    dept: 'DISH (Industrial Safety)',
    approval: 'Factory Building Plan Approval',
    officer: 'R. K. Shinde (Joint Director)',
    officerRole: 'DISH Directorate Pune / Nagpur',
    daysRemaining: 9,
    statutorySla: 30,
    elapsedDays: 21,
    escalationStage: 'Normal Scrutiny Horizon',
    priority: 'High',
    risk: 'Low',
    status: 'review',
    milestones: [
      { date: '18 Aug 2026', title: 'Application Docketed', note: 'Architectural blueprints uploaded.' },
      { date: '25 Aug 2026', title: 'Structural Stability Checked', note: 'Chartered engineer seal verified.' },
      { date: '01 Sep 2026', title: 'Joint Inspection Scheduled', note: 'Field visit assigned to Er. Rajesh Shinde.' }
    ]
  },
  {
    id: 'APP-PWR-04910',
    applicant: 'Sahyadri Energy Solutions Ltd',
    district: 'Pune (Chakan Phase II)',
    dept: 'MSEDCL (Power Utility)',
    approval: '33kV Dedicated Substation Line Hookup',
    officer: 'P. V. Kulkarni (Executive Engineer)',
    officerRole: 'Substation Infrastructure Wing',
    daysRemaining: 18,
    statutorySla: 30,
    elapsedDays: 12,
    escalationStage: 'Feasibility Stage Cleared',
    priority: 'Medium',
    risk: 'Low',
    status: 'review',
    milestones: [
      { date: '26 Aug 2026', title: 'HT Load Sanction Filed', note: 'Requested 12.5 MVA industrial draw.' },
      { date: '02 Sep 2026', title: 'Substation Feasibility', note: 'Chakan 220kV bay connectivity approved.' }
    ]
  },
  {
    id: 'APP-FIRE-06182',
    applicant: 'Marathwada Bio-Refineries Corp',
    district: 'Chhatrapati Sambhajinagar',
    dept: 'Fire Services',
    approval: 'Provisional Fire Safety NOC',
    officer: 'A. B. More (Chief Fire Officer)',
    officerRole: 'Directorate of Fire Services',
    daysRemaining: 3,
    statutorySla: 21,
    elapsedDays: 18,
    escalationStage: 'First Appellate Hearing Scheduled',
    priority: 'Critical',
    risk: 'High',
    status: 'warning',
    milestones: [
      { date: '20 Aug 2026', title: 'Plan Received', note: 'Hydrant ring layout scrutiny.' },
      { date: '30 Aug 2026', title: 'Site Inspection Report Pending', note: 'Awaiting hydrant static pressure test.' },
      { date: '04 Sep 2026', title: 'Escalation Notice Dispatched', note: 'Summons issued under RTS Act 2015 Section 8.' }
    ]
  },
  {
    id: 'APP-MIDC-03914',
    applicant: 'Sahyadri Energy Solutions Ltd',
    district: 'Pune (Chakan Phase II)',
    dept: 'MIDC Land',
    approval: 'Water Supply & Effluent Drain Connection',
    officer: 'V. R. Sharma (Area Manager)',
    officerRole: 'MIDC Regional Office',
    daysRemaining: 24,
    statutorySla: 30,
    elapsedDays: 6,
    escalationStage: 'On Track',
    priority: 'Medium',
    risk: 'Low',
    status: 'completed',
    milestones: [
      { date: '01 Sep 2026', title: 'Pipeline Hookup Application', note: '2.5 MLD supply connection requested.' },
      { date: '05 Sep 2026', title: 'Demand Note Dispatched', note: 'Security deposit and pipeline estimates verified.' }
    ]
  }
];

export default function OfficerSLAMonitorPage(props) {
  const navigate = useNavigate();
  const [filterTier, setFilterTier] = useState('ALL');
  const [selectedItem, setSelectedItem] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState('milestones');
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4500);
  };

  const filteredItems = SLA_DATA.filter((item) => {
    if (filterTier === 'CRITICAL') return item.daysRemaining <= 5;
    if (filterTier === 'NORMAL') return item.daysRemaining > 5;
    if (filterTier === 'ALERTS') return item.escalationStage.toLowerCase().includes('alert') || item.escalationStage.toLowerCase().includes('hearing');
    return true;
  });

  const handleRowClick = (item) => {
    setSelectedItem(item);
    setDrawerOpen(true);
  };

  const tableColumns = [
    {
      key: 'id',
      label: 'APPLICATION ID',
      width: '160px',
      render: (val, row) => (
        <div>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '12px', color: '#2563EB' }}>
            {val}
          </span>
          <div style={{ fontSize: '11px', color: '#475569', fontWeight: 500, marginTop: 2 }}>
            {row.applicant}
          </div>
          <div style={{ fontSize: '10px', color: '#64748B' }}>
            {row.district}
          </div>
        </div>
      )
    },
    {
      key: 'approval',
      label: 'CLEARANCE & DEPARTMENT',
      render: (val, row) => (
        <div>
          <div style={{ fontWeight: 600, fontSize: '13px', color: '#0F172A', lineHeight: 1.3 }}>
            {val}
          </div>
          <div style={{ fontSize: '11px', color: '#64748B', marginTop: 3 }}>
            Dept: <strong style={{ color: '#334155' }}>{row.dept}</strong> • Desk: {row.officer.split('(')[0]}
          </div>
        </div>
      )
    },
    {
      key: 'daysRemaining',
      label: 'STATUTORY COUNTDOWN',
      width: '160px',
      render: (val, row) => {
        const isCritical = val <= 5;
        const pct = Math.min(100, Math.round((row.elapsedDays / row.statutorySla) * 100));
        return (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: isCritical ? '#DC2626' : '#16A34A', fontFamily: 'var(--font-mono)' }}>
                {val} Days Left
              </span>
              <span style={{ fontSize: '10px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
                {row.elapsedDays}/{row.statutorySla}d
              </span>
            </div>
            <div style={{ width: '100%', height: '6px', backgroundColor: '#F1F5F9', borderRadius: '4px', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${pct}%`,
                  height: '100%',
                  backgroundColor: isCritical ? '#EF4444' : '#10B981',
                  borderRadius: '4px'
                }}
              />
            </div>
          </div>
        );
      }
    },
    {
      key: 'escalationStage',
      label: 'RTS ESCALATION STATUS',
      width: '200px',
      render: (val, row) => (
        <div>
          <div style={{ fontSize: '12px', fontWeight: 500, color: row.daysRemaining <= 5 ? '#DC2626' : '#334155' }}>
            {val}
          </div>
          <div style={{ fontSize: '10px', color: '#64748B', marginTop: 2 }}>
            Under Maharashtra RTS Act § 8
          </div>
        </div>
      )
    },
    {
      key: 'status',
      label: 'STATUS',
      width: '120px',
      render: (val) => <StatusChip status={val} size="sm" />
    },
    {
      key: 'actions',
      label: 'ACTION',
      width: '150px',
      sortable: false,
      render: (_, row) => (
        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleRowClick(row);
            }}
            className="btn btn-secondary btn-sm"
            style={{ fontSize: '11px', padding: '4px 8px', display: 'flex', alignItems: 'center', gap: '4px' }}
          >
            <Eye size={12} />
            <span>Radar</span>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate('/officer');
            }}
            className="btn btn-primary btn-sm"
            style={{ fontSize: '11px', padding: '4px 8px' }}
          >
            Scrutiny
          </button>
        </div>
      )
    }
  ];

  return (
    <AppShell breadcrumbs={['Officer Portal', 'Statutory SLA Monitor']} portal="officer" {...props}>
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
          badge="MAHARASHTRA RIGHT TO PUBLIC SERVICES ACT 2015"
          title="Statutory SLA Monitor & Departmental Escalation Radar"
          description="Real-time compliance monitoring tracking individual scrutiny officer velocity, turnaround days, and automated escalation triggers."
          primaryAction={{
            label: 'Export Statutory RTS Report',
            icon: Download,
            onClick: () => showToast('Generating certified Maharashtra RTS Compliance Report (PDF)...')
          }}
        />

        {/* 4 HIGH-IMPACT SLA METRIC CARDS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: 42, height: 42, borderRadius: 8, backgroundColor: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10B981' }}>
              <ShieldCheck size={20} />
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>STATUTORY ON-TIME RATE</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A' }}>
                98.4% <span style={{ fontSize: '12px', fontWeight: 400, color: '#10B981' }}>Zero Breaches</span>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: 42, height: 42, borderRadius: 8, backgroundColor: '#FEF2F2', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#EF4444' }}>
              <AlertTriangle size={20} />
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>CRITICAL COUNTDOWN (&lt; 5d)</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#DC2626' }}>
                2 Files <span style={{ fontSize: '12px', fontWeight: 400, color: '#64748B' }}>Collector Alerted</span>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: 42, height: 42, borderRadius: 8, backgroundColor: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563EB' }}>
              <Clock size={20} />
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>AVERAGE TURNAROUND</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A' }}>
                14.2 Days <span style={{ fontSize: '12px', fontWeight: 400, color: '#64748B' }}>vs 45d Max</span>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: 42, height: 42, borderRadius: 8, backgroundColor: '#F8FAFC', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748B' }}>
              <Users size={20} />
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>OFFICER WORKFORCE</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A' }}>
                18 Officers <span style={{ fontSize: '12px', fontWeight: 400, color: '#16A34A' }}>91% Balanced</span>
              </div>
            </div>
          </div>
        </div>

        {/* TABBED FILTER CHIPS */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          {[
            { id: 'ALL', label: 'All Tracked Applications' },
            { id: 'CRITICAL', label: 'Critical Countdown (< 5 Days)' },
            { id: 'NORMAL', label: 'Normal Scrutiny Horizon' },
            { id: 'ALERTS', label: 'Proactive Collector Alerts' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterTier(tab.id)}
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: filterTier === tab.id ? 600 : 500,
                backgroundColor: filterTier === tab.id ? '#2563EB' : '#FFFFFF',
                color: filterTier === tab.id ? '#FFFFFF' : '#475569',
                border: filterTier === tab.id ? '1px solid #2563EB' : '1px solid #E2E8F0',
                cursor: 'pointer',
                transition: 'all 150ms ease'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ENTERPRISE SLA MONITOR TABLE */}
        <EnterpriseTable
          columns={tableColumns}
          data={filteredItems}
          onRowClick={handleRowClick}
          title={`Active Departmental Scrutiny Queue (${filteredItems.length})`}
          emptyMessage="No applications matching current SLA filter."
          pageSize={6}
        />

        {/* CONTEXTUAL SLA RADAR RIGHT DRAWER */}
        {selectedItem && (
          <RightContextDrawer
            isOpen={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            title={selectedItem.id}
            subtitle={selectedItem.approval}
            width="500px"
            tabs={[
              { id: 'milestones', label: 'SLA Milestones' },
              { id: 'officer', label: 'Officer Capacity' },
              { id: 'notice', label: 'Collector Warning' }
            ]}
            activeTab={drawerTab}
            onTabChange={setDrawerTab}
            footer={
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                <button
                  onClick={() => {
                    showToast(`Notice for ${selectedItem.id} dispatched to Sub-Regional Officer.`);
                  }}
                  className="btn btn-secondary btn-sm"
                  style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <Send size={13} />
                  <span>Send Desk Nudge</span>
                </button>
                <button
                  onClick={() => navigate('/officer')}
                  className="btn btn-primary btn-sm"
                  style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <span>Open Review Workspace</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            }
          >
            {drawerTab === 'milestones' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ padding: '12px 14px', borderRadius: '8px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                    STATUTORY TIME CONSTRAINTS
                  </div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: 4 }}>
                    <span style={{ fontSize: '20px', fontWeight: 700, color: selectedItem.daysRemaining <= 5 ? '#DC2626' : '#0F172A' }}>
                      {selectedItem.daysRemaining} Days
                    </span>
                    <span style={{ fontSize: '12px', color: '#64748B' }}>
                      remaining out of {selectedItem.statutorySla} days SLA limit
                    </span>
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: 12 }}>
                    AUDIT TRAIL TIMELINE
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {selectedItem.milestones.map((m, idx) => (
                      <div key={idx} style={{ display: 'flex', gap: '12px' }}>
                        <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#2563EB', marginTop: 4, flexShrink: 0 }} />
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>{m.title}</span>
                            <span style={{ fontSize: '10px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>{m.date}</span>
                          </div>
                          <p style={{ fontSize: '12px', color: '#475569', marginTop: 2 }}>{m.note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {drawerTab === 'officer' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ padding: '14px', borderRadius: '10px', backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A' }}>{selectedItem.officer}</div>
                  <div style={{ fontSize: '12px', color: '#64748B', marginTop: 2 }}>{selectedItem.officerRole}</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: 12, paddingTop: 12, borderTop: '1px solid #F1F5F9' }}>
                    <div>
                      <div style={{ fontSize: '10px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>PENDING QUEUE</div>
                      <div style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A' }}>4 Dossiers</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '10px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>AVG DISPOSAL TIME</div>
                      <div style={{ fontSize: '14px', fontWeight: 700, color: '#10B981' }}>14.2 Days</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {drawerTab === 'notice' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: '#FEF2F2', border: '1px solid #FECACA' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#DC2626', fontWeight: 700, fontSize: '13px' }}>
                    <AlertCircle size={16} />
                    <span>AUTOMATED COLLECTOR WARNING ESCALATION</span>
                  </div>
                  <p style={{ fontSize: '12px', color: '#991B1B', marginTop: 8, lineHeight: 1.5 }}>
                    Under Section 8(2) of Maharashtra RTS Act 2015, if statutory determination is not rendered on {selectedItem.id} within the remaining {selectedItem.daysRemaining} days, this case will be elevated directly to the District Collector and First Appellate Authority.
                  </p>
                </div>
                <button
                  onClick={() => showToast(`Certified notice for ${selectedItem.id} downloaded.`)}
                  className="btn btn-secondary"
                  style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                >
                  <Download size={14} />
                  <span>Download Notice (PDF)</span>
                </button>
              </div>
            )}
          </RightContextDrawer>
        )}
      </PageContainer>
    </AppShell>
  );
}
