import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  UploadCloud,
  FilePlus,
  GitBranch,
  Bot,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Calendar,
  Building2,
  FileCheck,
  ShieldCheck,
  TrendingUp,
  Activity,
  Layers,
  ChevronRight,
  AlertCircle,
  FileText,
  Eye,
  Check,
  Zap,
  Droplet,
  Flame
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHero from '../../components/layout/PageHero';
import StatusChip from '../../components/ui/StatusChip';
import RightContextDrawer from '../../components/ui/RightContextDrawer';
import Modal from '../../components/ui/Modal';
import WhatIfSimulatorModal from '../../components/ui/WhatIfSimulatorModal';

/* ============================================================
   PROJECT LIFECYCLE & ACTIVITY DATA
   ============================================================ */

const LIFECYCLE_STAGES = [
  { id: 1, name: 'Planning & DPR', status: 'completed', approvals: ['MIDC Land In-Principle', 'Project Feasibility'] },
  { id: 2, name: 'Land Allotment', status: 'completed', approvals: ['MIDC Plot Possession', '95-Year Lease Deed'] },
  { id: 3, name: 'Pre-Construction', status: 'completed', approvals: ['Topographic Survey', 'Soil Investigation'] },
  { id: 4, name: 'Environment & Fire', status: 'active', approvals: ['MPCB CTE (ZLD)', 'Provisional Fire NOC'] },
  { id: 5, name: 'Factory Sanction', status: 'pending', approvals: ['DISH Building Plan', 'Structural Safety'] },
  { id: 6, name: 'Joint Inspection', status: 'pending', approvals: ['MPCB & DISH Audit', 'Hydrant Pressure Test'] },
  { id: 7, name: 'Power Charging', status: 'pending', approvals: ['MSEDCL 33kV Feeder', 'Transformer Safety'] },
  { id: 8, name: 'Commercial Ops', status: 'pending', approvals: ['Consent to Operate (CTO)', 'Form 4 License'] },
  { id: 9, name: 'PSI 2024 Incentives', status: 'pending', approvals: ['Stamp Duty Refund', 'Power Rebate Claim'] }
];

const ACTIVE_CLEARANCES = [
  {
    id: 'CLR-MPCB-08491',
    code: 'CTE-RED-084',
    name: 'Consent to Establish (CTE - Red Category Zero Liquid Discharge)',
    dept: 'MPCB Nagpur Regional Office',
    officer: 'Shri S. Patil (Sub-Regional Officer)',
    status: 'query',
    slaRemaining: '4 Days Remaining',
    statutorySla: 45,
    note: 'Query raised regarding RO permeate mass balance. Revised P&ID uploaded to vault.'
  },
  {
    id: 'CLR-DISH-09142',
    code: 'DISH-BP-091',
    name: 'DISH Factory Building Plan & Structural Safety Sanction',
    dept: 'Directorate of Industrial Safety & Health',
    officer: 'Er. Rajesh Shinde (Joint Director DISH)',
    status: 'review',
    slaRemaining: '14 Days Remaining',
    statutorySla: 30,
    note: 'Structural engineer verification passed. Scrutiny report pending digital signature.'
  }
];

const RECENT_ACTIVITIES = [
  {
    id: 'act-1',
    title: 'Query Clarification Submitted',
    desc: 'RO permeate mass balance schematic uploaded to MPCB CTE dossier.',
    time: '2 hours ago',
    type: 'upload',
    badge: 'MPCB'
  },
  {
    id: 'act-2',
    title: 'Provisional Fire NOC Issued',
    desc: 'Directorate of Maharashtra Fire Services approved provisional safety certificate #P-849.',
    time: 'Yesterday',
    type: 'success',
    badge: 'MFES'
  },
  {
    id: 'act-3',
    title: '33kV Feeder Charging Sanctioned',
    desc: 'MSEDCL technical committee completed dedicated HT bay charging feasibility.',
    time: '3 days ago',
    type: 'info',
    badge: 'MSEDCL'
  },
  {
    id: 'act-4',
    title: 'Joint Field Inspection Scheduled',
    desc: 'Combined MPCB and DISH site audit confirmed for Plot C-14, Butibori Phase II.',
    time: '5 days ago',
    type: 'calendar',
    badge: 'DISH / MPCB'
  }
];

