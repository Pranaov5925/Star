import React, { useState, useEffect } from 'react';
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
  Flame,
  Info,
  ExternalLink
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHero from '../../components/layout/PageHero';
import StatusChip from '../../components/ui/StatusChip';
import AIInsightCard from '../../components/ui/AIInsightCard';
import WhatIfSimulatorModal from '../../components/ui/WhatIfSimulatorModal';
import { useProject } from '../../context/ProjectContext';
import ApprovalWaterfallChart from '../../components/ui/ApprovalWaterfallChart';
import ApplicationStatusDonut from '../../components/ui/ApplicationStatusDonut';
import SLAPredictionGauge from '../../components/ui/SLAPredictionGauge';
import IndustrialRiskRadar from '../../components/ui/IndustrialRiskRadar';
import ZeroDefectAuditModal from '../../components/ui/ZeroDefectAuditModal';
import PreSubmissionChecklistModal from '../../components/ui/PreSubmissionChecklistModal';
import QueryResolutionModal from '../../components/ui/QueryResolutionModal';
import StatutoryCertificateModal from '../../components/ui/StatutoryCertificateModal';
import { ClipboardCheck } from 'lucide-react';
import ChecklistGeneratorModal from '../../components/ui/ChecklistGeneratorModal';

/* ============================================================
   FALLBACK LIFECYCLE & ACTIVITY DATA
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
    urgency: 'high',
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
    urgency: 'normal',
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
    desc: 'Directorate of Maharashtra Fire Services approved safety certificate #P-849.',
    time: 'Yesterday',
    type: 'success',
    badge: 'MFES'
  }
];

const AI_INSIGHTS = [
  {
    type: 'action',
    text: 'Upload Chartered Engineer Structural Certificate to avoid DISH scrutiny delays.',
    sub: 'Required to clear prerequisite for Stage 5 Factory Plan Sanction.',
    action: 'Open Vault'
  },
  {
    type: 'info',
    text: 'Project is progressing 12% faster than regional MIDC Butibori benchmark.',
    sub: 'Estimated Commercial Operations Date (COD): 15 Dec 2026.',
    confidence: 94
  }
];

export default function EntrepreneurDashboard(props) {
  const navigate = useNavigate();
  const { activeProject, selectedOrg } = useProject();

  const [activeTab, setActiveTab] = useState('clearances'); // 'clearances' | 'analytics' | 'lifecycle' | 'health'
  const [whatIfOpen, setWhatIfOpen] = useState(false);
  const [zeroDefectOpen, setZeroDefectOpen] = useState(false);
  const [preAuditOpen, setPreAuditOpen] = useState(false);
  const [queryModalClearance, setQueryModalClearance] = useState(null);
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [checklistGenOpen, setChecklistGenOpen] = useState(false);

  // Derive dynamic collections from activeProject with fallbacks
  const currentClearances = activeProject?.activeClearances?.length > 0
    ? activeProject.activeClearances
    : ACTIVE_CLEARANCES;

  const currentStages = activeProject?.lifecycleStages?.length > 0
    ? activeProject.lifecycleStages
    : LIFECYCLE_STAGES;

  const currentActivities = activeProject?.recentActivities?.length > 0
    ? activeProject.recentActivities
    : RECENT_ACTIVITIES;

  const currentInsights = activeProject?.aiInsights?.length > 0
    ? activeProject.aiInsights
    : AI_INSIGHTS;

  const [selectedStage, setSelectedStage] = useState(
    currentStages.find((s) => s.status === 'active') || currentStages[0]
  );

  useEffect(() => {
    if (activeProject?.lifecycleStages) {
      const active = activeProject.lifecycleStages.find((s) => s.status === 'active') || activeProject.lifecycleStages[0];
      setSelectedStage(active);
    }
  }, [activeProject]);

  const approvalsComp = activeProject?.approvalsCompleted ?? 5;
  const approvalsTot = activeProject?.totalApprovals ?? 14;
  const approvalsPct = Math.round((approvalsComp / approvalsTot) * 100);

  const pendingActionsCount = activeProject?.pendingActions ?? 1;

  return (
    <AppShell breadcrumbs={['Project Command', 'Executive Dashboard']} portal="entrepreneur" {...props}>
      <PageContainer>
        {/* ============================================================
            1. EXECUTIVE HERO WITH 4 HIGH-PRIORITY KPI CARDS
            ============================================================ */}
        <PageHero
          badge={selectedOrg?.name?.toUpperCase() || 'PROJECT COMMAND'}
          title={activeProject?.name || 'GreenChem Chemical Plant (Phase 1)'}
          subtitle={`${activeProject?.location || 'Nagpur MIDC'} • ${activeProject?.sector || 'Industrial Unit'}`}
          status={activeProject?.status || 'in-progress'}
          actions={[
            {
              label: 'Approval Checklist Generator',
              icon: ClipboardCheck,
              onClick: () => setChecklistGenOpen(true)
            },
            {
              label: 'Pre-Submission Audit',
              icon: ClipboardCheck,
              onClick: () => setPreAuditOpen(true),
              primary: true
            },
            {
              label: 'Zero-Defect Audit',
              icon: ShieldCheck,
              onClick: () => setZeroDefectOpen(true)
            },
            {
              label: 'Change Impact (What-If)',
              icon: Sparkles,
              onClick: () => navigate('/change-impact')
            },
            {
              label: 'Approval DAG',
              icon: GitBranch,
              onClick: () => navigate('/dependency-graph')
            },
            {
              label: `Vault (${activeProject?.documentsCount || 18})`,
              icon: FileCheck,
              onClick: () => navigate('/document-vault')
            }
          ]}
          metrics={[
            {
              label: 'CLEARANCES ACTIVE',
              value: `${approvalsComp} of ${approvalsTot}`,
              color: '#0A2540',
              sub: `${approvalsPct}% Issued • Red Category Unit`
            },
            {
              label: 'URGENT ACTION',
              value: pendingActionsCount > 0 ? `${pendingActionsCount} Urgent Action` : '0 Actions Required',
              color: '#DC2626',
              sub: 'RO Mass Balance Query Pending'
            },
            {
              label: 'NEXT MILESTONE',
              value: '18 Sep 2026',
              color: '#D97706',
              sub: 'MPCB CTE Scrutiny Deadline'
            },
            {
              label: 'RTS SLA COMPLIANCE',
              value: activeProject?.rtsSlaCompliance || '100% On-Time',
              color: '#059669',
              sub: 'Zero Breaches • Statutory Safe'
            }
          ]}
        />

        {/* REAL-TIME STATUTORY GATEWAY STATUS STRIP */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '8px 16px',
            backgroundColor: '#FFFFFF',
            border: '1px solid var(--color-border)',
            borderRadius: '6px',
            marginTop: '16px',
            fontSize: '12px',
            color: '#64748B',
            flexWrap: 'wrap',
            gap: '8px',
            boxShadow: '0 1px 3px rgba(15, 23, 42, 0.05)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="pulse-dot" />
            <span style={{ fontWeight: 600, color: '#0F172A' }}>MAITRI 2.0+ Gateway Live</span>
            <span>• Cryptographic HSM SHA-256 Validated</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontFamily: 'var(--font-mono)', fontSize: '11px' }}>
            <span>Network Latency: <strong style={{ color: '#16A34A' }}>18ms</strong></span>
            <span>Active Sync: <strong>MTSA / GSDA Portal</strong></span>
          </div>
        </div>

        {/* ============================================================
            2. PROGRESSIVE DISCLOSURE TABS
               Reduces cognitive load by organizing secondary views cleanly
            ============================================================ */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            borderBottom: '1px solid var(--color-border)',
            marginTop: '20px',
            marginBottom: '20px',
            overflowX: 'auto',
            paddingBottom: '2px'
          }}
        >
          <button
            onClick={() => setActiveTab('clearances')}
            style={{
              padding: '10px 16px',
              fontSize: '13px',
              fontWeight: activeTab === 'clearances' ? 700 : 500,
              color: activeTab === 'clearances' ? '#0F2E5C' : '#64748B',
              borderBottom: activeTab === 'clearances' ? '2px solid #0F2E5C' : '2px solid transparent',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              whiteSpace: 'nowrap'
            }}
          >
            <AlertCircle size={15} color={activeTab === 'clearances' ? '#0F2E5C' : '#64748B'} />
            <span>Active Priorities</span>
            <span
              style={{
                fontSize: '11px',
                padding: '1px 6px',
                borderRadius: '4px',
                backgroundColor: activeTab === 'clearances' ? '#EDF3FA' : '#F1F5F9',
                color: activeTab === 'clearances' ? '#0F2E5C' : '#64748B',
                fontWeight: 700,
                fontFamily: 'var(--font-mono)'
              }}
            >
              2
            </span>
          </button>

          <button
            onClick={() => setActiveTab('analytics')}
            style={{
              padding: '10px 16px',
              fontSize: '13px',
              fontWeight: activeTab === 'analytics' ? 700 : 500,
              color: activeTab === 'analytics' ? '#0F2E5C' : '#64748B',
              borderBottom: activeTab === 'analytics' ? '2px solid #0F2E5C' : '2px solid transparent',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              whiteSpace: 'nowrap'
            }}
          >
            <TrendingUp size={15} color={activeTab === 'analytics' ? '#0F2E5C' : '#64748B'} />
            <span>Analytics & Timeline Curve</span>
          </button>

          <button
            onClick={() => setActiveTab('lifecycle')}
            style={{
              padding: '10px 16px',
              fontSize: '13px',
              fontWeight: activeTab === 'lifecycle' ? 700 : 500,
              color: activeTab === 'lifecycle' ? '#0F2E5C' : '#64748B',
              borderBottom: activeTab === 'lifecycle' ? '2px solid #0F2E5C' : '2px solid transparent',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              whiteSpace: 'nowrap'
            }}
          >
            <Layers size={15} color={activeTab === 'lifecycle' ? '#0F2E5C' : '#64748B'} />
            <span>9-Stage Lifecycle Timeline</span>
            <span
              style={{
                fontSize: '11px',
                padding: '1px 6px',
                borderRadius: '4px',
                backgroundColor: '#F1F5F9',
                color: '#475569',
                fontWeight: 600,
                fontFamily: 'var(--font-mono)'
              }}
            >
              {activeProject?.stage?.split('•')[0] || 'Stage 4'}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('health')}
            style={{
              padding: '10px 16px',
              fontSize: '13px',
              fontWeight: activeTab === 'health' ? 600 : 500,
              color: activeTab === 'health' ? '#2563EB' : '#64748B',
              borderBottom: activeTab === 'health' ? '2px solid #2563EB' : '2px solid transparent',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              whiteSpace: 'nowrap'
            }}
          >
            <ShieldCheck size={15} color={activeTab === 'health' ? '#2563EB' : '#64748B'} />
            <span>Compliance & Health</span>
            <span
              style={{
                fontSize: '11px',
                padding: '1px 6px',
                borderRadius: '4px',
                backgroundColor: '#ECFDF5',
                color: '#16A34A',
                fontWeight: 700,
                fontFamily: 'var(--font-mono)'
              }}
            >
              {activeProject?.complianceScore || 88}/100
            </span>
          </button>
        </div>

        {/* ============================================================
            3. TAB 0: ANALYTICS & TIMELINE CURVES
            ============================================================ */}
        {activeTab === 'analytics' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: '20px', marginBottom: '24px' }}>
            <ApprovalWaterfallChart />
            <ApplicationStatusDonut />
          </div>
        )}

        {/* ============================================================
            3. TAB 1: ACTIVE CLEARANCE PRIORITIES & FOCUSED TWO-COLUMN
            ============================================================ */}
        {activeTab === 'clearances' && (
          <div>
            {/* SLIDE 2 EXECUTIVE INTELLIGENCE ROW: INDUSTRIAL RISK MATRIX + SLA PREDICTION GAUGE */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '20px',
                marginBottom: '24px'
              }}
            >
              <IndustrialRiskRadar />
              <SLAPredictionGauge onRemediate={() => setZeroDefectOpen(true)} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))', minWidth: 0, gap: '24px' }}>
              {/* LEFT: ACTIVE CLEARANCE ACTIONS REQUIRING ATTENTION */}
              <section
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--color-border)',
                borderRadius: '6px',
                padding: '24px',
                boxShadow: '0 1px 3px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.03)',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
                    Active Clearance Milestones
                  </h3>
                  <p style={{ fontSize: '12px', color: '#64748B', marginTop: '2px', margin: 0 }}>
                    Clearances under active scrutiny or awaiting applicant clarification
                  </p>
                </div>
                <button
                  onClick={() => navigate('/applications')}
                  className="btn btn-ghost btn-sm"
                  style={{ fontSize: '12px', color: '#0F2E5C', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  <span>All Applications ({approvalsTot})</span>
                  <ChevronRight size={14} />
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {currentClearances.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      padding: '16px',
                      borderRadius: '6px',
                      border: item.status === 'query' ? '1px solid #FDBA74' : '1px solid var(--color-border)',
                      backgroundColor: item.status === 'query' ? '#FFFDF8' : '#FFFFFF',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: '#0F2E5C', fontFamily: 'var(--font-mono)' }}>
                          {item.code}
                        </span>
                        <StatusChip status={item.status} size="sm" />
                      </div>
                      <span
                        style={{
                          fontSize: '12px',
                          fontWeight: 700,
                          color: item.status === 'query' ? '#EA580C' : '#0F2E5C',
                          fontFamily: 'var(--font-mono)'
                        }}
                      >
                        ⏱️ {item.slaRemaining}
                      </span>
                    </div>

                    <div>
                      <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
                        {item.name}
                      </h4>
                      <div style={{ fontSize: '12px', color: '#64748B', marginTop: '4px' }}>
                        {item.dept} • Scrutiny Officer: <strong style={{ color: '#334155' }}>{item.officer}</strong>
                      </div>
                    </div>

                    <div
                      style={{
                        padding: '10px 12px',
                        borderRadius: '5px',
                        backgroundColor: item.status === 'query' ? '#FFFBEB' : '#F8FAFC',
                        border: item.status === 'query' ? '1px solid #FDE68A' : '1px solid var(--color-border)',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                        fontSize: '12px',
                        color: item.status === 'query' ? '#92400E' : '#475569'
                      }}
                    >
                      <Info size={14} style={{ flexShrink: 0, marginTop: '2px', color: item.status === 'query' ? '#D97706' : '#64748B' }} />
                      <span style={{ lineHeight: 1.4 }}>{item.note}</span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '2px' }}>
                      <button
                        onClick={() => navigate('/applications')}
                        className="btn btn-secondary btn-sm"
                        style={{ fontSize: '11px', padding: '5px 12px' }}
                      >
                        View Dossier
                      </button>
                      {item.status === 'query' && (
                        <button
                          onClick={() => setQueryModalOpen(true)}
                          className="btn btn-sm"
                          style={{
                            fontSize: '11px',
                            padding: '5px 12px',
                            backgroundColor: '#C2410C',
                            color: '#FFFFFF',
                            fontWeight: 700,
                            borderRadius: '5px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            boxShadow: '0 2px 6px rgba(194, 65, 12, 0.3)'
                          }}
                        >
                          <AlertTriangle size={12} />
                          <span>Respond to Statutory Query</span>
                        </button>
                      )}
                      {item.status === 'approved' && (
                        <button
                          onClick={() => setCertModalOpen(true)}
                          className="btn btn-sm"
                          style={{
                            fontSize: '11px',
                            padding: '5px 12px',
                            backgroundColor: '#059669',
                            color: '#FFFFFF',
                            fontWeight: 700,
                            borderRadius: '5px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            boxShadow: '0 2px 6px rgba(5, 150, 105, 0.3)'
                          }}
                        >
                          <Award size={12} />
                          <span>View Sanction Certificate</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Subdued footer to confirm other approvals are tracked without repeating table */}
              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: '6px',
                  backgroundColor: '#F8FAFC',
                  border: '1px solid var(--color-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '8px',
                  fontSize: '12px',
                  color: '#64748B'
                }}
              >
                <span>5 clearances secured • 7 pending upstream milestones</span>
                <span
                  onClick={() => navigate('/applications')}
                  style={{ color: '#2563EB', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '3px' }}
                >
                  Full Register <ChevronRight size={13} />
                </span>
              </div>
            </section>

            {/* RIGHT: REORGANIZED AI INTELLIGENCE & RECENT ACTIVITY FEED */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Reusable AI Regulatory Intelligence Card */}
              <AIInsightCard
                title="AI Regulatory Recommendations"
                insights={currentInsights}
              />

              {/* Quick Access Vault & Compliance Row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div
                  onClick={() => navigate('/compliance')}
                  style={{
                    padding: '14px 16px',
                    borderRadius: '6px',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid var(--color-border)',
                    cursor: 'pointer',
                    boxShadow: '0 1px 3px rgba(15, 23, 42, 0.05)',
                    transition: 'border-color 150ms ease'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#2563EB')}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--color-border)')}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <ShieldCheck size={18} color="#16A34A" />
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)' }}>
                      {activeProject?.complianceScore || 88}/100
                    </span>
                  </div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>Compliance Hub</div>
                  <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>Returns & Licences →</div>
                </div>

                <div
                  onClick={() => navigate('/document-vault')}
                  style={{
                    padding: '14px 16px',
                    borderRadius: '6px',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid var(--color-border)',
                    cursor: 'pointer',
                    boxShadow: '0 1px 3px rgba(15, 23, 42, 0.05)',
                    transition: 'border-color 150ms ease'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#2563EB')}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--color-border)')}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <FileCheck size={18} color="#2563EB" />
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                      {activeProject?.documentsCount || 18} Files
                    </span>
                  </div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>Document Vault</div>
                  <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>Pre-verified proofs →</div>
                </div>
              </div>

              {/* Activity Trail Feed */}
              <section
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid var(--color-border)',
                  borderRadius: '6px',
                  padding: '20px',
                  boxShadow: '0 1px 3px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.03)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
                    Recent Activity Trail
                  </h4>
                  <span
                    onClick={() => navigate('/notifications')}
                    style={{ fontSize: '11px', color: '#0F2E5C', cursor: 'pointer', fontWeight: 700 }}
                  >
                    View All
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {currentActivities.map((act) => (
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
                          backgroundColor: act.type === 'upload' ? '#EA580C' : act.type === 'success' ? '#16A34A' : '#0F2E5C',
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
        </div>
      )}

        {/* ============================================================
            4. TAB 2: INTERACTIVE 9-STAGE LIFECYCLE TIMELINE
               Cleanly sequestered so it does not crowd the default view
            ============================================================ */}
        {activeTab === 'lifecycle' && (
          <section
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)'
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
                <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
                  End-to-End Industrial Project Lifecycle
                </h3>
                <p style={{ fontSize: '13px', color: '#64748B', marginTop: '3px', margin: 0 }}>
                  9 continuous statutory milestones from planning to commercial commissioning and annual renewals.
                </p>
              </div>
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
                CURRENT: {(activeProject?.stage || 'STAGE 04 • ENVIRONMENT & FIRE').toUpperCase()}
              </span>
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
              {currentStages.map((st) => {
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
        )}

        {/* ============================================================
            5. TAB 3: COMPLIANCE & RISK HEALTH BREAKDOWN
            ============================================================ */}
        {activeTab === 'health' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '20px' }}>
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '16px',
                padding: '24px',
                boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
                  Statutory Compliance Score
                </h4>
                <span style={{ fontSize: '18px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)' }}>
                  {activeProject?.complianceScore || 88} / 100
                </span>
              </div>
              <p style={{ fontSize: '13px', color: '#64748B', lineHeight: 1.5, margin: 0 }}>
                {activeProject?.name || 'GreenChem Phase 1'} holds a <strong>Low Regulatory Risk</strong> profile across MIDC, MPCB, and MFES statutory parameters.
              </p>
              <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                  <span style={{ color: '#475569' }}>Environmental (MPCB CTE)</span>
                  <strong style={{ color: '#EA580C' }}>Query in Progress</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                  <span style={{ color: '#475569' }}>Industrial Safety (DISH)</span>
                  <strong style={{ color: '#2563EB' }}>Under Scrutiny</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                  <span style={{ color: '#475569' }}>Fire & Life Safety (MFES)</span>
                  <strong style={{ color: '#16A34A' }}>Provisional NOC Issued</strong>
                </div>
              </div>
              <button
                onClick={() => navigate('/compliance')}
                className="btn btn-secondary btn-sm"
                style={{ width: '100%', marginTop: '16px', justifyContent: 'center' }}
              >
                Open Compliance Hub
              </button>
            </div>

            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '16px',
                padding: '24px',
                boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
                  Pre-Verified Document Dossiers
                </h4>
                <span style={{ fontSize: '18px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                  {activeProject?.documentsCount || 18} / {(activeProject?.documentsCount || 18) + 1}
                </span>
              </div>
              <p style={{ fontSize: '13px', color: '#64748B', lineHeight: 1.5, margin: 0 }}>
                {activeProject?.documentsCount || 18} statutory documents verified via DigiLocker and DSC. 1 pending upload to resolve active MPCB query.
              </p>
              <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                  <span style={{ color: '#475569' }}>DigiLocker Verification</span>
                  <strong style={{ color: '#16A34A' }}>Active & Synced</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                  <span style={{ color: '#475569' }}>Class 3 DSC Status</span>
                  <strong style={{ color: '#16A34A' }}>Valid until Nov 2026</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                  <span style={{ color: '#475569' }}>Pending Proof</span>
                  <strong style={{ color: '#EA580C' }}>RO Mass Balance P&ID</strong>
                </div>
              </div>
              <button
                onClick={() => navigate('/document-vault')}
                className="btn btn-secondary btn-sm"
                style={{ width: '100%', marginTop: '16px', justifyContent: 'center' }}
              >
                Open Document Vault
              </button>
            </div>
          </div>
        )}

        {/* ============================================================
            6. GLOBAL WHAT-IF SIMULATOR MODAL (SINGLETON)
            ============================================================ */}
        <WhatIfSimulatorModal isOpen={whatIfOpen} onClose={() => setWhatIfOpen(false)} />

        {/* 7. ZERO-DEFECT PRE-SUBMISSION AUDIT MODAL (SLIDE 2 & 3) */}
        <ZeroDefectAuditModal isOpen={zeroDefectOpen} onClose={() => setZeroDefectOpen(false)} />

        {/* 8. PRE-SUBMISSION STATUTORY READINESS CHECKLIST MODAL */}
        <PreSubmissionChecklistModal
          isOpen={preAuditOpen}
          onClose={() => setPreAuditOpen(false)}
          targetApproval="MPCB Consent to Establish (CTE - Red Category ZLD)"
        />

        {/* 9. TWO-WAY OFFICIAL SCRUTINY QUERY RESOLUTION MODAL */}
        <QueryResolutionModal
          isOpen={!!queryModalClearance}
          onClose={() => setQueryModalClearance(null)}
          clearanceId={queryModalClearance?.id || 'CLR-MPCB-08491'}
          clearanceName={queryModalClearance?.name || 'MPCB Consent to Establish'}
        />

        {/* 10. QR-VERIFIED CLASS 3 DSC STATUTORY SANCTION CERTIFICATE MODAL */}
        <StatutoryCertificateModal
          isOpen={certModalOpen}
          onClose={() => setCertModalOpen(false)}
        />

        {/* 11. APPROVAL CHECKLIST GENERATOR WIZARD */}
        {checklistGenOpen && (
          <ChecklistGeneratorModal onClose={() => setChecklistGenOpen(false)} />
        )}
      </PageContainer>
    </AppShell>
  );
}
