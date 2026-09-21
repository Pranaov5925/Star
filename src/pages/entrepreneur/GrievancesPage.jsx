import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  Plus,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Building,
  User,
  FileText,
  ExternalLink,
  Download,
  Scale,
  ChevronRight,
  Calendar,
  Send,
  Check,
  Filter,
  Eye
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import EnterpriseTable from '../../components/ui/EnterpriseTable';
import RightContextDrawer from '../../components/ui/RightContextDrawer';
import StatusChip from '../../components/ui/StatusChip';
import Modal from '../../components/ui/Modal';

const INITIAL_GRIEVANCES = [
  {
    id: 'RTS-2026-019',
    subject: 'Delay in MPCB CTE Initial Scrutiny Beyond 15 Days',
    dept: 'MPCB',
    applicationId: 'APP-2026-0891',
    tier: 'Tier 1: First Appellate Authority',
    statutorySection: 'Maharashtra RTS Act 2015 Section 8(1)',
    officer: 'S. Patil (Sub-Regional Officer, Nagpur-II)',
    appellateAuthority: 'Regional Officer, MPCB HQ Mumbai',
    filedDate: '28 Aug 2026',
    slaDeadline: '27 Sep 2026 (19 days remaining)',
    status: 'review',
    latestUpdate: 'First Appellate Authority issued statutory Form VII notice summoning desk officer for hearing on 10 Sep 2026.',
    grounds: 'Application for Consent to Establish (CTE Orange Category) submitted on 10 Aug 2026. Statutory initial scrutiny SLA of 15 days elapsed without issuing query or deemed acceptance notice.',
    reliefClaimed: 'Directions for immediate clearance issuance and disciplinary review under Section 10(2) of RTS Act.',
    hearingDate: '10 Sep 2026, 11:30 AM (Collectorate Hall B / VC)',
    timeline: [
      { date: '28 Aug 2026', title: 'Statutory Appeal Registered', note: 'Appealed under Section 8(1) with UdyamSetu acknowledgment receipt.' },
      { date: '30 Aug 2026', title: 'Form VII Notice Issued', note: 'Appellate Authority issued notice to Sub-Regional Office Nagpur.' },
      { date: '02 Sep 2026', title: 'Desk Response Received', note: 'Desk officer cited zero liquid discharge RO recovery calculation verification.' },
      { date: '05 Sep 2026', title: 'Hearing Scheduled', note: 'Formal virtual hearing notice dispatched to applicant and MPCB desk officer.' }
    ]
  },
  {
    id: 'RTS-2026-008',
    subject: 'MIDC Plot C-14 Demarcation Boundary Discrepancy',
    dept: 'MIDC',
    applicationId: 'APP-2026-0742',
    tier: 'Tier 1: First Appellate Authority',
    statutorySection: 'MIDC Citizen Charter & RTS Act 2015',
    officer: 'V. R. Sharma (Area Manager, Butibori)',
    appellateAuthority: 'Superintending Engineer, MIDC Nagpur',
    filedDate: '10 Aug 2026',
    slaDeadline: '09 Sep 2026 (Disposed in 4 days)',
    status: 'completed',
    latestUpdate: 'Joint re-survey completed on 14 Aug 2026 with DGPS coordinates. Revised boundary map issued and possession regularized.',
    grounds: 'Pillar demarcation coordinates provided by local MIDC office overlapped by 4.2m with adjacent corridor reservation.',
    reliefClaimed: 'Rectification of cadastral layout and prompt possession handover without penalty.',
    hearingDate: 'Completed on 14 Aug 2026',
    timeline: [
      { date: '10 Aug 2026', title: 'Grievance Submitted', note: 'Filed with certified cadastral survey map and DGPS coordinates.' },
      { date: '12 Aug 2026', title: 'Field Re-survey Ordered', note: 'Superintending Engineer ordered joint site inspection within 48 hours.' },
      { date: '14 Aug 2026', title: 'Appeal Disposed', note: 'Re-survey completed, discrepancy corrected, and amended possession receipt executed.' }
    ]
  },
  {
    id: 'RTS-2026-024',
    subject: 'Repeated Query Resubmission Cycle for DISH Building Plan',
    dept: 'DISH',
    applicationId: 'APP-2026-0905',
    tier: 'Tier 2: Second Appellate Authority',
    statutorySection: 'Maharashtra RTS Act 2015 Section 9 (Second Appeal)',
    officer: 'R. K. Kulkarni (Joint Director, DISH Pune)',
    appellateAuthority: 'Labour Commissioner & Second Appellate Authority, Maharashtra',
    filedDate: '02 Sep 2026',
    slaDeadline: '02 Oct 2026 (25 days remaining)',
    status: 'warning',
    latestUpdate: 'Escalated to Second Appellate Authority after First Appellate Authority failed to pass order within 30 statutory days.',
    grounds: 'DISH desk raised piecemeal queries regarding solvent storage blast wall thickness across three separate cycles contrary to single-tranche query mandate under Ease of Doing Business guidelines.',
    reliefClaimed: 'Invoking deemed approval under Section 11 of Maharashtra RTS Act 2015 and directive for plan endorsement.',
    hearingDate: '16 Sep 2026, 02:30 PM (Directorate Chamber, Mantralaya)',
    timeline: [
      { date: '15 Jul 2026', title: 'First Appeal Lodged', note: 'Registered with First Appellate Authority against piecemeal queries.' },
      { date: '16 Aug 2026', title: '30-Day SLA Lapsed', note: 'No final determination received within statutory 30 working days.' },
      { date: '02 Sep 2026', title: 'Second Appeal Registered', note: 'Escalated to Second Appellate Authority under Section 9.' }
    ]
  },
  {
    id: 'RTS-2026-004',
    subject: 'Unjustified Demurrage Charges on Tree Authority Site Inspection',
    dept: 'FOREST',
    applicationId: 'APP-2026-0618',
    tier: 'Tier 3: RTS Commission Tribunal',
    statutorySection: 'Maharashtra RTS Act 2015 Section 10 & 19 (Commission Penalty)',
    officer: 'M. Deshmukh (Range Forest Officer)',
    appellateAuthority: 'State Chief Commissioner, Maharashtra Right to Services Commission',
    filedDate: '15 Jun 2026',
    slaDeadline: '15 Jul 2026 (Disposed)',
    status: 'completed',
    latestUpdate: 'State Commission issued binding ruling waiving wrongful demurrage fees and mandated refund within 7 working days.',
    grounds: 'Local Range Forest Office levied non-statutory tree preservation demurrage fees without citing approved schedule of rates under Maharashtra Felling of Trees Act.',
    reliefClaimed: 'Full fee refund and stricture under Section 19 of RTS Act.',
    hearingDate: 'Hearing concluded 28 Jun 2026',
    timeline: [
      { date: '15 Jun 2026', title: 'Complaint to Commission', note: 'Statutory revision petition filed before State RTS Commissioner.' },
      { date: '22 Jun 2026', title: 'Summons Issued', note: 'Department head summoned to explain lack of scheduled rate justification.' },
      { date: '28 Jun 2026', title: 'Ruling Pronounced', note: 'Statutory order pronounced in favour of applicant; ₹24,000 refund ordered.' }
    ]
  }
];

