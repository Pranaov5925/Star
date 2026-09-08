import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  GitBranch,
  ShieldCheck,
  CheckCircle2,
  Clock,
  AlertCircle,
  Sparkles,
  ArrowRight,
  Layers,
  Building,
  Droplet,
  Flame,
  Zap,
  Building2,
  Check,
  ChevronRight,
  FileCheck,
  FileText,
  AlertTriangle,
  Download,
  Info,
  Maximize2
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import StatusChip from '../../components/ui/StatusChip';
import Modal from '../../components/ui/Modal';
import WhatIfSimulatorModal from '../../components/ui/WhatIfSimulatorModal';
import { useProject } from '../../context/ProjectContext';
import RiskRadarChart from '../../components/ui/RiskRadarChart';
import SLAGaugeChart from '../../components/ui/SLAGaugeChart';

/* ============================================================
   STATUTORY DAG NODES & SEQUENTIAL PHASES
   ============================================================ */

const CATEGORIES = [
  { id: 'all', name: 'All Approvals', count: 7, icon: Layers },
  { id: 'land', name: 'Land (MIDC)', count: 1, icon: Building },
  { id: 'env', name: 'Pollution (MPCB)', count: 2, icon: Droplet },
  { id: 'fire', name: 'Fire Safety (MFES)', count: 1, icon: Flame },
  { id: 'factory', name: 'Factory Safety (DISH)', count: 2, icon: ShieldCheck },
  { id: 'power', name: 'Power (MSEDCL)', count: 1, icon: Zap }
];

const PHASES = [
  {
    id: 1,
    name: 'Phase 1: Pre-Establishment & Land In-Principle',
    desc: 'Statutory clearances required prior to breaking ground or site civil engineering.',
    nodeIds: ['MIDC-01', 'MPCB-01', 'FIRE-01']
  },
  {
    id: 2,
    name: 'Phase 2: Pre-Construction & Structural Sanctions',
    desc: 'Engineering drawings, factory building safety plans, and dedicated power infrastructure.',
    nodeIds: ['DISH-01', 'MSEDCL-01']
  },
  {
    id: 3,
    name: 'Phase 3: Pre-Operation & Commercial Commissioning',
    desc: 'Final environmental operational consent and factory operational license.',
    nodeIds: ['MPCB-02', 'DISH-02']
  }
];

const DAG_NODES = [
  {
    id: 'MIDC-01',
    name: 'MIDC Industrial Plot Allotment & Lease Deed',
    dept: 'MIDC',
    category: 'land',
    phase: 1,
    status: 'completed',
    sla: '15d Turnaround',
    prereqs: [],
    blocks: ['MPCB-01', 'FIRE-01'],
    officer: 'V. R. Sharma (Area Manager)',
    fee: '₹12,50,000',
    regulation: 'MIDC Disposal of Land Regulations 1975',
    docs: ['7/12 Land Extract', 'Project DPR', 'Board Resolution', 'PAN/GST Verification'],
    rejectionReason: 'Discrepancy in proposed land use vs zone classification.',
    aiGuidance: 'Completed and verified. 95-year lease deed registered at Sub-Registrar Nagpur.'
  },
  {
    id: 'MPCB-01',
    name: 'MPCB Consent to Establish (CTE - Red Category ZLD)',
    dept: 'MPCB',
    category: 'env',
    phase: 1,
    status: 'query',
    sla: '4d Remaining (SLA Limit: 45d)',
    prereqs: ['MIDC-01'],
    blocks: ['DISH-01', 'MPCB-02'],
    isCriticalPath: true,
    officer: 'S. Patil (Sub-Regional Officer)',
    fee: '₹2,40,000',
    regulation: 'Water Act 1974 (Sec 25) & Air Act 1981 (Sec 21)',
    docs: ['ZLD Process Flow Sheet', 'Effluent Mass Balance', 'Air Dispersion Model', 'EIA Summary'],
    rejectionReason: 'Inadequate Zero Liquid Discharge recovery calculations or unlined storage tanks.',
    aiGuidance: 'Desk Officer S. Patil raised a query on RO permeate recovery. Upload mass balance sheet to unlock downstream DISH approval.'
  },
  {
    id: 'FIRE-01',
    name: 'Provisional Fire Safety NOC',
    dept: 'FIRE',
    category: 'fire',
    phase: 1,
    status: 'completed',
    sla: 'Completed (12d turnaround)',
    prereqs: ['MIDC-01'],
    blocks: ['DISH-01'],
    officer: 'A. G. Deshmukh (Chief Fire Officer)',
    fee: '₹75,000',
    regulation: 'Maharashtra Fire Prevention & Life Safety Act 2006',
    docs: ['Site Plan with 6m Road Setback', 'Hydrant Network Plan', 'Static Water Tank Calculations'],
    rejectionReason: 'Road width less than 6 meters or inadequate static water tank capacity.',
    aiGuidance: 'Provisional NOC issued. Valid for construction phase. Final NOC required before commercial operations.'
  },
  {
    id: 'DISH-01',
    name: 'DISH Factory Building Plan Approval',
    dept: 'DISH',
    category: 'factory',
    phase: 2,
    status: 'review',
    sla: '14d Remaining (SLA: 30d)',
    prereqs: ['MPCB-01', 'FIRE-01'],
    blocks: ['MSEDCL-01', 'DISH-02'],
    isCriticalPath: true,
    officer: 'Er. Rajesh Shinde (Joint Director DISH)',
    fee: '₹1,10,000',
    regulation: 'Factories Act 1948 & Maharashtra Factory Rules 1963',
    docs: ['Architectural Cross-Sections', 'Ventilation & Lighting Schedule', 'Structural Stability Certificate'],
    rejectionReason: 'Emergency exits lacking 2-hour fire-rated doors or missing Chartered Structural Engineer sign-off.',
    aiGuidance: 'Prerequisites met. Review is on schedule. Upload structural stability certificate to speed up final sanction.'
  },
  {
    id: 'MSEDCL-01',
    name: 'MSEDCL 33kV Dedicated Power Feeder Sanction',
    dept: 'MSEDCL',
    category: 'power',
    phase: 2,
    status: 'pending',
    sla: '21d Remaining',
    prereqs: ['MIDC-01', 'DISH-01'],
    blocks: ['MPCB-02'],
    officer: 'P. V. Kulkarni (Executive Engineer)',
    fee: '₹18,20,000',
    regulation: 'MERC Electricity Supply Code 2021',
    docs: ['Single Line Diagram (SLD)', 'Transformer Test Certificate', 'Right of Way (RoW) NOC'],
    rejectionReason: 'Load flow simulation instability at 33kV substation.',
    aiGuidance: 'Requires DISH plan sanction as statutory prerequisite. Technical feasibility confirmed.'
  },
  {
    id: 'MPCB-02',
    name: 'MPCB Consent to Operate (CTO - Green Chemistry)',
    dept: 'MPCB',
    category: 'env',
    phase: 3,
    status: 'pending',
    sla: 'Pending Construction',
    prereqs: ['MPCB-01', 'DISH-01', 'MSEDCL-01'],
    blocks: ['DISH-02'],
    officer: 'Regional Officer Nagpur',
    fee: '₹3,00,000',
    regulation: 'Water Act 1974 & Air Act 1981',
    docs: ['ETP/ZLD Commissioning Certificate', 'CEMS Telemetry Connection Report', 'Hazardous Waste Storage Photos'],
    rejectionReason: 'ZLD system not fully operational or telemetry offline from MPCB servers.',
    aiGuidance: 'Final statutory operational clearance. Unlocks factory license and commercial dispatch.'
  },
  {
    id: 'DISH-02',
    name: 'Form 4 Factory Operating License',
    dept: 'DISH',
    category: 'factory',
    phase: 3,
    status: 'pending',
    sla: 'Pending CTO',
    prereqs: ['MPCB-02', 'DISH-01'],
    blocks: [],
    officer: 'Joint Director DISH',
    fee: '₹85,000',
    regulation: 'Factories Act 1948 Section 6',
    docs: ['Notice of Occupation (Form 2)', 'Worker Safety Committee Roster', 'First Aid Box Distribution Plan'],
    rejectionReason: 'Failure to submit joint inspection compliance rectification report.',
    aiGuidance: 'Commercial operating permit for industrial operations and workforce deployment.'
  }
];

