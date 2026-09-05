import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ClipboardList,
  Clock,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  FileText,
  Search,
  Filter,
  Eye,
  Check,
  X,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  UserCheck,
  Calendar,
  LayoutGrid,
  List,
  UploadCloud,
  Layers,
  Building2,
  ChevronRight,
  Send,
  AlertCircle
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHero from '../../components/layout/PageHero';
import StatusChip from '../../components/ui/StatusChip';
import Modal from '../../components/ui/Modal';
import RightContextDrawer from '../../components/ui/RightContextDrawer';

/* ============================================================
   OFFICER SCRUTINY QUEUE DATA
   ============================================================ */

const OFFICER_QUEUE = [
  {
    id: 'APP-MPCB-08491',
    applicant: 'Vikram Joshi (Director)',
    org: 'GreenChem Industries Pvt Ltd',
    project: 'GreenChem Chemical Plant (Nagpur MIDC)',
    approvalType: 'Consent to Establish (CTE - Red Category)',
    dept: 'MPCB',
    priority: 'Critical',
    status: 'query',
    slaDaysRemaining: 4,
    statutorySla: 45,
    riskScore: 78,
    assignedOfficer: 'Rajendra Joshi (Joint Director)',
    lastActivity: 'Query raised regarding RO permeate mass balance',
    feePaid: '₹2,40,000',
    submissionDate: '12 Aug 2026',
    docs: [
      { name: '7/12 Land Lease Deed', verified: true, confidence: '99.8%' },
      { name: 'ZLD Mass Balance P&ID', verified: false, flag: 'RO recovery deficit flagged by AI' },
      { name: 'Air Emission Dispersion Model', verified: true, confidence: '98.5%' }
    ]
  },
  {
    id: 'APP-DISH-09204',
    applicant: 'Vikram Joshi (Director)',
    org: 'GreenChem Industries Pvt Ltd',
    project: 'GreenChem Chemical Plant (Nagpur MIDC)',
    approvalType: 'Factory Building Plan Approval',
    dept: 'DISH',
    priority: 'High',
    status: 'review',
    slaDaysRemaining: 9,
    statutorySla: 30,
    riskScore: 24,
    assignedOfficer: 'Rajendra Joshi (Joint Director)',
    lastActivity: 'Structural cross-sections verified by AI OCR',
    feePaid: '₹1,10,000',
    submissionDate: '18 Aug 2026',
    docs: [
      { name: 'Architectural Floor Plans', verified: true, confidence: '99.4%' },
      { name: 'Chartered Engineer Stability Cert', verified: true, confidence: '99.0%' },
      { name: 'Fire Egress Width Calculation', verified: true, confidence: '98.2%' }
    ]
  },
  {
    id: 'APP-BAT-01029',
    applicant: 'Dr. Anand Deshpande',
    org: 'Sahyadri Energy Solutions Ltd',
    project: 'Sahyadri Battery Gigafactory (Pune)',
    approvalType: 'Mega Anchor Factory Sanction',
    dept: 'DISH / DI',
    priority: 'Medium',
    status: 'review',
    slaDaysRemaining: 18,
    statutorySla: 30,
    riskScore: 15,
    assignedOfficer: 'Rajendra Joshi (Joint Director)',
    lastActivity: 'Initial scrutiny passed with 0 discrepancies',
    feePaid: '₹5,50,000',
    submissionDate: '24 Aug 2026',
    docs: [
      { name: 'MIDC Plot Possession', verified: true, confidence: '100%' },
      { name: 'Hazardous Chemical Storage Plan', verified: true, confidence: '98.9%' }
    ]
  },
  {
    id: 'APP-AGR-00481',
    applicant: 'Kishore Patil',
    org: 'Marathwada Bio-Refineries',
    project: 'Agro-Biotech Hub (Shendra DMIC)',
    approvalType: 'Consent to Establish (Orange Category)',
    dept: 'MPCB',
    priority: 'Low',
    status: 'approved',
    slaDaysRemaining: 0,
    statutorySla: 21,
    riskScore: 8,
    assignedOfficer: 'Rajendra Joshi (Joint Director)',
    lastActivity: 'Digitally signed CTE issued',
    feePaid: '₹75,000',
    submissionDate: '01 Aug 2026',
    docs: [
      { name: 'FSSAI Manufacturing License', verified: true, confidence: '99.6%' }
    ]
  }
];