export default function GrievancesPage(props) {
  const navigate = useNavigate();
  const [grievances, setGrievances] = useState(INITIAL_GRIEVANCES);
  const [tierFilter, setTierFilter] = useState('ALL');
  const [selectedGrv, setSelectedGrv] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState('dossier');
  const [newModalOpen, setNewModalOpen] = useState(false);
  const [modalStep, setModalStep] = useState(1);
  const [toastMessage, setToastMessage] = useState(null);

  // Form State for New Appeal
  const [formData, setFormData] = useState({
    subject: 'SLA Breach: Delay in MPCB CTE Consent Scrutiny',
    dept: 'MPCB',
    applicationId: 'APP-2026-0891',
    tier: 'Tier 1: First Appellate Authority',
    statutorySection: 'Maharashtra RTS Act 2015 Section 8(1)',
    officerName: 'S. Patil (Sub-Regional Officer)',
    grounds: 'Statutory 15-day initial review timeframe elapsed without formal query or NOC issuance.',
    reliefClaimed: 'Directions for immediate deemed clearance issuance under Section 11.',
    hasAffidavit: true
  });

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  const handleRowClick = (grv) => {
    setSelectedGrv(grv);
    setDrawerOpen(true);
  };

  const handleNewAppealSubmit = (e) => {
    e.preventDefault();
    const newId = `RTS-2026-0${Math.floor(10 + Math.random() * 90)}`;
    const newAppeal = {
      id: newId,
      subject: formData.subject,
      dept: formData.dept,
      applicationId: formData.applicationId,
      tier: formData.tier,
      statutorySection: formData.statutorySection,
      officer: formData.officerName || 'Designated Public Information Officer',
      appellateAuthority: formData.tier.includes('Tier 2') ? 'Directorate / Commissioner' : 'First Appellate Authority (Regional Officer)',
      filedDate: 'Today (07 Sep 2026)',
      slaDeadline: '07 Oct 2026 (30 days remaining)',
      status: 'review',
      latestUpdate: 'Statutory appeal dossier registered. Notice generation queued for Departmental Appellate Authority.',
      grounds: formData.grounds,
      reliefClaimed: formData.reliefClaimed,
      hearingDate: 'Preliminary notice to be issued within 48 hours',
      timeline: [
        { date: '07 Sep 2026', title: 'Statutory Appeal Registered', note: 'Appeal digitally signed and docketed with Unique RTS Tracking Code.' }
      ]
    };

    setGrievances([newAppeal, ...grievances]);
    setNewModalOpen(false);
    setModalStep(1);
    setSelectedGrv(newAppeal);
    setDrawerOpen(true);
    showToast(`Statutory Appeal successfully registered! Assigned Dossier ID: ${newId}. Notice dispatched to Appellate Authority.`);
  };

  const filteredGrievances = grievances.filter((item) => {
    if (tierFilter === 'TIER_1') return item.tier.includes('Tier 1');
    if (tierFilter === 'TIER_2') return item.tier.includes('Tier 2');
    if (tierFilter === 'TIER_3') return item.tier.includes('Tier 3');
    return true;
  });

  const tableColumns = [
    {
      key: 'id',
      label: 'APPEAL ID',
      width: '130px',
      render: (val, row) => (
        <div>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '12px', color: '#2563EB' }}>
            {val}
          </span>
          <div style={{ fontSize: '10px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
            {row.applicationId}
          </div>
        </div>
      )
    },
    {
      key: 'subject',
      label: 'GRIEVANCE & STATUTORY TIER',
      render: (val, row) => (
        <div>
          <div style={{ fontWeight: 600, fontSize: '13px', color: '#0F172A', lineHeight: 1.3 }}>
            {val}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
            <span style={{ fontSize: '10px', fontWeight: 600, color: '#4F46E5', backgroundColor: '#EEF2FF', padding: '2px 6px', borderRadius: '4px' }}>
              {row.tier}
            </span>
            <span style={{ fontSize: '11px', color: '#64748B' }}>
              Dept: <strong>{row.dept}</strong> • Officer: {row.officer.split('(')[0]}
            </span>
          </div>
        </div>
      )
    },
    {
      key: 'statutorySection',
      label: 'LEGAL BASIS',
      width: '180px',
      render: (val) => (
        <span style={{ fontSize: '11px', color: '#475569', fontFamily: 'var(--font-mono)', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Scale size={12} color="#64748B" />
          {val.split('(')[0]}
        </span>
      )
    },
    {
      key: 'slaDeadline',
      label: 'STATUTORY SLA LIMIT',
      width: '170px',
      render: (val, row) => (
        <div>
          <span style={{ fontSize: '11px', fontWeight: 600, color: row.status === 'completed' ? '#10B981' : '#D97706' }}>
            {val}
          </span>
          <div style={{ fontSize: '10px', color: '#64748B' }}>
            Filed: {row.filedDate}
          </div>
        </div>
      )
    },
    {
      key: 'status',
      label: 'STATUS',
      width: '130px',
      render: (val) => <StatusChip status={val} size="sm" />
    },
    {
      key: 'actions',
      label: 'ACTION',
      width: '110px',
      sortable: false,
      render: (_, row) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleRowClick(row);
          }}
          className="btn btn-secondary btn-sm"
          style={{ padding: '4px 8px', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px' }}
        >
          <Eye size={12} />
          <span>Dossier</span>
        </button>
      )
    }
  ];

  return (
    <AppShell breadcrumbs={['Dashboard', 'Statutory Grievances & RTS Appeals']} portal="entrepreneur" {...props}>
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

        {/* PAGE HEADER */}
        <PageHeader
          badge="MAHARASHTRA RIGHT TO PUBLIC SERVICES ACT 2015"
          title="Statutory Grievances & RTS Appellate Tribunal"
          description="Direct quasi-judicial escalation mechanism to Departmental Appellate Authorities, District Collectors, and State RTS Commissioners if statutory approval timelines are breached."
          primaryAction={{
            label: 'Lodge Statutory RTS Appeal',
            icon: Plus,
            onClick: () => {
              setModalStep(1);
              setNewModalOpen(true);
            }
          }}
        />

        {/* STATUTORY PROTECTION KPI STRIP */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: 42, height: 42, borderRadius: 8, backgroundColor: '#EEF2FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4F46E5' }}>
              <Scale size={20} />
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>ACTIVE APPEALS</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A' }}>
                {grievances.filter(g => g.status !== 'completed').length} <span style={{ fontSize: '12px', fontWeight: 400, color: '#64748B' }}>in adjudication</span>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: 42, height: 42, borderRadius: 8, backgroundColor: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10B981' }}>
              <CheckCircle2 size={20} />
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>DISPOSED / RESOLVED</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A' }}>
                {grievances.filter(g => g.status === 'completed').length} <span style={{ fontSize: '12px', fontWeight: 400, color: '#10B981' }}>100% compliance</span>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: 42, height: 42, borderRadius: 8, backgroundColor: '#FFFBEB', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D97706' }}>
              <Clock size={20} />
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>AVERAGE DISPOSAL TIME</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A' }}>
                11.4 Days <span style={{ fontSize: '12px', fontWeight: 400, color: '#64748B' }}>vs 30d Limit</span>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: 42, height: 42, borderRadius: 8, backgroundColor: '#FEF2F2', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#EF4444' }}>
              <ShieldCheck size={20} />
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>STATUTORY PENALTIES</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A' }}>
                ₹5,000 / Day <span style={{ fontSize: '12px', fontWeight: 400, color: '#EF4444' }}>Section 19</span>
              </div>
            </div>
          </div>
        </div>

        {/* RTS ACT 3-TIER HIERARCHY TABS */}
        <div style={{ marginBottom: '16px', display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '6px' }}>
            {[
              { id: 'ALL', label: 'All RTS Appeals' },
              { id: 'TIER_1', label: 'Tier 1: First Appellate (§ 8)' },
              { id: 'TIER_2', label: 'Tier 2: Second Appellate (§ 9)' },
              { id: 'TIER_3', label: 'Tier 3: RTS Commission (§ 10)' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setTierFilter(tab.id)}
                style={{
                  padding: '6px 16px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: 600,
                  backgroundColor: tierFilter === tab.id ? '#0F2E5C' : '#FFFFFF',
                  color: tierFilter === tab.id ? '#FFFFFF' : '#475569',
                  border: tierFilter === tab.id ? '1px solid #0F2E5C' : '1px solid #E2E8F0',
                  cursor: 'pointer',
                  transition: 'all 150ms ease'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#10B981', display: 'inline-block' }} />
            Appellate Gateway Connected to Maharashtra RTS Portal (GSDA/MTSA)
          </div>
        </div>

        {/* ENTERPRISE APPEALS TABLE */}
        <EnterpriseTable
          columns={tableColumns}
          data={filteredGrievances}
          onRowClick={handleRowClick}
          title={`Registered RTS Appeals (${filteredGrievances.length})`}
          emptyMessage="No statutory appeals found under this tier."
          pageSize={6}
        />

        {/* RIGHT CONTEXT DRAWER FOR CASE DOSSIER & PROCEEDINGS */}
        {selectedGrv && (
          <RightContextDrawer
            isOpen={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            title={selectedGrv.id}
            subtitle={selectedGrv.subject}
            width="520px"
            tabs={[
              { id: 'dossier', label: 'Case Dossier' },
              { id: 'timeline', label: 'Proceedings Timeline' },
              { id: 'notice', label: 'Statutory Notice' }
            ]}
            activeTab={drawerTab}
            onTabChange={setDrawerTab}
            footer={
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  onClick={() => {
                    showToast(`Official Certified Order for ${selectedGrv.id} generated.`);
                  }}
                  className="btn btn-secondary btn-sm"
                  style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <Download size={13} />
                  <span>Download Notice (PDF)</span>
                </button>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {/* TIER 2 ESCALATION: Available when Tier 1 is still unresolved past hearing date */}
                  {selectedGrv.status !== 'completed' && selectedGrv.tier.includes('Tier 1') && (
                    <button
                      onClick={() => {
                        showToast(`🚨 Case ${selectedGrv.id} escalated to Second Appellate Authority (Directorate/Commissioner). Statutory notice dispatched via UdyamSetu.`);
                      }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '6px',
                        padding: '6px 12px', borderRadius: '8px', fontSize: '11px', fontWeight: 700,
                        backgroundColor: '#7C3AED', color: '#FFFFFF', border: 'none', cursor: 'pointer'
                      }}
                    >
                      <AlertCircle size={12} />
                      <span>Escalate to Tier 2</span>
                    </button>
                  )}
                  {selectedGrv.status !== 'completed' && (
                    <button
                      onClick={() => {
                        showToast(`Supplementary Affidavit submitted for ${selectedGrv.id}. Placed on official judicial docket.`);
                      }}
                      className="btn btn-primary btn-sm"
                      style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: '#0F2E5C' }}
                    >
                      <Send size={13} />
                      <span>Submit Affidavit</span>
                    </button>
                  )}
                </div>
              </div>
            }
          >
            {drawerTab === 'dossier' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div style={{ padding: '12px 14px', borderRadius: '10px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                    QUASI-JUDICIAL FORUM & CLAUSE
                  </div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A', marginTop: '4px' }}>
                    {selectedGrv.statutorySection}
                  </div>
                  <div style={{ fontSize: '12px', color: '#475569', marginTop: '2px' }}>
                    Presiding: <strong>{selectedGrv.appellateAuthority}</strong>
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '6px' }}>
                    GROUNDS OF STATUTORY APPEAL
                  </div>
                  <p style={{ fontSize: '13px', color: '#1E293B', lineHeight: 1.6, backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', padding: '12px', borderRadius: '8px' }}>
                    {selectedGrv.grounds}
                  </p>
                </div>

                <div>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '6px' }}>
                    RELIEF CLAIMED
                  </div>
                  <div style={{ fontSize: '12px', color: '#0F172A', backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE', padding: '10px 12px', borderRadius: '8px', fontWeight: 500 }}>
                    {selectedGrv.reliefClaimed}
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div style={{ padding: '10px', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: '10px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>OFFICER SUMMONED</div>
                    <div style={{ fontSize: '12px', fontWeight: 600, color: '#0F172A', marginTop: '2px' }}>{selectedGrv.officer}</div>
                  </div>
                  <div style={{ padding: '10px', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: '10px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>HEARING SCHEDULE</div>
                    <div style={{ fontSize: '12px', fontWeight: 600, color: '#2563EB', marginTop: '2px' }}>{selectedGrv.hearingDate}</div>
                  </div>
                </div>
              </div>
            )}

            {drawerTab === 'timeline' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ fontSize: '12px', color: '#64748B', marginBottom: '4px' }}>
                  Chronological record of notices, summons, and interlocutory rulings:
                </div>
                {selectedGrv.timeline.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '12px', position: 'relative' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#2563EB', zIndex: 1 }} />
                      {idx < selectedGrv.timeline.length - 1 && (
                        <div style={{ width: 2, height: '100%', backgroundColor: '#E2E8F0', marginTop: 2 }} />
                      )}
                    </div>
                    <div style={{ paddingBottom: '16px', flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>{item.title}</span>
                        <span style={{ fontSize: '10px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>{item.date}</span>
                      </div>
                      <p style={{ fontSize: '12px', color: '#475569', marginTop: '4px', lineHeight: 1.4 }}>
                        {item.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {drawerTab === 'notice' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={{ border: '2px dashed #CBD5E1', borderRadius: '12px', padding: '20px', backgroundColor: '#F8FAFC', textAlign: 'center' }}>
                  <ShieldCheck size={36} color="#2563EB" style={{ margin: '0 auto 8px' }} />
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A' }}>
                    FORM VII STATUTORY NOTICE
                  </div>
                  <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)', marginTop: '2px' }}>
                    Under Section 8(2) of Maharashtra RTS Act 2015
                  </div>
                  <p style={{ fontSize: '12px', color: '#334155', marginTop: '12px', lineHeight: 1.6, textAlign: 'left' }}>
                    Notice is hereby given to the Designated Public Officer that an appeal has been instituted by M/s GreenChem Speciality under Appeal ID <strong>{selectedGrv.id}</strong> in matter of application <strong>{selectedGrv.applicationId}</strong>. You are required to submit the original clearance dossier and reasons for exceeding statutory SLA on or before the hearing date.
                  </p>
                </div>
                <button
                  onClick={() => {
                    showToast(`Downloaded Form VII summons for ${selectedGrv.id}.`);
                  }}
                  className="btn btn-secondary"
                  style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                >
                  <Download size={14} />
                  <span>Download Certified Notice Copy</span>
                </button>
              </div>
            )}
          </RightContextDrawer>
        )}

        {/* MULTI-STEP STATUTORY APPEAL FILING WIZARD */}
        <Modal
          isOpen={newModalOpen}
          onClose={() => setNewModalOpen(false)}
          title="Lodge Statutory RTS Appeal (Maharashtra RTS Act 2015)"
          subtitle={`Step ${modalStep} of 3 — Appeals are registered directly with the Departmental Appellate Authority.`}
          footer={
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
              <div>
                {modalStep > 1 ? (
                  <button onClick={() => setModalStep(modalStep - 1)} className="btn btn-secondary btn-sm">
                    Back
                  </button>
                ) : (
                  <button onClick={() => setNewModalOpen(false)} className="btn btn-secondary btn-sm">
                    Cancel
                  </button>
                )}
              </div>
              <div>
                {modalStep < 3 ? (
                  <button onClick={() => setModalStep(modalStep + 1)} className="btn btn-primary btn-sm" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span>Next: {modalStep === 1 ? 'Select Appellate Tier' : 'Evidence & Declaration'}</span>
                    <ArrowRight size={13} />
                  </button>
                ) : (
                  <button onClick={handleNewAppealSubmit} className="btn btn-primary btn-sm" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Check size={14} />
                    <span>Submit Statutory Appeal</span>
                  </button>
                )}
              </div>
            </div>
          }
        >
          {modalStep === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div className="form-group">
                <label className="form-label">Subject of Appeal / Grievance</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Unjustified SLA Breach in MPCB CTE Consent Scrutiny"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group">
                  <label className="form-label">Concerned Department</label>
                  <select
                    className="form-select"
                    value={formData.dept}
                    onChange={(e) => setFormData({ ...formData, dept: e.target.value })}
                  >
                    <option value="MPCB">Maharashtra Pollution Control Board (MPCB)</option>
                    <option value="DISH">Directorate of Industrial Safety & Health (DISH)</option>
                    <option value="MIDC">MIDC Land & Engineering</option>
                    <option value="FIRE">Directorate of Fire Services</option>
                    <option value="FOREST">State Tree Authority & Forest Dept</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Linked Clearance Application</label>
                  <select
                    className="form-select"
                    value={formData.applicationId}
                    onChange={(e) => setFormData({ ...formData, applicationId: e.target.value })}
                  >
                    <option value="APP-2026-0891">APP-2026-0891 (MPCB CTE Orange Category)</option>
                    <option value="APP-2026-0905">APP-2026-0905 (DISH Factory Building Plan)</option>
                    <option value="APP-2026-0742">APP-2026-0742 (MIDC Water Connection)</option>
                    <option value="APP-2026-0618">APP-2026-0618 (Fire Provisional NOC)</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Detailed Grounds of Grievance</label>
                <textarea
                  className="form-input"
                  rows={3}
                  value={formData.grounds}
                  onChange={(e) => setFormData({ ...formData, grounds: e.target.value })}
                  placeholder="State the date of submission, statutory SLA deadline, and specific failure of the department..."
                />
              </div>
            </div>
          )}

          {modalStep === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div className="form-group">
                <label className="form-label">Appellate Authority Tier</label>
                <select
                  className="form-select"
                  value={formData.tier}
                  onChange={(e) => setFormData({ ...formData, tier: e.target.value })}
                >
                  <option value="Tier 1: First Appellate Authority">Tier 1: First Appellate Authority (Section 8 - Regional Officer / SDO)</option>
                  <option value="Tier 2: Second Appellate Authority">Tier 2: Second Appellate Authority (Section 9 - Directorate / Commissioner)</option>
                  <option value="Tier 3: RTS Commission Tribunal">Tier 3: Maharashtra Right to Services Commission (Section 10 Tribunal)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Designated Officer / Desk in Breach (Optional)</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.officerName}
                  onChange={(e) => setFormData({ ...formData, officerName: e.target.value })}
                  placeholder="e.g. S. Patil (Sub-Regional Officer)"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Specific Statutory Relief Claimed</label>
                <textarea
                  className="form-input"
                  rows={2}
                  value={formData.reliefClaimed}
                  onChange={(e) => setFormData({ ...formData, reliefClaimed: e.target.value })}
                  placeholder="e.g. Direct deemed clearance certificate issuance and waive delay fees."
                />
              </div>
            </div>
          )}

          {modalStep === 3 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)' }}>
                  AUTOMATED ATTACHMENTS DETECTED
                </div>
                <div style={{ fontSize: '12px', color: '#0F172A', marginTop: '6px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <CheckCircle2 size={13} color="#10B981" />
                    <span>UdyamSetu Application Acknowledgment Receipt ({formData.applicationId})</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <CheckCircle2 size={13} color="#10B981" />
                    <span>Statutory SLA Audit Trail Timestamp Log</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', padding: '12px', borderRadius: '8px', backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE' }}>
                <input
                  type="checkbox"
                  id="rts-declare"
                  checked={formData.hasAffidavit}
                  onChange={(e) => setFormData({ ...formData, hasAffidavit: e.target.checked })}
                  style={{ marginTop: '3px' }}
                />
                <label htmlFor="rts-declare" style={{ fontSize: '12px', color: '#1E40AF', lineHeight: 1.5, cursor: 'pointer' }}>
                  I solemnly affirm under the Maharashtra Right to Public Services Act 2015 that the statements made herein are true to the best of my knowledge and that the statutory time limit has lapsed without lawful reason.
                </label>
              </div>
            </div>
          )}
        </Modal>

      </PageContainer>
    </AppShell>
  );
}
