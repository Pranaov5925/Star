import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FileText,
  Plus,
  LayoutGrid,
  List,
  Search,
  Clock,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Eye,
  ChevronRight,
  ShieldCheck,
  User,
  Calendar,
  Sparkles,
  ArrowRight,
  Download,
  Filter,
  Layers,
  ClipboardCheck,
  Award
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import StatusChip from '../../components/ui/StatusChip';
import EnterpriseTable from '../../components/ui/EnterpriseTable';
import RightContextDrawer from '../../components/ui/RightContextDrawer';
import Modal from '../../components/ui/Modal';
import { useProject } from '../../context/ProjectContext';
import QueryActionModal from '../../components/ui/QueryActionModal';
import PreSubmissionChecklistModal from '../../components/ui/PreSubmissionChecklistModal';
import QueryResolutionModal from '../../components/ui/QueryResolutionModal';
import StatutoryCertificateModal from '../../components/ui/StatutoryCertificateModal';

const KANBAN_COLUMNS = [
  { id: 'submitted', title: 'Submitted', count: 1, color: '#78716C' },
  { id: 'review', title: 'In Scrutiny', count: 2, color: '#D97706' },
  { id: 'query', title: 'Query Raised', count: 1, color: '#B45309' },
  { id: 'inspection', title: 'Inspection Due', count: 1, color: '#EA580C' },
  { id: 'approved', title: 'Approved', count: 2, color: '#16A34A' }
];

const APPLICATIONS = [
  {
    id: 'APP-MPCB-08491',
    approvalName: 'MPCB Consent to Establish (CTE - Red Category ZLD)',
    dept: 'MPCB',
    category: 'Environmental',
    status: 'query',
    officer: 'Shri S. Patil (Sub-Regional Officer)',
    slaDaysRemaining: 4,
    statutorySla: 45,
    risk: 'Medium',
    lastActivity: 'Query raised regarding RO permeate recovery calculations',
    fee: '₹2,40,000 Paid',
    submissionDate: '12 Aug 2026',
    docs: [
      { name: '7/12 Land Lease Deed', verified: true },
      { name: 'ZLD Process Flow Schematic', verified: false, query: 'Mass balance revision required' },
      { name: 'Air Dispersion Model Report', verified: true }
    ]
  },
  {
    id: 'APP-DISH-09204',
    approvalName: 'DISH Factory Building Plan & Structural Sanction',
    dept: 'DISH',
    category: 'Factory Safety',
    status: 'review',
    officer: 'Er. Rajesh Shinde (Joint Director DISH)',
    slaDaysRemaining: 14,
    statutorySla: 30,
    risk: 'Low',
    lastActivity: 'Structural stability cross-sections verified by AI OCR',
    fee: '₹1,10,000 Paid',
    submissionDate: '18 Aug 2026',
    docs: [
      { name: 'Architectural Floor Plans', verified: true },
      { name: 'Chartered Civil Engineer Certificate', verified: true },
      { name: 'Fire Setback Schedule', verified: true }
    ]
  },
  {
    id: 'APP-PWR-04910',
    approvalName: 'MSEDCL 33kV Dedicated Feeder Sanction',
    dept: 'MSEDCL',
    category: 'Utilities',
    status: 'review',
    officer: 'Er. P. V. Kulkarni (Executive Engineer)',
    slaDaysRemaining: 21,
    statutorySla: 30,
    risk: 'Low',
    lastActivity: '33kV Substation load flow simulation completed',
    fee: '₹18,20,000 Paid',
    submissionDate: '20 Aug 2026',
    docs: [
      { name: 'Single Line Diagram (SLD)', verified: true },
      { name: 'Transformer Test Certificate', verified: true }
    ]
  },
  {
    id: 'APP-FIRE-01823',
    approvalName: 'Provisional Fire Safety NOC & Building Clearance',
    dept: 'MFES',
    category: 'Fire Safety',
    status: 'approved',
    officer: 'Shri A. G. Deshmukh (Chief Fire Officer)',
    slaDaysRemaining: 0,
    statutorySla: 15,
    risk: 'None',
    lastActivity: 'Digitally signed certificate issued #P-849',
    fee: '₹75,000 Paid',
    submissionDate: '02 Aug 2026',
    docs: [
      { name: 'Hydrant Network Hydraulic Calculation', verified: true },
      { name: 'Static Fire Water Tank Drawing', verified: true }
    ]
  },
  {
    id: 'APP-MIDC-00291',
    approvalName: 'MIDC Plot Possession & 95-Year Lease Deed',
    dept: 'MIDC',
    category: 'Land & Infra',
    status: 'approved',
    officer: 'Shri V. R. Sharma (Area Manager)',
    slaDaysRemaining: 0,
    statutorySla: 15,
    risk: 'None',
    lastActivity: 'Registered 95-year lease deed at Sub-Registrar',
    fee: '₹12,50,000 Paid',
    submissionDate: '24 Jul 2026',
    docs: [
      { name: 'Allotment Letter', verified: true },
      { name: 'Possession Receipt & Boundary Map', verified: true }
    ]
  }
];

