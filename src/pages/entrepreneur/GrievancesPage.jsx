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
  MessageSquare
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import StatusChip from '../../components/ui/StatusChip';
import Modal from '../../components/ui/Modal';

const GRIEVANCES = [
  {
    id: 'GRV-2026-019',
    subject: 'Delay in MPCB CTE Initial Scrutiny Beyond 15 Days',
    dept: 'MPCB',
    officer: 'S. Patil (Sub-Regional Officer)',
    filedDate: '28 Aug 2026',
    status: 'review',
    statutoryAct: 'Maharashtra RTS Act 2015 Section 8 (First Appeal)',
    latestUpdate: 'First Appellate Authority (Regional Officer) summoned desk officer for explanation.',
    timeline: [
      { date: '28 Aug 2026', note: 'Statutory grievance lodged under RTS Act 2015.' },
      { date: '30 Aug 2026', note: 'Notice issued to Sub-Regional Office Nagpur.' },
      { date: '01 Sep 2026', note: 'Desk officer requested 3-day extension to verify RO recovery data.' }
    ]
  },
  {
    id: 'GRV-2026-008',
    subject: 'Demarcation Survey Discrepancy at Plot C-14',
    dept: 'MIDC',
    officer: 'V. R. Sharma (Area Manager)',
    filedDate: '10 Aug 2026',
    status: 'completed',
    statutoryAct: 'MIDC Citizen Charter Norms',
    latestUpdate: 'Joint re-survey completed on 14 Aug 2026. Revised boundary map issued.',
    timeline: [
      { date: '10 Aug 2026', note: 'Grievance submitted with cadastral map.' },
      { date: '14 Aug 2026', note: 'Re-survey completed and resolved.' }
    ]
  }
];

export default function GrievancesPage(props) {
  const navigate = useNavigate();
  const [selectedGrv, setSelectedGrv] = useState(GRIEVANCES[0]);
  const [newModalOpen, setNewModalOpen] = useState(false);

  return (
    <AppShell breadcrumbs={['Dashboard', 'Grievances & RTS Appeals']} portal="entrepreneur" {...props}>
      <PageContainer>
        
                {/* STREAMLINED HEADER */}
        <PageHeader
          badge="MAHARASHTRA RTS ACT 2015"
          title="Statutory Grievances & RTS Appeals"
          description="Direct statutory escalation mechanism to District Collectors and Appellate Authorities if approval timelines are breached."
          primaryAction={{
            label: 'Lodge New Grievance',
            icon: Plus,
            onClick: () => setNewModalOpen(true)
          }}
        />

        {/* TWO-COLUMN INBOX LAYOUT */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))', minWidth: 0, gap: '20px', alignItems: 'start' }}>
          
          {/* LEFT: GRIEVANCES LIST */}
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
              FILED STATUTORY GRIEVANCES ({GRIEVANCES.length})
            </div>

            {GRIEVANCES.map((grv) => {
              const isSelected = selectedGrv?.id === grv.id;
              return (
                <div
                  key={grv.id}
                  onClick={() => setSelectedGrv(grv)}
                  style={{
                    padding: '16px',
                    borderRadius: '12px',
                    border: isSelected ? '2px solid #2563EB' : '1px solid #E2E8F0',
                    backgroundColor: isSelected ? '#F8FAFC' : '#FFFFFF',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    transition: 'all 150ms ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                      {grv.id} • {grv.dept}
                    </span>
                    <StatusChip status={grv.status} size="sm" />
                  </div>
                  <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A' }}>
                    {grv.subject}
                  </h4>
                  <div style={{ fontSize: '12px', color: '#64748B' }}>
                    Filed on {grv.filedDate} • Officer: {grv.officer.split('(')[0]}
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT: DETAIL & TIMELINE PANEL */}
          {selectedGrv && (
            <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ borderBottom: '1px solid #E2E8F0', paddingBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                    {selectedGrv.id}
                  </span>
                  <StatusChip status={selectedGrv.status} size="sm" />
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#0F172A' }}>
                  {selectedGrv.subject}
                </h3>
              </div>

              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                  STATUTORY ESCALATION CLAUSE
                </div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A', marginTop: 2 }}>
                  {selectedGrv.statutoryAct}
                </div>
              </div>

              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)' }}>
                  LATEST APPELLATE UPDATE
                </div>
                <p style={{ fontSize: '12px', color: '#0F172A', marginTop: 4, lineHeight: 1.5 }}>
                  {selectedGrv.latestUpdate}
                </p>
              </div>

              {/* Step Timeline */}
              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: 8 }}>
                  ESCALATION PROCEEDINGS
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {selectedGrv.timeline.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: '10px', fontSize: '12px' }}>
                      <span style={{ color: '#2563EB', fontWeight: 600, fontFamily: 'var(--font-mono)', minWidth: '85px' }}>{item.date}</span>
                      <span style={{ color: '#475569' }}>{item.note}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* LODGE GRIEVANCE MODAL */}
        <Modal
          isOpen={newModalOpen}
          onClose={() => setNewModalOpen(false)}
          title="Lodge Statutory RTS Grievance (Maharashtra RTS Act 2015)"
          subtitle="Appeals are registered directly with the Departmental Appellate Authority and District Collector."
          footer={
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => setNewModalOpen(false)} className="btn btn-secondary btn-sm">
                Cancel
              </button>
              <button
                onClick={() => {
                  alert('RTS Statutory Appeal registered. Unique Appeal ID: RTS-2026-092');
                  setNewModalOpen(false);
                }}
                className="btn btn-primary btn-sm"
              >
                Submit Statutory Appeal
              </button>
            </div>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Subject of Grievance / Appeal</label>
              <input type="text" className="form-input" placeholder="e.g. SLA Breach in MPCB CTE Review" defaultValue="Delay in MPCB CTE Desk 4 Scrutiny" />
            </div>
            <div className="form-group">
              <label className="form-label">Concerned Department</label>
              <select className="form-select" defaultValue="MPCB">
                <option value="MPCB">Maharashtra Pollution Control Board (MPCB)</option>
                <option value="DISH">Directorate of Industrial Safety & Health (DISH)</option>
                <option value="MIDC">MIDC Land Department</option>
                <option value="FIRE">Directorate of Fire Services</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Grievance Description & Evidence</label>
              <textarea className="form-input" rows={3} defaultValue="Application was submitted on 12 Aug 2026. Statutory 15-day initial review timeframe has lapsed without query or NOC issuance." />
            </div>
          </div>
        </Modal>

      </PageContainer>
    </AppShell>
  );
}