export default function ApprovalNavigatorPage(props) {
  const navigate = useNavigate();
  const { activeProject, selectedOrg } = useProject();
  const [viewMode, setViewMode] = useState('dag'); // 'dag' | 'phases'
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedNode, setSelectedNode] = useState(DAG_NODES[1]); // Default to MPCB CTE (active query)
  const [edgeFilter, setEdgeFilter] = useState('all'); // 'all' | 'critical' | 'secondary'
  const [hoveredEdge, setHoveredEdge] = useState(null);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [whatIfOpen, setWhatIfOpen] = useState(false);
  const [feedbackToast, setFeedbackToast] = useState(null);
  const [isWorkflowModalOpen, setIsWorkflowModalOpen] = useState(false);

  const showToast = (msg) => {
    setFeedbackToast(msg);
    setTimeout(() => setFeedbackToast(null), 3000);
  };

  const filteredNodes = DAG_NODES.filter((n) =>
    selectedCategory === 'all' ? true : n.category === selectedCategory
  );

  // Layout coordinates for deterministic statutory DAG in the Expanded Explorer Modal (5 Monotonic Columns)
  const NODE_COORDS = {
    'MIDC-01': { x: 45, y: 135 },
    'MPCB-01': { x: 320, y: 40 },
    'FIRE-01': { x: 320, y: 230 },
    'DISH-01': { x: 600, y: 40 },
    'MPCB-02': { x: 880, y: 40 },
    'MSEDCL-01': { x: 880, y: 230 },
    'DISH-02': { x: 1160, y: 135 }
  };

  // Simplified statutory dependency relationships
  // Primary Critical Path (#DC2626) + Muted Secondary Dependencies (#94A3B8)
  const DAG_EDGES = [
    // 4 Critical Path Dependencies (Red - Monotonic Col 1 ➔ Col 2 ➔ Col 3 ➔ Col 4 ➔ Col 5)
    {
      id: 'e-midc-mpcb',
      from: 'MIDC-01',
      to: 'MPCB-01',
      type: 'critical',
      label: 'Land Deed',
      sub: 'Possession deed triggers environmental CTE scrutiny'
    },
    {
      id: 'e-mpcb-dish',
      from: 'MPCB-01',
      to: 'DISH-01',
      type: 'critical',
      label: 'Env CTE',
      sub: 'Effluent mass balance unblocks structural factory sanction'
    },
    {
      id: 'e-dish-mpcb2',
      from: 'DISH-01',
      to: 'MPCB-02',
      type: 'critical',
      label: 'Civil Erection',
      sub: 'Physical plant construction enables Consent to Operate (CTO)'
    },
    {
      id: 'e-mpcb2-dish2',
      from: 'MPCB-02',
      to: 'DISH-02',
      type: 'critical',
      label: 'CTO Sign-off',
      sub: 'Final discharge permit unblocks Factory License & Commissioning'
    },

    // 3 Secondary Prerequisite Dependencies (Muted Slate - Parallel Branches)
    {
      id: 'e-midc-fire',
      from: 'MIDC-01',
      to: 'FIRE-01',
      type: 'secondary',
      label: 'Demarcation',
      sub: 'Demarcation plan satisfied for Fire Safety setback analysis'
    },
    {
      id: 'e-fire-dish',
      from: 'FIRE-01',
      to: 'DISH-01',
      type: 'secondary',
      label: 'Fire NOC',
      sub: 'Fire safety norms satisfied for DISH factory plan sanction'
    },
    {
      id: 'e-dish-msedcl',
      from: 'DISH-01',
      to: 'MSEDCL-01',
      type: 'secondary',
      label: 'Power NOC',
      sub: 'Sanctioned structural drawings required for 33kV dedicated feeder'
    }
  ];

  return (
    <AppShell breadcrumbs={['Project Command', activeProject?.name || 'Approval Navigator']} portal="entrepreneur" {...props}>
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
          badge={`${selectedOrg?.name?.toUpperCase() || 'MAHARASHTRA INDUSTRIAL REGULATORY'} • APPROVAL NAVIGATOR`}
          title="Approval Navigator & Dependency Graph"
          description={`Sequential statutory clearance roadmap for ${activeProject?.name || 'GreenChem Manufacturing Plant'} (${activeProject?.location || 'Nagpur MIDC'}). Visualizing cross-departmental prerequisites, critical path, and RTS deadlines.`}
          primaryAction={{
            label: 'What-If Regulatory Simulator',
            icon: Sparkles,
            onClick: () => setWhatIfOpen(true)
          }}
          secondaryActions={[
            {
              label: 'Export Clearance Matrix',
              icon: Download,
              onClick: () => showToast('Statutory Clearance Matrix exported as verified PDF.')
            }
          ]}
        />

        {/* CONTROLS ROW: VIEW TOGGLE & CATEGORY FILTER */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '20px',
            flexWrap: 'wrap'
          }}
        >
          {/* View Mode Toggle: Interactive DAG vs Risk Diagnostics vs Phase List */}
          <div
            style={{
              display: 'flex',
              padding: '3px',
              backgroundColor: '#F1F5F9',
              borderRadius: '10px',
              border: '1px solid #E2E8F0'
            }}
          >
            <button
              onClick={() => setViewMode('dag')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '7px 14px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: viewMode === 'dag' ? '#FFFFFF' : 'transparent',
                color: viewMode === 'dag' ? '#2563EB' : '#64748B',
                fontWeight: viewMode === 'dag' ? 600 : 500,
                fontSize: '12px',
                cursor: 'pointer',
                boxShadow: viewMode === 'dag' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                transition: 'all 150ms ease'
              }}
            >
              <GitBranch size={14} />
              <span>Interactive Workflow DAG</span>
            </button>

            <button
              onClick={() => setViewMode('diagnostics')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '7px 14px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: viewMode === 'diagnostics' ? '#FFFFFF' : 'transparent',
                color: viewMode === 'diagnostics' ? '#2563EB' : '#64748B',
                fontWeight: viewMode === 'diagnostics' ? 600 : 500,
                fontSize: '12px',
                cursor: 'pointer',
                boxShadow: viewMode === 'diagnostics' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                transition: 'all 150ms ease'
              }}
            >
              <Sparkles size={14} />
              <span>Risk & SLA Diagnostics</span>
            </button>

            <button
              onClick={() => setViewMode('phases')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '7px 14px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: viewMode === 'phases' ? '#FFFFFF' : 'transparent',
                color: viewMode === 'phases' ? '#2563EB' : '#64748B',
                fontWeight: viewMode === 'phases' ? 600 : 500,
                fontSize: '12px',
                cursor: 'pointer',
                boxShadow: viewMode === 'phases' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                transition: 'all 150ms ease'
              }}
            >
              <Layers size={14} />
              <span>Structured Phase List</span>
            </button>
          </div>


          {/* Domain Filter Pills */}
          <div
            style={{
              display: 'flex',
              gap: '6px',
              overflowX: 'auto',
              alignItems: 'center'
            }}
          >
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '8px',
                    border: isActive ? '1px solid #2563EB' : '1px solid #E2E8F0',
                    backgroundColor: isActive ? '#EFF6FF' : '#FFFFFF',
                    color: isActive ? '#2563EB' : '#475569',
                    fontWeight: isActive ? 600 : 500,
                    fontSize: '11px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    whiteSpace: 'nowrap',
                    transition: 'all 150ms ease'
                  }}
                >
                  <Icon size={13} color={isActive ? '#2563EB' : '#64748B'} />
                  <span>{cat.name}</span>
                  <span
                    style={{
                      fontSize: '10px',
                      padding: '1px 4px',
                      borderRadius: 9999,
                      backgroundColor: isActive ? '#2563EB' : '#F1F5F9',
                      color: isActive ? '#FFFFFF' : '#64748B',
                      fontFamily: 'var(--font-mono)'
                    }}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* WORKSPACE: VISUAL WORKFLOW (LEFT) & REGULATORY INSPECTOR (RIGHT) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) 380px',
            gap: '24px',
            alignItems: 'start',
            minWidth: 0
          }}
          className="approval-grid"
        >
          {/* LEFT: DAG CANVAS, DIAGNOSTICS OR PHASE CARDS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', minWidth: 0 }}>
            {viewMode === 'diagnostics' ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))', gap: '20px' }}>
                <RiskRadarChart overallScore={activeProject?.overallRiskScore || 74} />
                <SLAGaugeChart
                  delayProbability={68}
                  statutorySLA={45}
                  elapsedDays={38}
                  predictedDelayDays={8}
                  department="MPCB Nagpur Scrutiny Desk"
                />
              </div>
            ) : viewMode === 'dag' ? (
              /* COMPACT IN-PAGE PREVIEW (Simplified, Non-cramped Overview with Critical Path) */
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '16px',
                  padding: '20px',
                  boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '18px'
                }}
              >
                {/* 1. Header with Title, Critical Path Pill & Expand Button */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '12px',
                    paddingBottom: '16px',
                    borderBottom: '1px solid #E2E8F0'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '15px', fontWeight: 700, color: '#0F172A' }}>
                        Approval Workflow Summary
                      </span>
                      <span
                        style={{
                          fontSize: '11px',
                          padding: '2px 8px',
                          borderRadius: 9999,
                          backgroundColor: '#FEF2F2',
                          color: '#DC2626',
                          fontWeight: 700,
                          fontFamily: 'var(--font-mono)'
                        }}
                      >
                        ⚡ 93-DAY CRITICAL PATH
                      </span>
                    </div>
                    <p style={{ fontSize: '12px', color: '#64748B', margin: '3px 0 0 0' }}>
                      Simplified overview of statutory milestones. Click any node to view regulatory dossier or expand for full interactive topology.
                    </p>
                  </div>

                  <button
                    id="expand-workflow-btn"
                    onClick={() => setIsWorkflowModalOpen(true)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '7px',
                      padding: '8px 14px',
                      fontSize: '12px',
                      fontWeight: 600,
                      borderRadius: '8px',
                      border: '1px solid #2563EB',
                      color: '#FFFFFF',
                      backgroundColor: '#2563EB',
                      cursor: 'pointer',
                      boxShadow: '0 1px 3px rgba(37, 99, 235, 0.25)',
                      transition: 'all 150ms ease'
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#1D4ED8')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#2563EB')}
                  >
                    <Maximize2 size={14} />
                    <span>Expand Full Workflow</span>
                  </button>
                </div>

                {/* 2. Critical Path Pipeline (Primary Sequential Flow) */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#DC2626' }} />
                      <span style={{ fontSize: '11px', fontWeight: 700, color: '#DC2626', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        Critical Path (Direct Commissioning Sequence)
                      </span>
                    </div>
                    <span style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
                      4 Sequential Milestones
                    </span>
                  </div>

                  {/* 4-Step Milestone Grid */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                      gap: '10px',
                      position: 'relative'
                    }}
                  >
                    {[
                      {
                        id: 'MIDC-01',
                        label: 'Land Possession Deed',
                        dept: 'MIDC',
                        status: 'completed',
                        sla: '10d (Done)',
                        isCritical: true,
                        arrowText: '45d'
                      },
                      {
                        id: 'MPCB-01',
                        label: 'CTE Environmental Clearance',
                        dept: 'MPCB',
                        status: 'query',
                        sla: '45d SLA (Query)',
                        isCritical: true,
                        arrowText: '14d'
                      },
                      {
                        id: 'DISH-01',
                        label: 'Factory Building Plan',
                        dept: 'DISH',
                        status: 'review',
                        sla: '14d Remaining',
                        isCritical: true,
                        arrowText: '30d'
                      },
                      {
                        id: 'MPCB-02',
                        label: 'CTO & Final Factory License',
                        dept: 'MPCB + DISH',
                        status: 'pending',
                        sla: '45d SLA Total',
                        isCritical: true
                      }
                    ].map((step) => {
                      const actualNode = DAG_NODES.find((n) => n.id === step.id);
                      const isSelected = selectedNode?.id === step.id;

                      return (
                        <div
                          key={step.id}
                          onClick={() => actualNode && setSelectedNode(actualNode)}
                          style={{
                            padding: '12px',
                            borderRadius: '10px',
                            backgroundColor: isSelected ? '#FFFFFF' : '#F8FAFC',
                            border: isSelected
                              ? '2px solid #2563EB'
                              : '1.5px solid #FCA5A5',
                            boxShadow: isSelected
                              ? '0 4px 14px rgba(37, 99, 235, 0.15)'
                              : '0 1px 2px rgba(220, 38, 38, 0.04)',
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            gap: '8px',
                            transition: 'all 150ms ease',
                            position: 'relative'
                          }}
                        >
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                              <span
                                style={{
                                  fontSize: '11px',
                                  fontWeight: 700,
                                  color: '#2563EB',
                                  fontFamily: 'var(--font-mono)'
                                }}
                              >
                                {step.id}
                              </span>
                              <StatusChip status={step.status} size="sm" />
                            </div>
                            <div
                              style={{
                                fontSize: '11px',
                                fontWeight: 600,
                                color: '#0F172A',
                                lineHeight: 1.3,
                                display: '-webkit-box',
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden'
                              }}
                            >
                              {step.label}
                            </div>
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '6px', borderTop: '1px solid #F1F5F9' }}>
                            <span style={{ fontSize: '10px', color: '#64748B', fontWeight: 600 }}>
                              {step.dept}
                            </span>
                            <span
                              style={{
                                fontSize: '10px',
                                fontWeight: 700,
                                color: step.status === 'completed' ? '#16A34A' : step.status === 'query' ? '#EA580C' : '#2563EB',
                                fontFamily: 'var(--font-mono)'
                              }}
                            >
                              {step.sla}
                            </span>
                          </div>

                          {/* Critical Path Arrow Indicator Between Nodes */}
                          {step.arrowText && (
                            <div
                              style={{
                                position: 'absolute',
                                right: '-8px',
                                top: '50%',
                                transform: 'translate(50%, -50%)',
                                zIndex: 3,
                                backgroundColor: '#DC2626',
                                color: '#FFFFFF',
                                width: '16px',
                                height: '16px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '9px',
                                fontWeight: 700,
                                boxShadow: '0 1px 3px rgba(220, 38, 38, 0.3)'
                              }}
                              title={`Critical path transition: ~${step.arrowText}`}
                            >
                              ➔
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Secondary Parallel Tracks (Clean, Muted Summary Strip) */}
                <div
                  style={{
                    padding: '14px',
                    borderRadius: '10px',
                    backgroundColor: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#94A3B8' }} />
                      <span style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        Secondary Parallel Tracks (Concurrent Prerequisites)
                      </span>
                    </div>
                    <span style={{ fontSize: '11px', color: '#94A3B8' }}>
                      Muted Dependencies
                    </span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px' }}>
                    {[
                      {
                        id: 'FIRE-01',
                        name: 'Provisional Fire Safety NOC',
                        dept: 'FIRE',
                        status: 'completed',
                        relationship: 'Prerequisite for DISH-01 Factory Plan',
                        sla: '12d (Satisfied)'
                      },
                      {
                        id: 'MSEDCL-01',
                        name: '33kV Dedicated Power Feeder',
                        dept: 'MSEDCL',
                        status: 'pending',
                        relationship: 'Prerequisite: Approved DISH Factory Plan',
                        sla: '21d Remaining'
                      }
                    ].map((sec) => {
                      const actualNode = DAG_NODES.find((n) => n.id === sec.id);
                      const isSelected = selectedNode?.id === sec.id;

                      return (
                        <div
                          key={sec.id}
                          onClick={() => actualNode && setSelectedNode(actualNode)}
                          style={{
                            padding: '10px 12px',
                            borderRadius: '8px',
                            backgroundColor: '#FFFFFF',
                            border: isSelected ? '2px solid #2563EB' : '1px solid #CBD5E1',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '10px',
                            boxShadow: isSelected ? '0 2px 8px rgba(37, 99, 235, 0.12)' : 'none',
                            transition: 'all 150ms ease'
                          }}
                        >
                          <div style={{ minWidth: 0 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: 2 }}>
                              <span style={{ fontSize: '10px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                                {sec.id}
                              </span>
                              <span style={{ fontSize: '9px', padding: '1px 5px', borderRadius: 4, backgroundColor: '#EFF6FF', color: '#2563EB', fontWeight: 600 }}>
                                {sec.dept}
                              </span>
                              <span style={{ fontSize: '10px', color: '#64748B' }}>•</span>
                              <span style={{ fontSize: '10px', color: '#64748B', fontStyle: 'italic', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {sec.relationship}
                              </span>
                            </div>
                            <div style={{ fontSize: '11px', fontWeight: 600, color: '#0F172A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {sec.name}
                            </div>
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4, flexShrink: 0 }}>
                            <StatusChip status={sec.status} size="sm" />
                            <span style={{ fontSize: '9px', color: sec.status === 'completed' ? '#16A34A' : '#64748B', fontFamily: 'var(--font-mono)' }}>
                              {sec.sla}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Footer Link to Full Dependency Explorer */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    backgroundColor: '#EFF6FF',
                    border: '1px solid #BFDBFE'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Sparkles size={14} color="#2563EB" />
                    <span style={{ fontSize: '12px', color: '#1E40AF', fontWeight: 500 }}>
                      Inspect complete statutory dependency graph with prerequisite lines, SLA timers & zoom controls.
                    </span>
                  </div>
                  <button
                    onClick={() => setIsWorkflowModalOpen(true)}
                    style={{
                      fontSize: '12px',
                      fontWeight: 600,
                      color: '#2563EB',
                      backgroundColor: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: 0
                    }}
                  >
                    <span>Open Explorer</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            ) : (
              /* Phase List View */
              PHASES.map((phase) => {
                const phaseNodes = filteredNodes.filter((n) => phase.nodeIds.includes(n.id));
                if (phaseNodes.length === 0) return null;

                return (
                  <section
                    key={phase.id}
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E2E8F0',
                      borderRadius: '16px',
                      padding: '20px',
                      boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '14px'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
                          {phase.name}
                        </h3>
                        <span
                          style={{
                            fontSize: '11px',
                            padding: '2px 8px',
                            borderRadius: 6,
                            backgroundColor: '#F8FAFC',
                            border: '1px solid #E2E8F0',
                            color: '#64748B',
                            fontFamily: 'var(--font-mono)'
                          }}
                        >
                          {phaseNodes.length} Clearances
                        </span>
                      </div>
                      <p style={{ fontSize: '12px', color: '#64748B', marginTop: '3px', margin: 0 }}>
                        {phase.desc}
                      </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {phaseNodes.map((node) => {
                        const isSelected = selectedNode?.id === node.id;
                        const isCompleted = node.status === 'completed';
                        const isReview = node.status === 'review';
                        const isQuery = node.status === 'query';

                        return (
                          <div
                            key={node.id}
                            onClick={() => setSelectedNode(node)}
                            style={{
                              padding: '14px 16px',
                              borderRadius: '12px',
                              border: isSelected
                                ? '2px solid #2563EB'
                                : isQuery
                                ? '1px solid #FED7AA'
                                : '1px solid #E2E8F0',
                              backgroundColor: isSelected
                                ? '#F8FAFC'
                                : isQuery
                                ? '#FFFDF8'
                                : '#FFFFFF',
                              cursor: 'pointer',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '8px',
                              boxShadow: isSelected ? '0 4px 12px rgba(37, 99, 235, 0.08)' : 'none',
                              transition: 'all 150ms ease'
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span
                                  style={{
                                    fontSize: '11px',
                                    fontWeight: 700,
                                    color: '#2563EB',
                                    fontFamily: 'var(--font-mono)'
                                  }}
                                >
                                  {node.id}
                                </span>
                                <StatusChip status={node.status} size="sm" />
                                {node.isCriticalPath && (
                                  <span
                                    style={{
                                      fontSize: '10px',
                                      fontWeight: 700,
                                      padding: '2px 6px',
                                      borderRadius: 4,
                                      backgroundColor: '#FEF2F2',
                                      color: '#DC2626',
                                      fontFamily: 'var(--font-mono)'
                                    }}
                                  >
                                    ⚡ CRITICAL PATH
                                  </span>
                                )}
                              </div>
                              <span
                                style={{
                                  fontSize: '11px',
                                  fontWeight: 700,
                                  color: isCompleted ? '#16A34A' : isQuery ? '#EA580C' : '#2563EB',
                                  fontFamily: 'var(--font-mono)'
                                }}
                              >
                                {node.sla}
                              </span>
                            </div>

                            <div>
                              <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>
                                {node.name}
                              </div>
                              <div style={{ fontSize: '11px', color: '#64748B', marginTop: 2 }}>
                                {node.dept} • Scrutiny: {node.officer.split('(')[0]} • Fee: {node.fee}
                              </div>
                            </div>

                            {/* Prerequisites / Blocks Bar */}
                            {node.prereqs.length > 0 && (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: '#64748B' }}>
                                <span style={{ fontWeight: 600 }}>Prerequisites:</span>
                                {node.prereqs.map((pr) => (
                                  <span
                                    key={pr}
                                    style={{
                                      padding: '1px 5px',
                                      borderRadius: 4,
                                      backgroundColor: '#EFF6FF',
                                      color: '#2563EB',
                                      fontFamily: 'var(--font-mono)',
                                      fontSize: '10px',
                                      fontWeight: 700
                                    }}
                                  >
                                    {pr}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </section>
                );
              })
            )}
          </div>

          {/* RIGHT: REGULATORY DOSSIER & AI GUIDANCE PANEL */}
          {selectedNode && (
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '16px',
                padding: '24px',
                boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                position: 'sticky',
                top: '84px'
              }}
            >
              <div style={{ borderBottom: '1px solid #E2E8F0', paddingBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                    {selectedNode.id} • {selectedNode.dept}
                  </span>
                  <StatusChip status={selectedNode.status} size="sm" />
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
                  {selectedNode.name}
                </h3>
              </div>

              {/* Statutory Regulation */}
              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                  STATUTORY MANDATE & REGULATION
                </div>
                <p style={{ fontSize: '13px', color: '#0F172A', marginTop: 4, fontWeight: 500, margin: '4px 0 0 0' }}>
                  {selectedNode.regulation}
                </p>
              </div>

              {/* AI Guidance Box */}
              <div style={{ padding: '14px', borderRadius: '10px', backgroundColor: '#EEF2FF', border: '1px solid #C7D2FE' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, color: '#4F46E5', fontFamily: 'var(--font-mono)' }}>
                  <Sparkles size={14} />
                  <span>AI STATUTORY COPILOT ADVISORY</span>
                </div>
                <p style={{ fontSize: '12px', color: '#3730A3', marginTop: '6px', lineHeight: 1.5, margin: '6px 0 0 0' }}>
                  {selectedNode.aiGuidance}
                </p>
              </div>

              {/* Required Documents */}
              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: 6 }}>
                  REQUIRED STATUTORY DOSSIER ({selectedNode.docs.length})
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {selectedNode.docs.map((doc, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#475569' }}>
                      <CheckCircle2 size={14} color="#16A34A" />
                      <span>{doc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Common Rejection Reasons */}
              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: '#FFFBEB', border: '1px solid #FDE68A' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, color: '#D97706', fontFamily: 'var(--font-mono)' }}>
                  <AlertTriangle size={14} />
                  <span>COMMON SCRUTINY PITFALL</span>
                </div>
                <p style={{ fontSize: '12px', color: '#92400E', marginTop: '4px', lineHeight: 1.45, margin: '4px 0 0 0' }}>
                  {selectedNode.rejectionReason}
                </p>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                <button
                  onClick={() => navigate('/document-vault')}
                  className="btn btn-primary"
                  style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontSize: '12px' }}
                >
                  <span>Upload to Vault</span>
                  <ArrowRight size={14} />
                </button>
                <button
                  onClick={() => navigate('/applications')}
                  className="btn btn-secondary"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontSize: '12px' }}
                >
                  <span>Dossier</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* FULL WORKFLOW DEPENDENCY EXPLORER MODAL (Spacious, Unconstrained Fullscreen Canvas) */}
        <Modal
          isOpen={isWorkflowModalOpen}
          onClose={() => setIsWorkflowModalOpen(false)}
          size="fullscreen"
          title="Statutory Approval Dependency Explorer"
          subtitle="Complete interactive Directed Acyclic Graph (DAG) with critical path routing, SLA timelines, and prerequisite dependencies."
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Modal Controls & Visual Hierarchy Legend */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px',
                padding: '12px 16px',
                backgroundColor: '#F8FAFC',
                borderRadius: '10px',
                border: '1px solid #E2E8F0'
              }}
            >
              {/* Filter Pills */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '12px', fontWeight: 600, color: '#475569', marginRight: '4px' }}>
                  Filter Connections:
                </span>
                <button
                  onClick={() => setEdgeFilter('all')}
                  style={{
                    padding: '5px 12px',
                    fontSize: '11px',
                    fontWeight: edgeFilter === 'all' ? 700 : 500,
                    borderRadius: '6px',
                    border: edgeFilter === 'all' ? '1px solid #2563EB' : '1px solid #CBD5E1',
                    backgroundColor: edgeFilter === 'all' ? '#EFF6FF' : '#FFFFFF',
                    color: edgeFilter === 'all' ? '#2563EB' : '#64748B',
                    cursor: 'pointer'
                  }}
                >
                  All Dependencies (7)
                </button>
                <button
                  onClick={() => setEdgeFilter('critical')}
                  style={{
                    padding: '5px 12px',
                    fontSize: '11px',
                    fontWeight: edgeFilter === 'critical' ? 700 : 500,
                    borderRadius: '6px',
                    border: edgeFilter === 'critical' ? '1px solid #DC2626' : '1px solid #CBD5E1',
                    backgroundColor: edgeFilter === 'critical' ? '#FEF2F2' : '#FFFFFF',
                    color: edgeFilter === 'critical' ? '#DC2626' : '#64748B',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#DC2626' }} />
                  <span>⚡ Critical Path Only (4)</span>
                </button>
                <button
                  onClick={() => setEdgeFilter('secondary')}
                  style={{
                    padding: '5px 12px',
                    fontSize: '11px',
                    fontWeight: edgeFilter === 'secondary' ? 700 : 500,
                    borderRadius: '6px',
                    border: edgeFilter === 'secondary' ? '1px solid #64748B' : '1px solid #CBD5E1',
                    backgroundColor: edgeFilter === 'secondary' ? '#F1F5F9' : '#FFFFFF',
                    color: edgeFilter === 'secondary' ? '#0F172A' : '#64748B',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#94A3B8' }} />
                  <span>Secondary Prereqs (3)</span>
                </button>
              </div>

              {/* Visual Legend */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '11px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: 18, height: 3, backgroundColor: '#DC2626', borderRadius: 2 }} />
                  <span style={{ fontWeight: 700, color: '#DC2626' }}>Critical Path</span>
                  <span style={{ color: '#64748B' }}>(Direct SLA Blocker)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: 18, height: 2, backgroundColor: '#94A3B8', borderTop: '1px dashed #94A3B8' }} />
                  <span style={{ fontWeight: 600, color: '#64748B' }}>Secondary Prerequisite</span>
                  <span style={{ color: '#94A3B8' }}>(Parallel Branch)</span>
                </div>
                <span
                  style={{
                    padding: '3px 8px',
                    borderRadius: 6,
                    backgroundColor: '#ECFDF5',
                    border: '1px solid #A7F3D0',
                    color: '#059669',
                    fontWeight: 700,
                    fontFamily: 'var(--font-mono)'
                  }}
                >
                  ✓ TOPOLOGY VALIDATED
                </span>
              </div>
            </div>

            {/* Generous Fullscreen Interactive Canvas */}
            <div
              style={{
                overflowX: 'auto',
                overflowY: 'hidden',
                borderRadius: '12px',
                border: '1px solid #E2E8F0',
                backgroundColor: '#FFFFFF',
                padding: '24px 16px',
                minHeight: '410px',
                position: 'relative',
                boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.02)'
              }}
            >
              <div
                style={{
                  position: 'relative',
                  width: '1420px',
                  height: '390px',
                  margin: '0 auto'
                }}
              >
                {/* 5 Phase Spatial Backdrop Bands (Strict Left-to-Right Hierarchy) */}
                <div
                  style={{
                    position: 'absolute',
                    left: '15px',
                    top: '10px',
                    width: '255px',
                    height: '370px',
                    borderRadius: '10px',
                    backgroundColor: '#F8FAFC',
                    border: '1px dashed #CBD5E1',
                    padding: '10px 14px',
                    boxSizing: 'border-box',
                    pointerEvents: 'none'
                  }}
                >
                  <span style={{ fontSize: '10px', fontWeight: 700, color: '#94A3B8', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                    Phase 1 • Site & Land Demarcation
                  </span>
                </div>

                <div
                  style={{
                    position: 'absolute',
                    left: '290px',
                    top: '10px',
                    width: '255px',
                    height: '370px',
                    borderRadius: '10px',
                    backgroundColor: '#F8FAFC',
                    border: '1px dashed #CBD5E1',
                    padding: '10px 14px',
                    boxSizing: 'border-box',
                    pointerEvents: 'none'
                  }}
                >
                  <span style={{ fontSize: '10px', fontWeight: 700, color: '#94A3B8', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                    Phase 1.5 • CTE & Fire Scrutiny
                  </span>
                </div>

                <div
                  style={{
                    position: 'absolute',
                    left: '565px',
                    top: '10px',
                    width: '255px',
                    height: '370px',
                    borderRadius: '10px',
                    backgroundColor: '#F8FAFC',
                    border: '1px dashed #CBD5E1',
                    padding: '10px 14px',
                    boxSizing: 'border-box',
                    pointerEvents: 'none'
                  }}
                >
                  <span style={{ fontSize: '10px', fontWeight: 700, color: '#94A3B8', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                    Phase 2 • Factory Building Plan
                  </span>
                </div>

                <div
                  style={{
                    position: 'absolute',
                    left: '840px',
                    top: '10px',
                    width: '255px',
                    height: '370px',
                    borderRadius: '10px',
                    backgroundColor: '#F8FAFC',
                    border: '1px dashed #CBD5E1',
                    padding: '10px 14px',
                    boxSizing: 'border-box',
                    pointerEvents: 'none'
                  }}
                >
                  <span style={{ fontSize: '10px', fontWeight: 700, color: '#94A3B8', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                    Phase 2.5 • CTO & Power Readiness
                  </span>
                </div>

                <div
                  style={{
                    position: 'absolute',
                    left: '1115px',
                    top: '10px',
                    width: '290px',
                    height: '370px',
                    borderRadius: '10px',
                    backgroundColor: '#F8FAFC',
                    border: '1px dashed #CBD5E1',
                    padding: '10px 14px',
                    boxSizing: 'border-box',
                    pointerEvents: 'none'
                  }}
                >
                  <span style={{ fontSize: '10px', fontWeight: 700, color: '#94A3B8', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                    Phase 3 • Commissioning & License
                  </span>
                </div>

                {/* SVG Connectors Canvas */}
                <svg
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    width: '1420px',
                    height: '390px',
                    zIndex: 3,
                    pointerEvents: 'none'
                  }}
                >
                  <defs>
                    {/* Critical Path Arrow (Red) */}
                    <marker
                      id="modal-arrow-critical"
                      viewBox="0 0 10 10"
                      refX="7"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto-reverse"
                    >
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#DC2626" />
                    </marker>

                    {/* Secondary Prerequisite Arrow (Muted Slate) */}
                    <marker
                      id="modal-arrow-secondary"
                      viewBox="0 0 10 10"
                      refX="7"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto-reverse"
                    >
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#94A3B8" />
                    </marker>
                  </defs>

                  {DAG_EDGES.map((edge) => {
                    if (edgeFilter !== 'all' && edge.type !== edgeFilter) return null;

                    const p1 = NODE_COORDS[edge.from];
                    const p2 = NODE_COORDS[edge.to];
                    if (!p1 || !p2) return null;

                    const x1 = p1.x + 200; // right edge of node card (width 200px)
                    const y1 = p1.y + 55;  // vertical center
                    const x2 = p2.x;        // left edge of destination
                    const y2 = p2.y + 55;

                    const dx = Math.abs(x2 - x1) * 0.45;
                    const pathD = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;

                    const isHovered = hoveredEdge?.id === edge.id;
                    const isConnectedToSelected = selectedNode?.id === edge.from || selectedNode?.id === edge.to;
                    const isConnectedToHovered = hoveredNode?.id === edge.from || hoveredNode?.id === edge.to;
                    const isFocused = isConnectedToSelected || isConnectedToHovered || isHovered;
                    const hasActiveSelection = Boolean(selectedNode || hoveredNode);
                    const isDimmed = hasActiveSelection && !isFocused;

                    const edgeColor = edge.type === 'critical' ? '#DC2626' : '#94A3B8';
                    const strokeWidth = isFocused
                      ? (edge.type === 'critical' ? 3.5 : 2.6)
                      : (edge.type === 'critical' ? 2.6 : 1.8);
                    const opacity = isDimmed ? 0.18 : isFocused ? 1.0 : (edge.type === 'critical' ? 0.95 : 0.75);

                    const midX = (x1 + x2) / 2;
                    const midY = 0.5 * (y1 + y2);
                    const badgeWidth = edge.label.length * 6.2 + 14;

                    return (
                      <g key={edge.id}>
                        {/* Hover trigger zone */}
                        <path
                          d={pathD}
                          fill="none"
                          stroke="transparent"
                          strokeWidth="18"
                          style={{ cursor: 'pointer', pointerEvents: 'auto' }}
                          onMouseEnter={() => setHoveredEdge(edge)}
                          onMouseLeave={() => setHoveredEdge(null)}
                        />

                        {/* Visible Line */}
                        <path
                          d={pathD}
                          fill="none"
                          stroke={edgeColor}
                          strokeWidth={strokeWidth}
                          strokeDasharray={edge.type === 'secondary' ? '5,4' : 'none'}
                          markerEnd={`url(#modal-arrow-${edge.type})`}
                          opacity={opacity}
                          style={{
                            transition: 'stroke-width 150ms ease, opacity 150ms ease',
                            pointerEvents: 'none'
                          }}
                        />

                        {/* Midpoint Pill Label */}
                        <g
                          style={{
                            cursor: 'pointer',
                            pointerEvents: 'auto',
                            opacity: isDimmed ? 0.2 : 1.0,
                            transition: 'opacity 150ms ease'
                          }}
                          onMouseEnter={() => setHoveredEdge(edge)}
                          onMouseLeave={() => setHoveredEdge(null)}
                        >
                          <rect
                            x={midX - badgeWidth / 2}
                            y={midY - 9}
                            width={badgeWidth}
                            height="18"
                            rx="9"
                            fill={isFocused ? edgeColor : '#FFFFFF'}
                            stroke={edgeColor}
                            strokeWidth="1.2"
                            style={{
                              filter: isFocused || edge.type === 'critical' ? 'drop-shadow(0 1px 3px rgba(0,0,0,0.12))' : 'none',
                              transition: 'all 150ms ease'
                            }}
                          />
                          <text
                            x={midX}
                            y={midY + 3.5}
                            textAnchor="middle"
                            fontSize="9"
                            fontWeight="700"
                            fontFamily="var(--font-mono)"
                            fill={isFocused ? '#FFFFFF' : edgeColor}
                            style={{ pointerEvents: 'none' }}
                          >
                            {edge.label}
                          </text>
                        </g>
                      </g>
                    );
                  })}
                </svg>

                {/* 7 Interactive Node Cards */}
                {DAG_NODES.map((node) => {
                  const pos = NODE_COORDS[node.id];
                  if (!pos) return null;

                  const isSelected = selectedNode?.id === node.id;
                  const isHovered = hoveredNode?.id === node.id;
                  const isCompleted = node.status === 'completed';
                  const isQuery = node.status === 'query';

                  const isConnectedToHoveredEdge = hoveredEdge && (hoveredEdge.from === node.id || hoveredEdge.to === node.id);

                  return (
                    <div
                      key={node.id}
                      onClick={() => setSelectedNode(node)}
                      onMouseEnter={() => setHoveredNode(node)}
                      onMouseLeave={() => setHoveredNode(null)}
                      style={{
                        position: 'absolute',
                        left: `${pos.x}px`,
                        top: `${pos.y}px`,
                        width: '200px',
                        height: '110px',
                        backgroundColor: '#FFFFFF',
                        borderRadius: '12px',
                        border: isSelected
                          ? '2px solid #2563EB'
                          : isConnectedToHoveredEdge
                          ? '2px solid #3B82F6'
                          : node.isCriticalPath
                          ? '1.5px solid #FCA5A5'
                          : '1px solid #CBD5E1',
                        boxShadow: isSelected
                          ? '0 6px 18px rgba(37, 99, 235, 0.18)'
                          : isHovered
                          ? '0 4px 14px rgba(0, 0, 0, 0.08)'
                          : node.isCriticalPath
                          ? '0 2px 8px rgba(220, 38, 38, 0.08)'
                          : '0 1px 3px rgba(0, 0, 0, 0.04)',
                        padding: '10px 12px',
                        boxSizing: 'border-box',
                        cursor: 'pointer',
                        zIndex: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        transition: 'all 150ms ease'
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                            <span
                              style={{
                                fontSize: '11px',
                                fontWeight: 700,
                                color: '#2563EB',
                                fontFamily: 'var(--font-mono)'
                              }}
                            >
                              {node.id}
                            </span>
                            <span
                              style={{
                                fontSize: '9px',
                                padding: '1px 4px',
                                borderRadius: 4,
                                backgroundColor: '#EFF6FF',
                                color: '#2563EB',
                                fontWeight: 600
                              }}
                            >
                              {node.dept}
                            </span>
                          </div>
                          <StatusChip status={node.status} size="sm" />
                        </div>

                        <div
                          style={{
                            fontSize: '11px',
                            fontWeight: 600,
                            color: '#0F172A',
                            lineHeight: 1.3,
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden'
                          }}
                        >
                          {node.name}
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '4px', borderTop: '1px solid #F1F5F9' }}>
                        <span
                          style={{
                            fontSize: '10px',
                            fontWeight: 600,
                            color: isCompleted ? '#16A34A' : isQuery ? '#EA580C' : '#2563EB',
                            fontFamily: 'var(--font-mono)'
                          }}
                        >
                          {node.sla.split(' ')[0]} {node.sla.split(' ')[1]}
                        </span>
                        {node.isCriticalPath && (
                          <span
                            style={{
                              fontSize: '9px',
                              fontWeight: 700,
                              color: '#DC2626',
                              fontFamily: 'var(--font-mono)'
                            }}
                          >
                            ⚡ CRITICAL
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Node Inspector Strip inside Modal */}
            {selectedNode && (
              <div
                style={{
                  padding: '14px 18px',
                  borderRadius: '10px',
                  backgroundColor: '#EFF6FF',
                  border: '1px solid #BFDBFE',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                      SELECTED: {selectedNode.id}
                    </span>
                    <span style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A' }}>
                      {selectedNode.name}
                    </span>
                    <StatusChip status={selectedNode.status} size="sm" />
                    {selectedNode.isCriticalPath && (
                      <span style={{ fontSize: '10px', fontWeight: 700, color: '#DC2626', backgroundColor: '#FEF2F2', padding: '1px 6px', borderRadius: 4 }}>
                        ⚡ Critical Path
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '11px', color: '#64748B', marginTop: 3 }}>
                    Statutory Rule: <strong style={{ color: '#334155' }}>{selectedNode.regulation}</strong> • SLA: <strong style={{ color: '#334155' }}>{selectedNode.sla}</strong> • Fee: <strong style={{ color: '#334155' }}>{selectedNode.fee}</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <button
                    onClick={() => {
                      setIsWorkflowModalOpen(false);
                      setWhatIfOpen(true);
                    }}
                    style={{
                      padding: '7px 12px',
                      fontSize: '12px',
                      fontWeight: 600,
                      borderRadius: '6px',
                      border: '1px solid #CBD5E1',
                      backgroundColor: '#FFFFFF',
                      color: '#475569',
                      cursor: 'pointer'
                    }}
                  >
                    Simulate What-If
                  </button>
                  <button
                    onClick={() => setIsWorkflowModalOpen(false)}
                    style={{
                      padding: '7px 14px',
                      fontSize: '12px',
                      fontWeight: 600,
                      borderRadius: '6px',
                      border: 'none',
                      backgroundColor: '#2563EB',
                      color: '#FFFFFF',
                      cursor: 'pointer'
                    }}
                  >
                    Inspect in Regulatory Dossier →
                  </button>
                </div>
              </div>
            )}
          </div>
        </Modal>

        {/* WHAT-IF REGULATORY SIMULATOR MODAL */}
        <WhatIfSimulatorModal isOpen={whatIfOpen} onClose={() => setWhatIfOpen(false)} />
      </PageContainer>
    </AppShell>
  );
}