export default function EntrepreneurDashboard(props) {
  const navigate = useNavigate();
  const [selectedStage, setSelectedStage] = useState(LIFECYCLE_STAGES[3]); // Environment & Fire
  const [whatIfOpen, setWhatIfOpen] = useState(false);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);

  return (
    <AppShell breadcrumbs={['Project Command', 'Executive Dashboard']} portal="entrepreneur" {...props}>
      <PageContainer>
        {/* ============================================================
            1. EXECUTIVE HERO
            ============================================================ */}
        <PageHero
          badge="PROJECT COMMAND & STATUTORY REPOSITORY"
          title="GreenChem Chemical Plant (Phase 1)"
          subtitle="Plot C-14, MIDC Butibori Industrial Area, Nagpur, Maharashtra • Red Category Agro-Chemical Unit"
          status="in-progress"
          actions={[
            {
              label: 'Track All Clearances',
              icon: FileText,
              onClick: () => navigate('/applications'),
              primary: true
            },
            {
              label: 'Document Vault (18)',
              icon: FileCheck,
              onClick: () => navigate('/document-vault')
            },
            {
              label: 'Simulate Changes',
              icon: Sparkles,
              onClick: () => setWhatIfOpen(true)
            }
          ]}
          metrics={[
            { label: 'STATUTORY APPROVALS', value: '5 of 14', color: '#2563EB', sub: '35% Clearances Issued' },
            { label: 'ESTIMATED INVESTMENT', value: '₹142.5 Cr', color: '#0F172A', sub: 'Mega Project Tier' },
            { label: 'TARGET COD DATE', value: '15 Dec 2026', color: '#0F172A', sub: '98 Days Ahead of Schedule' },
            { label: 'RTS SLA COMPLIANCE', value: '100% On-Time', color: '#16A34A', sub: 'Zero Statutory Violations' }
          ]}
          aiSummary="AI Statutory Copilot: Your project is advancing 12% faster than regional averages. Ensure Chartered Engineer Structural Certificate is uploaded to prevent delays in DISH factory plan sanction."
        />

        {/* ============================================================
            2. INTERACTIVE 9-STAGE PROJECT LIFECYCLE TIMELINE
            ============================================================ */}
        <section
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E2E8F0',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)',
            marginBottom: '24px'
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '20px',
              flexWrap: 'wrap',
              gap: '10px'
            }}
          >
            <div>
              <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
                End-to-End Industrial Project Lifecycle
              </h3>
              <p style={{ fontSize: '13px', color: '#64748B', marginTop: '3px', margin: 0 }}>
                9 continuous statutory milestones from planning to commercial commissioning and annual renewals.
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span
                style={{
                  padding: '4px 10px',
                  borderRadius: 6,
                  backgroundColor: '#EFF6FF',
                  color: '#2563EB',
                  fontSize: '12px',
                  fontWeight: 600,
                  fontFamily: 'var(--font-mono)'
                }}
              >
                CURRENT: STAGE 04 • ENVIRONMENT & FIRE
              </span>
              <button
                onClick={() => setWhatIfOpen(true)}
                className="btn btn-secondary btn-sm"
                style={{ fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <Sparkles size={13} color="#4F46E5" />
                <span>What-If Simulator</span>
              </button>
            </div>
          </div>

          {/* Stepper Timeline Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(105px, 1fr))',
              gap: '8px',
              position: 'relative'
            }}
          >
            {LIFECYCLE_STAGES.map((st) => {
              const isSelected = selectedStage.id === st.id;
              const isCompleted = st.status === 'completed';
              const isActive = st.status === 'active';

              return (
                <div
                  key={st.id}
                  onClick={() => setSelectedStage(st)}
                  style={{
                    padding: '12px 10px',
                    borderRadius: '10px',
                    backgroundColor: isSelected ? '#EFF6FF' : isActive ? '#FFFFFF' : '#F8FAFC',
                    border: isSelected ? '2px solid #2563EB' : isActive ? '2px solid #3B82F6' : '1px solid #E2E8F0',
                    cursor: 'pointer',
                    textAlign: 'center',
                    transition: 'all 150ms ease',
                    position: 'relative'
                  }}
                >
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      margin: '0 auto 6px auto',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '11px',
                      fontWeight: 700,
                      backgroundColor: isCompleted ? '#16A34A' : isActive ? '#2563EB' : '#E2E8F0',
                      color: isCompleted || isActive ? '#FFFFFF' : '#64748B'
                    }}
                  >
                    {isCompleted ? <Check size={14} /> : st.id}
                  </div>
                  <div
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      color: isSelected || isActive ? '#2563EB' : '#0F172A',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}
                  >
                    {st.name}
                  </div>
                  <div style={{ fontSize: '9px', color: '#64748B', fontFamily: 'var(--font-mono)', marginTop: '2px' }}>
                    {st.status.toUpperCase()}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Selected Stage Detail Drawer Preview */}
          <div
            style={{
              marginTop: '16px',
              padding: '14px 18px',
              borderRadius: '10px',
              backgroundColor: '#F8FAFC',
              border: '1px solid #E2E8F0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                STAGE {selectedStage.id} CLEARANCES:
              </span>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {selectedStage.approvals.map((appr, i) => (
                  <span
                    key={i}
                    style={{
                      padding: '3px 8px',
                      borderRadius: 4,
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #CBD5E1',
                      fontSize: '12px',
                      fontWeight: 500,
                      color: '#0F172A'
                    }}
                  >
                    {appr}
                  </span>
                ))}
              </div>
            </div>
            <button
              onClick={() => navigate('/approval-navigator')}
              style={{
                fontSize: '12px',
                color: '#2563EB',
                fontWeight: 600,
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <span>Explore Full Dependency Graph</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </section>

        {/* ============================================================
            3. TWO-COLUMN EXECUTIVE OVERVIEW
               Left: Active Clearance Actions | Right: Activity Feed & Health
            ============================================================ */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))', minWidth: 0, gap: '24px' }}>
          {/* LEFT: ACTIVE CLEARANCE MILESTONES */}
          <section
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
                  Active Clearance Milestones
                </h3>
                <p style={{ fontSize: '12px', color: '#64748B', marginTop: '2px', margin: 0 }}>
                  Live RTS countdowns & assigned desk scrutiny officers
                </p>
              </div>
              <button
                onClick={() => navigate('/applications')}
                className="btn btn-ghost btn-sm"
                style={{ fontSize: '12px', color: '#2563EB', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <span>Applications Desk (14)</span>
                <ChevronRight size={14} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {ACTIVE_CLEARANCES.map((item) => (
                <div
                  key={item.id}
                  style={{
                    padding: '16px',
                    borderRadius: '12px',
                    border: '1px solid #E2E8F0',
                    backgroundColor: '#FFFFFF',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                        {item.code}
                      </span>
                      <StatusChip status={item.status} size="sm" />
                    </div>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: item.status === 'query' ? '#EA580C' : '#2563EB', fontFamily: 'var(--font-mono)' }}>
                      ⏱️ {item.slaRemaining}
                    </span>
                  </div>

                  <div>
                    <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
                      {item.name}
                    </h4>
                    <div style={{ fontSize: '12px', color: '#64748B', marginTop: '4px' }}>
                      {item.dept} • Officer: <strong style={{ color: '#334155' }}>{item.officer}</strong>
                    </div>
                  </div>

                  <div
                    style={{
                      padding: '8px 12px',
                      borderRadius: '8px',
                      backgroundColor: '#F8FAFC',
                      border: '1px solid #E2E8F0',
                      fontSize: '12px',
                      color: '#475569'
                    }}
                  >
                    {item.note}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                    <button
                      onClick={() => navigate('/applications')}
                      className="btn btn-secondary btn-sm"
                      style={{ fontSize: '11px', padding: '4px 10px' }}
                    >
                      View Dossier
                    </button>
                    {item.status === 'query' && (
                      <button
                        onClick={() => navigate('/document-vault')}
                        className="btn btn-primary btn-sm"
                        style={{ fontSize: '11px', padding: '4px 10px' }}
                      >
                        Upload to Vault
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* RIGHT: TIMELINE AUDIT FEED & REPOSITORIES */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Quick Access Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div
                onClick={() => navigate('/compliance')}
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  cursor: 'pointer',
                  boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)',
                  transition: 'border-color 150ms ease'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#2563EB')}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#E2E8F0')}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <ShieldCheck size={18} color="#16A34A" />
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)' }}>88/100</span>
                </div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>Compliance Hub</div>
                <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>Returns & Licences →</div>
              </div>

              <div
                onClick={() => navigate('/document-vault')}
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  cursor: 'pointer',
                  boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)',
                  transition: 'border-color 150ms ease'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#2563EB')}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#E2E8F0')}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <FileCheck size={18} color="#2563EB" />
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>18 Files</span>
                </div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>Document Vault</div>
                <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>Pre-verified proofs →</div>
              </div>
            </div>

            {/* Platform Audit & Activity Trail */}
            <section
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '16px',
                padding: '20px',
                boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
                  Recent Activity Trail
                </h4>
                <span
                  onClick={() => navigate('/notifications')}
                  style={{ fontSize: '11px', color: '#2563EB', cursor: 'pointer', fontWeight: 600 }}
                >
                  View All
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {RECENT_ACTIVITIES.map((act) => (
                  <div
                    key={act.id}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px',
                      fontSize: '12px'
                    }}
                  >
                    <div
                      style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: act.type === 'upload' ? '#EA580C' : act.type === 'success' ? '#16A34A' : '#2563EB',
                        marginTop: '5px',
                        flexShrink: 0
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <strong style={{ color: '#0F172A', fontWeight: 600 }}>{act.title}</strong>
                        <span style={{ fontSize: '10px', color: '#94A3B8', fontFamily: 'var(--font-mono)' }}>{act.time}</span>
                      </div>
                      <p style={{ color: '#64748B', margin: '2px 0 0 0', lineHeight: 1.4 }}>
                        {act.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* AI WHAT-IF SIMULATOR MODAL */}
        <WhatIfSimulatorModal isOpen={whatIfOpen} onClose={() => setWhatIfOpen(false)} />
      </PageContainer>
    </AppShell>
  );
}
