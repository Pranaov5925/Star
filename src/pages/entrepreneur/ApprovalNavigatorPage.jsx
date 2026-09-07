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
  Info
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import StatusChip from '../../components/ui/StatusChip';
import WhatIfSimulatorModal from '../../components/ui/WhatIfSimulatorModal';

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
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedNode, setSelectedNode] = useState(DAG_NODES[1]); // Default to MPCB CTE (active query)
  const [whatIfOpen, setWhatIfOpen] = useState(false);
  const [feedbackToast, setFeedbackToast] = useState(null);

  const showToast = (msg) => {
    setFeedbackToast(msg);
    setTimeout(() => setFeedbackToast(null), 3000);
  };

  const filteredNodes = DAG_NODES.filter((n) =>
    selectedCategory === 'all' ? true : n.category === selectedCategory
  );

  return (
    <AppShell breadcrumbs={['Project Command', 'Approval Navigator']} portal="entrepreneur" {...props}>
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
          badge="DETERMINISTIC STATUTORY ROUTING ENGINE"
          title="Approval Navigator & Dependency Graph"
          description="Sequential clearance roadmap visualizing cross-departmental prerequisites, statutory critical paths, and RTS compliance deadlines."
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

        {/* DOMAIN FILTER BAR */}
        <div
          style={{
            display: 'flex',
            gap: '8px',
            overflowX: 'auto',
            paddingBottom: '8px',
            marginBottom: '20px',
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
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: isActive ? '1px solid #2563EB' : '1px solid #E2E8F0',
                  backgroundColor: isActive ? '#EFF6FF' : '#FFFFFF',
                  color: isActive ? '#2563EB' : '#475569',
                  fontWeight: isActive ? 600 : 500,
                  fontSize: '12px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  whiteSpace: 'nowrap',
                  transition: 'all 150ms ease'
                }}
              >
                <Icon size={14} color={isActive ? '#2563EB' : '#64748B'} />
                <span>{cat.name}</span>
                <span
                  style={{
                    fontSize: '10px',
                    padding: '1px 5px',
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

        {/* MAIN WORKSPACE: SEQUENTIAL CLEARANCE ROADMAP (LEFT) & REGULATORY INSPECTOR (RIGHT) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
            gap: '24px',
            alignItems: 'start',
            minWidth: 0
          }}
        >
          {/* LEFT: PHASES & CLEARANCE NODES */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', minWidth: 0 }}>
            {PHASES.map((phase) => {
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
            })}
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

        {/* WHAT-IF REGULATORY SIMULATOR MODAL */}
        <WhatIfSimulatorModal isOpen={whatIfOpen} onClose={() => setWhatIfOpen(false)} />
      </PageContainer>
    </AppShell>
  );
}