export default function OfficerDashboard(props) {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'kanban'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedApp, setSelectedApp] = useState(null);
  const [decisionModal, setDecisionModal] = useState(null); // 'APPROVE' | 'REJECT' | 'QUERY' | 'INSPECT'
  const [queryText, setQueryText] = useState('Please clarify RO permeate recovery rate under Section 25.');

  const filteredQueue = OFFICER_QUEUE.filter((item) =>
    item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.applicant.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.project.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.approvalType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell breadcrumbs={['Officer Portal', 'Scrutiny Desk']} portal="officer" {...props}>
      <PageContainer>
        
        {/* ============================================================
            1. OFFICER MISSION CONTROL HERO
            ============================================================ */}
        <PageHero
          badge="GOVERNMENT OF MAHARASHTRA • SCRUTINY DESK 4"
          title="Shri Rajendra Joshi — Joint Director Scrutiny Desk"
          subtitle="Directorate of Industrial Safety & Health (DISH) & MPCB Taskforce • Nagpur & Vidarbha Division"
          status="completed"
          actions={[
            { label: 'Review Next Priority Dossier', icon: FileText, onClick: () => setSelectedApp(OFFICER_QUEUE[0]), primary: true },
            { label: 'Assign Field Inspection', icon: UserCheck, onClick: () => navigate('/officer/inspections') },
            { label: 'SLA Monitor', icon: Clock, onClick: () => navigate('/officer/sla') }
          ]}
          metrics={[
            { label: 'ASSIGNED QUEUE', value: `${OFFICER_QUEUE.length} Dossiers`, color: '#0F172A', sub: 'Active Scrutiny' },
            { label: 'NEARING SLA BREACH (<5D)', value: '1 Dossier', color: '#DC2626', sub: 'APP-MPCB-08491 (4d)' },
            { label: 'AVERAGE TURNAROUND', value: '11.4 Days', color: '#16A34A', sub: 'State SLA Standard: 30d' },
            { label: 'AI PRE-SCRUTINY ASSIST', value: '99.4% Precision', color: '#2563EB', sub: 'Zero Manual Extraction' }
          ]}
          aiSummary="Officer Alert: Application APP-MPCB-08491 has 4 statutory days remaining before Right to Public Services Act escalation to the District Collector. Recommend reviewing applicant's RO reply today."
        />

        {/* ============================================================
            2. WORKLOAD METRICS STRIP
            ============================================================ */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '16px' }}>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>CRITICAL PRIORITY</div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: '#DC2626', fontFamily: 'var(--font-mono)', marginTop: 4 }}>1 Dossier</div>
            <div style={{ fontSize: '11px', color: '#64748B', marginTop: 2 }}>&lt; 5 Days SLA</div>
          </div>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>PENDING SCRUTINY</div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)', marginTop: 4 }}>2 Dossiers</div>
            <div style={{ fontSize: '11px', color: '#64748B', marginTop: 2 }}>DISH & Power Line</div>
          </div>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>WAITING APPLICANT</div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: '#D97706', fontFamily: 'var(--font-mono)', marginTop: 4 }}>1 Dossier</div>
            <div style={{ fontSize: '11px', color: '#64748B', marginTop: 2 }}>Query Raised</div>
          </div>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>INSPECTIONS TODAY</div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: '#7C3AED', fontFamily: 'var(--font-mono)', marginTop: 4 }}>1 Joint Audit</div>
            <div style={{ fontSize: '11px', color: '#64748B', marginTop: 2 }}>Butibori MIDC</div>
          </div>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>APPROVED THIS WEEK</div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)', marginTop: 4 }}>4 Clearances</div>
            <div style={{ fontSize: '11px', color: '#64748B', marginTop: 2 }}>100% On-Time</div>
          </div>
        </div>

        {/* ============================================================
            3. SCRUTINY QUEUE TOOLBAR & TABLE / KANBAN
            ============================================================ */}
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#0F172A' }}>
                Application Scrutiny Queue
              </h3>
              <p style={{ fontSize: '12px', color: '#64748B' }}>
                Statutory queue ordered by RTS SLA deadline urgency and AI risk flags.
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ position: 'relative', width: '280px' }}>
                <Search size={14} color="#64748B" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  placeholder="Search by ID, applicant, or project..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ width: '100%', padding: '6px 10px 6px 32px', fontSize: '12px', borderRadius: '6px', border: '1px solid #CBD5E1', outline: 'none' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '4px' }}>
                <button
                  onClick={() => setViewMode('table')}
                  style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid #CBD5E1', backgroundColor: viewMode === 'table' ? '#EFF6FF' : '#FFF', color: viewMode === 'table' ? '#2563EB' : '#64748B', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: '12px' }}
                >
                  <List size={13} />
                  <span>Table</span>
                </button>
                <button
                  onClick={() => setViewMode('kanban')}
                  style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid #CBD5E1', backgroundColor: viewMode === 'kanban' ? '#EFF6FF' : '#FFF', color: viewMode === 'kanban' ? '#2563EB' : '#64748B', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: '12px' }}
                >
                  <LayoutGrid size={13} />
                  <span>Kanban</span>
                </button>
              </div>
            </div>
          </div>

          {/* TABLE VIEW */}
          {viewMode === 'table' ? (
            <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0', textAlign: 'left', fontSize: '12px', color: '#64748B' }}>
                  <th style={{ padding: '12px 14px' }}>App ID & Priority</th>
                  <th style={{ padding: '12px 14px' }}>Applicant & Project</th>
                  <th style={{ padding: '12px 14px' }}>Approval Type</th>
                  <th style={{ padding: '12px 14px' }}>Department</th>
                  <th style={{ padding: '12px 14px' }}>SLA Remaining</th>
                  <th style={{ padding: '12px 14px' }}>Risk Score</th>
                  <th style={{ padding: '12px 14px' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredQueue.map((item) => (
                  <tr key={item.id} style={{ borderBottom: '1px solid #F1F5F9', fontSize: '13px' }}>
                    <td style={{ padding: '12px 14px' }}>
                      <div style={{ fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>{item.id}</div>
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 700,
                          padding: '1px 6px',
                          borderRadius: '4px',
                          fontFamily: 'var(--font-mono)',
                          backgroundColor: item.priority === 'Critical' ? '#FEF2F2' : item.priority === 'High' ? '#FFFBEB' : '#F0FDF4',
                          color: item.priority === 'Critical' ? '#DC2626' : item.priority === 'High' ? '#D97706' : '#16A34A'
                        }}
                      >
                        {item.priority} Priority
                      </span>
                    </td>
                    <td style={{ padding: '12px 14px' }}>
                      <div style={{ fontWeight: 600, color: '#0F172A' }}>{item.applicant}</div>
                      <div style={{ fontSize: '11px', color: '#64748B' }}>{item.project}</div>
                    </td>
                    <td style={{ padding: '12px 14px', color: '#0F172A', fontWeight: 500 }}>
                      {item.approvalType}
                    </td>
                    <td style={{ padding: '12px 14px', color: '#64748B' }}>{item.dept}</td>
                    <td style={{ padding: '12px 14px' }}>
                      <div style={{ fontWeight: 700, color: item.slaDaysRemaining <= 5 ? '#DC2626' : '#0F172A', fontFamily: 'var(--font-mono)' }}>
                        {item.slaDaysRemaining === 0 ? 'Approved' : `${item.slaDaysRemaining} Days`}
                      </div>
                      <div style={{ fontSize: '10px', color: '#64748B' }}>Statutory: {item.statutorySla}d</div>
                    </td>
                    <td style={{ padding: '12px 14px' }}>
                      <span style={{ fontWeight: 700, color: item.riskScore > 50 ? '#DC2626' : '#16A34A', fontFamily: 'var(--font-mono)' }}>
                        {item.riskScore}/100
                      </span>
                    </td>
                    <td style={{ padding: '12px 14px' }}>
                      <button
                        onClick={() => setSelectedApp(item)}
                        className="btn btn-primary btn-sm"
                        style={{ fontSize: '11px', padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '4px' }}
                      >
                        <span>Open Workspace</span>
                        <ChevronRight size={13} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            /* KANBAN VIEW */
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px' }}>
              {['Submitted', 'In Review', 'Query Raised', 'Approved'].map((statusKey) => {
                const colApps = filteredQueue.filter((a) => {
                  if (statusKey === 'Submitted') return a.status === 'submitted';
                  if (statusKey === 'In Review') return a.status === 'review';
                  if (statusKey === 'Query Raised') return a.status === 'query';
                  if (statusKey === 'Approved') return a.status === 'approved';
                  return false;
                });

                return (
                  <div key={statusKey} style={{ backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '14px', minHeight: '360px' }}>
                    <div style={{ fontSize: '12px', fontWeight: 700, color: '#0F172A', marginBottom: '12px', display: 'flex', justifyContent: 'space-between' }}>
                      <span>{statusKey}</span>
                      <span style={{ color: '#64748B', fontFamily: 'var(--font-mono)' }}>{colApps.length}</span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {colApps.map((item) => (
                        <div
                          key={item.id}
                          onClick={() => setSelectedApp(item)}
                          style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '12px', cursor: 'pointer', boxShadow: '0 1px 2px rgba(15, 23, 42, 0.04)' }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                            <span>{item.id}</span>
                            <span style={{ color: item.slaDaysRemaining <= 5 ? '#DC2626' : '#64748B' }}>{item.slaDaysRemaining}d SLA</span>
                          </div>
                          <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A', marginTop: 4 }}>
                            {item.approvalType}
                          </div>
                          <div style={{ fontSize: '11px', color: '#64748B', marginTop: 2 }}>
                            {item.org}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>

        {/* ============================================================
            4. 3-COLUMN SPLIT APPLICATION SCRUTINY WORKSPACE (DRAWER / MODAL)
            ============================================================ */}
        <RightContextDrawer
          isOpen={!!selectedApp}
          onClose={() => setSelectedApp(null)}
          title={selectedApp?.approvalType}
          subtitle={`${selectedApp?.id} • ${selectedApp?.org}`}
          width="760px"
          tabs={[
            { id: 'review', label: 'Dossier Review' },
            { id: 'ai', label: 'AI OCR Highlights' },
            { id: 'queries', label: 'Queries & Messages', count: selectedApp?.status === 'query' ? 1 : 0 },
            { id: 'decision', label: 'Officer Decision' }
          ]}
          activeTab="review"
          footer={
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', fontWeight: 600, color: selectedApp?.slaDaysRemaining <= 5 ? '#DC2626' : '#2563EB', fontFamily: 'var(--font-mono)' }}>
                SLA: {selectedApp?.slaDaysRemaining} Days Remaining
              </span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => { setDecisionModal('QUERY'); }}
                  className="btn btn-secondary btn-sm"
                  style={{ color: '#D97706', borderColor: '#FDE68A' }}
                >
                  Raise Query
                </button>
                <button
                  onClick={() => { setDecisionModal('APPROVE'); }}
                  className="btn btn-primary btn-sm"
                  style={{ backgroundColor: '#16A34A' }}
                >
                  <Check size={14} style={{ marginRight: 4 }} />
                  Issue Clearance NOC
                </button>
              </div>
            </div>
          }
        >
          {selectedApp && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              {/* Application Header Card */}
              <div style={{ padding: '16px', borderRadius: '12px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>APPLICANT & UNIT</div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A', marginTop: 2 }}>{selectedApp.applicant}</div>
                  <div style={{ fontSize: '12px', color: '#64748B' }}>{selectedApp.org}</div>
                </div>
                <div>
                  <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>STATUTORY MANDATE</div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A', marginTop: 2 }}>{selectedApp.dept}</div>
                  <div style={{ fontSize: '12px', color: '#16A34A', fontWeight: 600 }}>Fee: {selectedApp.feePaid}</div>
                </div>
              </div>

              {/* AI Pre-Scrutiny Extraction Panel */}
              <div style={{ padding: '16px', borderRadius: '12px', backgroundColor: '#EEF2FF', border: '1px solid #C7D2FE' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <Sparkles size={16} color="#4F46E5" />
                  <span style={{ fontSize: '12px', fontWeight: 700, color: '#4F46E5', fontFamily: 'var(--font-mono)' }}>
                    AI OCR PRE-SCRUTINY EXTRACTION SUMMARY
                  </span>
                </div>
                <p style={{ fontSize: '13px', color: '#3730A3', lineHeight: 1.5 }}>
                  The AI has verified land lease deed boundaries against Maharashtra GIS (100% match). However, the Zero Liquid Discharge (ZLD) mass balance indicates an 87.5% RO permeate recovery, whereas Red Category effluent standards mandate 90.0% recovery.
                </p>
              </div>

              {/* Submitted Dossier Documents with AI Verification Flags */}
              <div>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '10px' }}>
                  SUBMITTED TECHNICAL DOSSIER ({selectedApp.docs.length} FILES)
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {selectedApp.docs.map((doc, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: '12px 14px',
                        borderRadius: '8px',
                        backgroundColor: '#FFFFFF',
                        border: '1px solid #E2E8F0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: '13px'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <FileText size={16} color="#2563EB" />
                        <span style={{ fontWeight: 600, color: '#0F172A' }}>{doc.name}</span>
                      </div>
                      <div>
                        {doc.verified ? (
                          <span style={{ fontSize: '11px', color: '#16A34A', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <CheckCircle2 size={13} />
                            <span>AI Verified ({doc.confidence})</span>
                          </span>
                        ) : (
                          <span style={{ fontSize: '11px', color: '#DC2626', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <AlertTriangle size={13} />
                            <span>{doc.flag}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Officer Query Thread */}
              <div>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '10px' }}>
                  OFFICIAL QUERY & REASONING THREAD
                </div>
                <div style={{ padding: '14px', borderRadius: '8px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ fontSize: '12px', color: '#475569' }}>
                    <strong>Officer Note (S. Patil):</strong> "Clarification requested on MEE condensate recovery calculation."
                  </div>
                  <div style={{ fontSize: '12px', color: '#2563EB', padding: '8px 10px', backgroundColor: '#EFF6FF', borderRadius: '6px' }}>
                    <strong>Applicant Reply:</strong> "Attached updated mass balance schematic reflecting 92.5% total water recovery via secondary RO."
                  </div>
                </div>
              </div>

            </div>
          )}
        </RightContextDrawer>

        {/* ============================================================
            5. OFFICER DECISION CONFIRMATION MODALS
            ============================================================ */}
        <Modal
          isOpen={!!decisionModal}
          onClose={() => setDecisionModal(null)}
          title={
            decisionModal === 'APPROVE'
              ? 'Issue Digitally Signed Statutory NOC'
              : decisionModal === 'QUERY'
              ? 'Raise Official Scrutiny Query to Applicant'
              : 'Decision Confirmation'
          }
          subtitle={`Application ID: ${selectedApp?.id} • ${selectedApp?.org}`}
          footer={
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => setDecisionModal(null)} className="btn btn-secondary btn-sm">
                Cancel
              </button>
              <button
                onClick={() => {
                  alert(decisionModal === 'APPROVE' ? 'Clearance NOC Digitally Signed & Dispatched to Applicant!' : 'Query sent to Applicant. SLA paused under RTS rules.');
                  setDecisionModal(null);
                  setSelectedApp(null);
                }}
                className={`btn ${decisionModal === 'APPROVE' ? 'btn-success' : 'btn-primary'} btn-sm`}
              >
                Confirm & Dispatch
              </button>
            </div>
          }
        >
          {decisionModal === 'APPROVE' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
              <p>You are about to issue the <strong>Consent to Establish (CTE)</strong> under Section 25 of Water Act 1974.</p>
              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0', color: '#166534' }}>
                ✓ Digital Certificate generated with cryptographic SHA-256 seal and QR verification key.
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label className="form-label">Query Description & Statutory Rule Reference</label>
              <textarea
                className="form-input"
                rows={3}
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
              />
              <div style={{ fontSize: '11px', color: '#64748B' }}>
                Note: Under Maharashtra RTS Act 2015, raising an official query automatically halts the SLA timer until the applicant submits clarification.
              </div>
            </div>
          )}
        </Modal>

      </PageContainer>
    </AppShell>
  );
}
