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
  ArrowRight
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import StatusChip from '../../components/ui/StatusChip';
import Modal from '../../components/ui/Modal';
import RightContextDrawer from '../../components/ui/RightContextDrawer';

const KANBAN_COLUMNS = [
  { id: 'submitted', title: 'Submitted', count: 1, color: '#64748B' },
  { id: 'review', title: 'In Review', count: 2, color: '#2563EB' },
  { id: 'query', title: 'Query Raised', count: 1, color: '#D97706' },
  { id: 'inspection', title: 'Inspection Scheduled', count: 1, color: '#7C3AED' },
  { id: 'approved', title: 'Approved', count: 4, color: '#16A34A' }
];

const APPLICATIONS = [
  {
    id: 'APP-MPCB-08491',
    approvalName: 'MPCB Consent to Establish (CTE)',
    dept: 'Pollution Control (MPCB)',
    category: 'Environmental',
    status: 'query',
    officer: 'S. Patil (Sub-Regional Officer)',
    slaDaysRemaining: 9,
    statutorySla: 45,
    risk: 'Medium',
    lastActivity: 'Query raised regarding RO mass balance sheet',
    fee: '₹2,40,000 Paid',
    submissionDate: '12 Aug 2026'
  },
  {
    id: 'APP-DISH-09204',
    approvalName: 'DISH Factory Building Plan Sanction',
    dept: 'Industrial Safety & Health',
    category: 'Factory Safety',
    status: 'review',
    officer: 'R. K. Shinde (Joint Director)',
    slaDaysRemaining: 14,
    statutorySla: 30,
    risk: 'Low',
    lastActivity: 'Structural stability cross-sections under review',
    fee: '₹1,10,000 Paid',
    submissionDate: '18 Aug 2026'
  },
  {
    id: 'APP-PWR-04910',
    approvalName: 'MSEDCL 33kV Power Line Feasibility',
    dept: 'MSEDCL',
    category: 'Utilities',
    status: 'review',
    officer: 'P. V. Kulkarni (Executive Engineer)',
    slaDaysRemaining: 21,
    statutorySla: 30,
    risk: 'Low',
    lastActivity: 'Substation load flow simulation completed',
    fee: '₹18,20,000 Paid',
    submissionDate: '20 Aug 2026'
  },
  {
    id: 'APP-FIRE-01823',
    approvalName: 'Provisional Fire Safety NOC',
    dept: 'Fire Services (MFES)',
    category: 'Fire Safety',
    status: 'approved',
    officer: 'A. G. Deshmukh (Chief Fire Officer)',
    slaDaysRemaining: 0,
    statutorySla: 15,
    risk: 'None',
    lastActivity: 'Digitally signed certificate issued',
    fee: '₹75,000 Paid',
    submissionDate: '02 Aug 2026'
  },
  {
    id: 'APP-MIDC-00291',
    approvalName: 'MIDC Plot Possession & Lease Deed',
    dept: 'MIDC',
    category: 'Land & Infra',
    status: 'approved',
    officer: 'V. R. Sharma (Area Manager)',
    slaDaysRemaining: 0,
    statutorySla: 15,
    risk: 'None',
    lastActivity: 'Registered 95-year lease deed',
    fee: '₹12,50,000 Paid',
    submissionDate: '24 Jul 2026'
  }
];