export default function ApplicationsPage(props) {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'kanban'
  const [selectedApp, setSelectedApp] = useState(null);
  const [newModalOpen, setNewModalOpen] = useState(false);
  const [feedbackToast, setFeedbackToast] = useState(null);
  const [drawerTab, setDrawerTab] = useState('details');
  const [preAuditOpen, setPreAuditOpen] = useState(false);
  const [queryClearance, setQueryClearance] = useState(null);
  const [certData, setCertData] = useState(null);

  const showToast = (msg) => {
    setFeedbackToast(msg);
    setTimeout(() => setFeedbackToast(null), 3000);
  };

  const tableColumns = [
    {
      key: 'id',
      label: 'Application ID',
      width: '140px',
      type: 'mono'
    },
    {
      key: 'approvalName',
      label: 'Statutory Clearance',
      render: (val, row) => (
        <div>
          <div style={{ fontWeight: 600, color: '#0F172A' }}>{val}</div>
          <div style={{ fontSize: '11px', color: '#64748B', marginTop: 2 }}>{row.dept} • {row.category}</div>
        </div>
      )
    },
    {
      key: 'officer',
      label: 'Scrutiny Officer',
      width: '180px',
      muted: true
    },
    {
      key: 'status',
      label: 'Status',
      width: '130px',
      type: 'status'
    },
    {
      key: 'slaDaysRemaining',
      label: 'RTS Statutory Timer',
      width: '150px',
      render: (val, row) => (
        <div>
          <div style={{ fontWeight: 700, color: row.status === 'approved' ? '#16A34A' : val <= 5 ? '#DC2626' : '#D97706', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
            {row.status === 'approved' ? '✓ Clearance Issued' : `⏱️ ${val} Days Remaining`}
          </div>
          <div style={{ fontSize: '10px', color: '#64748B' }}>Statutory SLA: {row.statutorySla}d</div>
        </div>
      )
    },
    {
      key: 'fee',
      label: 'Fee Status',
      width: '120px',
      render: (val) => <span style={{ fontSize: '12px', fontFamily: 'var(--font-mono)' }}>{val}</span>
    },
    {
      key: 'actions',
      label: 'Action',
      width: '180px',
      sortable: false,
      render: (_, row) => (
        <div style={{ display: 'flex', gap: '6px' }}>
          {row.status === 'query' && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setQueryClearance(row);
              }}
              className="btn btn-sm"
              style={{
                fontSize: '11px',
                padding: '4px 8px',
                backgroundColor: '#D97706',
                color: '#FFFFFF',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '3px'
              }}
              title="Respond to Official Query"
            >
              <AlertTriangle size={11} />
              <span>Query</span>
            </button>
          )}
          {row.status === 'approved' && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setCertData({
                  certNumber: `MH-${row.dept}-CTE-2026-${row.id.split('-')[2] || '08491'}`,
                  title: `${row.approvalName} Sanction Order`,
                  dept: `${row.dept} (Govt. of Maharashtra)`,
                  subDept: 'Statutory Regional Directorate, Nagpur MIDC Division',
                  act: 'Maharashtra RTS Act 2015 & Environmental Laws',
                  applicantName: 'Vikram Joshi (Director)',
                  enterpriseName: 'GreenChem Industries Pvt Ltd',
                  location: 'Plot C-14, Butibori Industrial Zone, Nagpur MIDC',
                  category: 'Industrial Unit Sanction',
                  investment: '₹85.00 Crores',
                  issueDate: '20 Sep 2026',
                  validUntil: '19 Sep 2031 (5 Years Validity)',
                  approvingOfficer: row.officer,
                  dscSerial: 'MH-GOV-DSC-CLASS3-SHA256-88F4A19B7203E'
                });
              }}
              className="btn btn-sm"
              style={{
                fontSize: '11px',
                padding: '4px 8px',
                backgroundColor: '#059669',
                color: '#FFFFFF',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '3px'
              }}
              title="View Sanction Certificate"
            >
              <Award size={11} />
              <span>Cert</span>
            </button>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedApp(row);
            }}
            className="btn btn-secondary btn-sm"
            style={{ fontSize: '11px', padding: '4px 8px' }}
          >
            Dossier
          </button>
        </div>
      )
    }
  ];

  return (
    <AppShell breadcrumbs={['Project Command', 'Applications Register']} portal="entrepreneur" {...props}>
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
          badge="STATUTORY SCRUTINY PIPELINE"
          title="Applications & Clearances Workspace"
          description="Real-time register of statutory clearances, query threads, and RTS SLA countdown timers under the Maharashtra Right to Public Services Act 2015."
          primaryAction={{
            label: 'Start New Clearance',
            icon: Plus,
            onClick: () => setNewModalOpen(true)
          }}
          secondaryActions={[
            {
              label: 'Pre-Submission Statutory Audit',
              icon: ClipboardCheck,
              onClick: () => setPreAuditOpen(true)
            },
            {
              label: 'Export Pipeline Register',
              icon: Download,
              onClick: () => showToast('Application pipeline register exported to PDF.')
            }
          ]}
        />

        {/* VIEW MODE TOGGLE TOOLBAR */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>
              All Clearances ({APPLICATIONS.length})
            </span>
            <span style={{ fontSize: '11px', padding: '2px 8px', borderRadius: 9999, backgroundColor: '#EFF6FF', color: '#2563EB', fontWeight: 700 }}>
              2 Active Scrutiny
            </span>
            <span style={{ fontSize: '11px', padding: '2px 8px', borderRadius: 9999, backgroundColor: '#FFFBEB', color: '#D97706', fontWeight: 700 }}>
              1 Query Pending
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              onClick={() => setViewMode('list')}
              style={{
                padding: '6px 12px',
                borderRadius: '6px',
                border: '1px solid #CBD5E1',
                backgroundColor: viewMode === 'list' ? '#EFF6FF' : '#FFFFFF',
                color: viewMode === 'list' ? '#2563EB' : '#64748B',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '12px',
                fontWeight: 600,
                transition: 'all 150ms ease'
              }}
            >
              <List size={14} />
              <span>Table View</span>
            </button>
            <button
              onClick={() => setViewMode('kanban')}
              style={{
                padding: '6px 12px',
                borderRadius: '6px',
                border: '1px solid #CBD5E1',
                backgroundColor: viewMode === 'kanban' ? '#EFF6FF' : '#FFFFFF',
                color: viewMode === 'kanban' ? '#2563EB' : '#64748B',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '12px',
                fontWeight: 600,
                transition: 'all 150ms ease'
              }}
            >
              <LayoutGrid size={14} />
              <span>Pipeline Stages</span>
            </button>
          </div>
        </div>

        {/* 1. TABLE LIST VIEW (POWERED BY ENTERPRISE TABLE) */}
        {viewMode === 'list' && (
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', overflow: 'hidden' }}>
            <EnterpriseTable
              columns={tableColumns}
              data={APPLICATIONS}
              onRowClick={(row) => setSelectedApp(row)}
              searchable={true}
            />
          </div>
        )}

        {/* 2. KANBAN BOARD VIEW */}
        {viewMode === 'kanban' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', alignItems: 'start' }}>
            {KANBAN_COLUMNS.map((col) => {
              const colApps = APPLICATIONS.filter((a) => a.status === col.id);

              return (
                <div
                  key={col.id}
                  style={{
                    backgroundColor: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    borderRadius: '12px',
                    padding: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    minHeight: '380px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid #E2E8F0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: col.color }} />
                      <span style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>{col.title}</span>
                    </div>
                    <span style={{ fontSize: '11px', fontWeight: 700, padding: '2px 6px', borderRadius: '4px', backgroundColor: '#FFFFFF', border: '1px solid #CBD5E1', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
                      {colApps.length}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {colApps.length === 0 ? (
                      <div style={{ padding: '24px 8px', textAlign: 'center', color: '#94A3B8', fontSize: '12px' }}>
                        No clearances in this state
                      </div>
                    ) : (
                      colApps.map((app) => (
                        <div
                          key={app.id}
                          onClick={() => setSelectedApp(app)}
                          style={{
                            backgroundColor: '#FFFFFF',
                            border: '1px solid #E2E8F0',
                            borderRadius: '10px',
                            padding: '14px',
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '8px',
                            boxShadow: '0 1px 2px rgba(15, 23, 42, 0.04)',
                            transition: 'all 150ms ease'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = '#2563EB';
                            e.currentTarget.style.boxShadow = '0 4px 12px rgba(37, 99, 235, 0.08)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = '#E2E8F0';
                            e.currentTarget.style.boxShadow = '0 1px 2px rgba(15, 23, 42, 0.04)';
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <span style={{ fontSize: '10px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                              {app.id}
                            </span>
                            <span style={{ fontSize: '10px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
                              {app.submissionDate}
                            </span>
                          </div>

                          <h4 style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A', lineHeight: 1.35, margin: 0 }}>
                            {app.approvalName}
                          </h4>

                          <div style={{ fontSize: '11px', color: '#64748B' }}>
                            {app.dept}
                          </div>

                          <div style={{ paddingTop: '8px', borderTop: '1px solid #F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '11px' }}>
                            <span style={{ color: app.status === 'approved' ? '#16A34A' : '#EA580C', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
                              {app.status === 'approved' ? '✓ Issued' : `⏱️ ${app.slaDaysRemaining}d SLA`}
                            </span>
                            <span style={{ color: '#64748B' }}>{app.fee}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* RIGHT CONTEXT DRAWER FOR DOSSIER INSPECTION */}
        <RightContextDrawer
          isOpen={!!selectedApp}
          onClose={() => setSelectedApp(null)}
          title={selectedApp?.approvalName}
          subtitle={`${selectedApp?.id} • ${selectedApp?.dept}`}
          width="500px"
          tabs={[
            { id: 'details', label: 'Dossier Overview' },
            { id: 'docs', label: `Documents (${selectedApp?.docs?.length || 0})` },
            { id: 'queries', label: 'Queries' }
          ]}
          activeTab={drawerTab}
          onTabChange={(tab) => setDrawerTab(tab)}
          footer={
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: selectedApp?.status === 'approved' ? '#16A34A' : '#2563EB', fontFamily: 'var(--font-mono)' }}>
                {selectedApp?.status === 'approved' ? 'Statutory Safe • Issued' : `RTS SLA: ${selectedApp?.slaDaysRemaining}d Remaining`}
              </span>
              <button
                onClick={() => {
                  showToast(`Opening digital vault for ${selectedApp?.id}`);
                  navigate('/document-vault');
                }}
                className="btn btn-primary btn-sm"
              >
                Upload Clarification
              </button>
            </div>
          }
        >
          {selectedApp && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {drawerTab === 'details' && (
                <>
                  <div style={{ padding: '14px', borderRadius: '10px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div>
                      <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>STATUS</div>
                      <div style={{ marginTop: 4 }}>
                        <StatusChip status={selectedApp.status} size="sm" />
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>SUBMITTED ON</div>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A', marginTop: 2 }}>{selectedApp.submissionDate}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>DESK OFFICER</div>
                      <div style={{ fontSize: '12px', fontWeight: 600, color: '#0F172A', marginTop: 2 }}>{selectedApp.officer}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>STATUTORY FEE</div>
                      <div style={{ fontSize: '12px', fontWeight: 600, color: '#16A34A', marginTop: 2 }}>{selectedApp.fee}</div>
                    </div>
                  </div>

                  <div style={{ padding: '12px 14px', borderRadius: '8px', backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE' }}>
                    <div style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)', marginBottom: 2 }}>
                      LATEST STATUTORY ACTIVITY
                    </div>
                    <div style={{ fontSize: '12px', color: '#1E40AF', lineHeight: 1.45 }}>
                      {selectedApp.lastActivity}
                    </div>
                  </div>
                </>
              )}

              {drawerTab === 'docs' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {selectedApp.docs?.map((doc, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: '12px',
                        borderRadius: '8px',
                        backgroundColor: '#FFFFFF',
                        border: '1px solid #E2E8F0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: '12px'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <FileText size={15} color="#2563EB" />
                        <span style={{ fontWeight: 600, color: '#0F172A' }}>{doc.name}</span>
                      </div>
                      <span style={{ fontSize: '11px', color: doc.verified ? '#16A34A' : '#EA580C', fontWeight: 600 }}>
                        {doc.verified ? '✓ Verified' : '● Query Active'}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {drawerTab === 'queries' && (
                <div style={{ padding: '14px', borderRadius: '8px', backgroundColor: '#FFFBEB', border: '1px solid #FDE68A' }}>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#D97706', fontFamily: 'var(--font-mono)' }}>
                    ACTIVE SCRUTINY QUERY
                  </div>
                  <p style={{ fontSize: '12px', color: '#92400E', marginTop: 4, lineHeight: 1.45, margin: '4px 0 0 0' }}>
                    {selectedApp.lastActivity}
                  </p>
                  <button
                    onClick={() => {
                      showToast('Redirecting to Document Vault upload dropzone...');
                      navigate('/document-vault');
                    }}
                    className="btn btn-primary btn-sm"
                    style={{ marginTop: '12px', fontSize: '11px' }}
                  >
                    Submit Proof via Vault
                  </button>
                </div>
              )}
            </div>
          )}
        </RightContextDrawer>

        {/* START NEW CLEARANCE MODAL */}
        <Modal
          isOpen={newModalOpen}
          onClose={() => setNewModalOpen(false)}
          title="Initiate Statutory Industrial Clearance"
          subtitle="Single-window statutory application routing under Maharashtra Right to Services Act 2015."
          footer={
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => setNewModalOpen(false)} className="btn btn-secondary btn-sm">
                Cancel
              </button>
              <button
                onClick={() => {
                  setNewModalOpen(false);
                  showToast('Application draft registered! Routing to Document Vault for dossier upload.');
                  navigate('/document-vault');
                }}
                className="btn btn-primary btn-sm"
              >
                Proceed to Dossier Upload
              </button>
            </div>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="form-group">
              <label className="form-label">Statutory Clearance Category</label>
              <select className="form-input">
                <option>MPCB Consent to Establish (CTE - Red Category ZLD)</option>
                <option>DISH Factory Building Plan Approval</option>
                <option>Provisional Fire Safety NOC (MFES)</option>
                <option>MSEDCL 33kV Dedicated Feeder Sanction</option>
                <option>Tree Authority Felling NOC (MIDC)</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Project / Manufacturing Unit</label>
              <input
                type="text"
                className="form-input"
                defaultValue="GreenChem Chemical Plant (Phase 1) • Plot C-14, MIDC Butibori"
                readOnly
              />
            </div>
            <div style={{ padding: '10px 12px', borderRadius: '8px', backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0', fontSize: '12px', color: '#166534' }}>
              ℹ️ Pre-scrutiny will automatically check pre-verified land lease deeds from your Document Vault.
            </div>
          </div>
        </Modal>

        {/* PRE-SUBMISSION STATUTORY READINESS CHECKLIST MODAL */}
        <PreSubmissionChecklistModal
          isOpen={preAuditOpen}
          onClose={() => setPreAuditOpen(false)}
          targetApproval="MPCB Consent to Establish (CTE - Red Category ZLD)"
        />

        {/* TWO-WAY QUERY RESOLUTION MODAL */}
        <QueryResolutionModal
          isOpen={!!queryClearance}
          onClose={() => setQueryClearance(null)}
          clearanceId={queryClearance?.id || 'APP-MPCB-08491'}
          clearanceName={queryClearance?.approvalName || 'MPCB Consent to Establish'}
        />

        {/* STATUTORY CLEARANCE CERTIFICATE MODAL */}
        <StatutoryCertificateModal
          isOpen={!!certData}
          onClose={() => setCertData(null)}
          certificateData={certData || undefined}
        />
      </PageContainer>
    </AppShell>
  );
}