export default function ApplicationsPage(props) {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' | 'list'
  const [selectedApp, setSelectedApp] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredApps = APPLICATIONS.filter((a) =>
    a.approvalName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.dept.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppShell breadcrumbs={['Dashboard', 'Applications']} portal="entrepreneur" {...props}>
      <PageContainer>
        {/* STREAMLINED HEADER */}
        <PageHeader
          badge="STATUTORY SCRUTINY PIPELINE"
          title="Applications & Clearances"
          description="Track cross-departmental clearances and statutory SLA countdowns under the Maharashtra Right to Public Services Act 2015."
          primaryAction={{
            label: 'Start New Application',
            icon: Plus,
            onClick: () => alert('Opening Single-Window Clearance Catalog...')
          }}
        />

        {/* TOOLBAR */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginTop: '8px' }}>
          <div style={{ position: 'relative', width: '340px' }}>
            <Search size={15} color="#64748B" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Search by ID, clearance, or department..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '8px 12px 8px 36px',
                fontSize: '13px',
                borderRadius: '8px',
                border: '1px solid #CBD5E1',
                backgroundColor: '#FFFFFF',
                outline: 'none'
              }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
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
                fontSize: '13px',
                fontWeight: 500
              }}
            >
              <LayoutGrid size={14} />
              <span>Kanban Board</span>
            </button>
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
                fontSize: '13px',
                fontWeight: 500
              }}
            >
              <List size={14} />
              <span>Table View</span>
            </button>
          </div>
        </div>

        {/* 1. KANBAN BOARD VIEW */}
        {viewMode === 'kanban' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', alignItems: 'start', marginTop: '12px' }}>
            {KANBAN_COLUMNS.map((col) => {
              const colApps = filteredApps.filter((a) => a.status === col.id);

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
                            transition: 'border-color 150ms ease, box-shadow 150ms ease'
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
                              {app.status === 'approved' ? '✓ Issued' : `⏱️ ${app.slaDaysRemaining}d remaining`}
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

        {/* 2. TABLE LIST VIEW */}
        {viewMode === 'list' && (
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', overflow: 'hidden', marginTop: '12px' }}>
            <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0', textAlign: 'left', fontSize: '12px', color: '#64748B' }}>
                  <th style={{ padding: '12px 16px' }}>Application ID</th>
                  <th style={{ padding: '12px 16px' }}>Statutory Clearance</th>
                  <th style={{ padding: '12px 16px' }}>Department</th>
                  <th style={{ padding: '12px 16px' }}>Desk Officer</th>
                  <th style={{ padding: '12px 16px' }}>Status</th>
                  <th style={{ padding: '12px 16px' }}>SLA Timer</th>
                  <th style={{ padding: '12px 16px' }}>Fee</th>
                </tr>
              </thead>
              <tbody>
                {filteredApps.map((app) => (
                  <tr
                    key={app.id}
                    onClick={() => setSelectedApp(app)}
                    style={{ borderBottom: '1px solid #F1F5F9', cursor: 'pointer', fontSize: '13px' }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#F8FAFC')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#FFFFFF')}
                  >
                    <td style={{ padding: '12px 16px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>{app.id}</td>
                    <td style={{ padding: '12px 16px', fontWeight: 600, color: '#0F172A' }}>{app.approvalName}</td>
                    <td style={{ padding: '12px 16px', color: '#64748B' }}>{app.dept}</td>
                    <td style={{ padding: '12px 16px', color: '#0F172A' }}>{app.officer}</td>
                    <td style={{ padding: '12px 16px' }}><StatusChip status={app.status} size="sm" /></td>
                    <td style={{ padding: '12px 16px', fontWeight: 600, color: app.status === 'approved' ? '#16A34A' : '#EA580C', fontFamily: 'var(--font-mono)' }}>
                      {app.status === 'approved' ? 'Issued' : `${app.slaDaysRemaining}d remaining`}
                    </td>
                    <td style={{ padding: '12px 16px', color: '#64748B' }}>{app.fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* RIGHT DRAWER FOR APPLICATION DETAILS */}
        {selectedApp && (
          <RightContextDrawer
            open={!!selectedApp}
            onClose={() => setSelectedApp(null)}
            title={selectedApp.approvalName}
            subtitle={`${selectedApp.id} • ${selectedApp.dept}`}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <span style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>CURRENT STATUS</span>
                <div style={{ marginTop: '4px' }}>
                  <StatusChip status={selectedApp.status} />
                </div>
              </div>
              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', fontSize: '12px' }}>
                <div style={{ color: '#64748B' }}>Assigned Desk Officer:</div>
                <div style={{ fontWeight: 600, color: '#0F172A', marginTop: '2px' }}>{selectedApp.officer}</div>
                <div style={{ color: '#64748B', marginTop: '8px' }}>Latest Activity:</div>
                <div style={{ color: '#0F172A', marginTop: '2px' }}>{selectedApp.lastActivity}</div>
              </div>
              <button onClick={() => alert('Opening full application dossier...')} className="btn btn-primary btn-sm" style={{ width: '100%' }}>
                View Complete Dossier
              </button>
            </div>
          </RightContextDrawer>
        )}
      </PageContainer>
    </AppShell>
  );
}
