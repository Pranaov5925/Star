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
  AlertTriangle
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import StatusChip from '../../components/ui/StatusChip';
import FilterBar from '../../components/layout/FilterBar';
import WhatIfSimulatorModal from '../../components/ui/WhatIfSimulatorModal';

/* ============================================================
   STATUTORY DAG NODES & PREREQUISITES
   ============================================================ */

const CATEGORIES = [
  { id: 'all', name: 'All Approvals', count: 14, icon: Layers },
  { id: 'land', name: 'Land & Site (MIDC)', count: 2, icon: Building },
  { id: 'env', name: 'Pollution (MPCB)', count: 3, icon: Droplet },
  { id: 'fire', name: 'Fire Safety (MFES)', count: 2, icon: Flame },
  { id: 'factory', name: 'Factory Safety (DISH)', count: 3, icon: ShieldCheck },
  { id: 'power', name: 'Power & Feeder (MSEDCL)', count: 2, icon: Zap },
  { id: 'incentives', name: 'PSI 2024 Subsidies', count: 2, icon: Sparkles }
];

const DAG_NODES = [
  {
    id: 'MIDC-01',
    name: 'MIDC Industrial Plot Allotment',
    dept: 'MIDC',
    category: 'land',
    stage: 1,
    status: 'completed',
    sla: '15d',
    prereqs: [],
    officer: 'V. R. Sharma (Area Manager)',
    fee: '₹12,50,000',
    regulation: 'MIDC Disposal of Land Regulations 1975',
    docs: ['7/12 Land Extract', 'Project DPR', 'Board Resolution', 'PAN/GST'],
    rejectionReason: 'Discrepancy in proposed land use vs zone classification.',
    aiGuidance: 'Completed and verified. 95-year lease deed registered at Sub-Registrar Nagpur.'
  },
  {
    id: 'MPCB-01',
    name: 'MPCB Consent to Establish (CTE)',
    dept: 'MPCB',
    category: 'env',
    stage: 2,
    status: 'review',
    sla: '9d Remaining (Statutory: 45d)',
    prereqs: ['MIDC-01'],
    officer: 'S. Patil (Sub-Regional Officer)',
    fee: '₹2,40,000',
    regulation: 'Water Act 1974 (Sec 25) & Air Act 1981 (Sec 21)',
    docs: ['ZLD Process Flow Sheet', 'Effluent Mass Balance', 'Air Dispersion Model', 'EIA Summary'],
    rejectionReason: 'Inadequate Zero Liquid Discharge recovery calculations or unlined storage tanks.',
    aiGuidance: 'Desk Officer S. Patil raised a query on RO permeate recovery. Upload mass balance sheet to unlock Desk 4 approval.'
  },
  {
    id: 'FIRE-01',
    name: 'Provisional Fire Safety NOC',
    dept: 'FIRE',
    category: 'fire',
    stage: 2,
    status: 'completed',
    sla: 'Completed (12d turnaround)',
    prereqs: ['MIDC-01'],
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
    stage: 3,
    status: 'review',
    sla: '14d Remaining (Statutory: 30d)',
    prereqs: ['MPCB-01', 'FIRE-01'],
    officer: 'R. K. Shinde (Joint Director DISH)',
    fee: '₹1,10,000',
    regulation: 'Factories Act 1948 & Maharashtra Factory Rules 1963',
    docs: ['Architectural Cross-Sections', 'Ventilation & Lighting Schedule', 'Structural Stability Certificate'],
    rejectionReason: 'Emergency exits lacking 2-hour fire-rated doors or missing Chartered Structural Engineer sign-off.',
    aiGuidance: 'Prerequisites met. Review is on schedule. Upload structural stability certificate to speed up final sanction.'
  },
  {
    id: 'MSEDCL-01',
    name: 'MSEDCL 33kV Dedicated Power Feeder',
    dept: 'MSEDCL',
    category: 'power',
    stage: 3,
    status: 'pending',
    sla: '21d Remaining',
    prereqs: ['MIDC-01', 'DISH-01'],
    officer: 'P. V. Kulkarni (Executive Engineer)',
    fee: '₹18,20,000',
    regulation: 'MERC Electricity Supply Code 2021',
    docs: ['Single Line Diagram (SLD)', 'Transformer Test Certificate', 'Right of Way (RoW) NOC'],
    rejectionReason: 'Load flow simulation instability at 33kV substation.',
    aiGuidance: 'Requires DISH plan sanction as statutory prerequisite. Technical feasibility confirmed.'
  },
  {
    id: 'MPCB-02',
    name: 'MPCB Consent to Operate (CTO)',
    dept: 'MPCB',
    category: 'env',
    stage: 4,
    status: 'pending',
    sla: 'Pending Construction',
    prereqs: ['MPCB-01', 'DISH-01', 'MSEDCL-01'],
    officer: 'Regional Officer Nagpur',
    fee: '₹3,00,000',
    regulation: 'Water Act 1974 & Air Act 1981',
    docs: ['ETP/ZLD Commissioning Certificate', 'CEMS Telemetry Connection Report', 'Hazardous Waste Storage Area Photos'],
    rejectionReason: 'ZLD system not fully operational or telemetry offline from MPCB servers.',
    aiGuidance: 'Final statutory operational clearance. Unlocks factory license and commercial dispatch.'
  },
  {
    id: 'DISH-02',
    name: 'Form 4 Factory License',
    dept: 'DISH',
    category: 'factory',
    stage: 4,
    status: 'pending',
    sla: 'Pending CTO',
    prereqs: ['MPCB-02', 'DISH-01'],
    officer: 'Joint Director DISH',
    fee: '₹85,000',
    regulation: 'Factories Act 1948 Section 6',
    docs: ['Notice of Occupation (Form 2)', 'Worker Safety Committee Roster', 'First Aid Box Distribution Plan'],
    rejectionReason: 'Failure to submit joint inspection compliance rectification report.',
    aiGuidance: 'Commercial operating permit for 500+ industrial workers.'
  }
];

export default function ApprovalNavigatorPage(props) {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedNode, setSelectedNode] = useState(DAG_NODES[1]); // Default to MPCB CTE
  const [whatIfOpen, setWhatIfOpen] = useState(false);

  const filteredNodes = DAG_NODES.filter((n) =>
    selectedCategory === 'all' ? true : n.category === selectedCategory
  );

  return (
    <AppShell breadcrumbs={['Dashboard', 'Approval Navigator']} portal="entrepreneur" {...props}>
      <PageContainer>
        
                {/* STREAMLINED HEADER */}
        <PageHeader
          badge="DETERMINISTIC STATUTORY ROUTING ENGINE"
          title="Approval Navigator & Dependency Graph"
          description="Directed Acyclic Graph (DAG) visualizing cross-departmental prerequisites, critical path timelines, and real-time statutory bottlenecks."
          primaryAction={{
            label: 'What-If Regulatory Simulator',
            icon: Sparkles,
            onClick: () => setWhatIfOpen(true)
          }}
          secondaryActions={[
            {
              label: 'Export Clearance Matrix',
              icon: FileCheck,
              onClick: () => alert('Clearance matrix PDF exported.')
            }
          ]}
        />

        {/* ============================================================
            THREE-COLUMN MAIN WORKSPACE
            ============================================================ */}
        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr 380px', gap: '20px', alignItems: 'start' }}>
          
          {/* 1. LEFT COLUMN: APPROVAL CATEGORIES */}
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ padding: '8px 12px', fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
              APPROVAL DOMAINS
            </div>

            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  style={{
                    padding: '10px 12px',
                    borderRadius: '8px',
                    border: 'none',
                    backgroundColor: isActive ? '#EFF6FF' : 'transparent',
                    color: isActive ? '#2563EB' : '#0F172A',
                    fontWeight: isActive ? 600 : 500,
                    fontSize: '13px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    textAlign: 'left',
                    transition: 'all 150ms ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Icon size={16} color={isActive ? '#2563EB' : '#64748B'} />
                    <span>{cat.name}</span>
                  </div>
                  <span
                    style={{
                      fontSize: '11px',
                      padding: '1px 6px',
                      borderRadius: '4px',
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

          {/* 2. CENTER COLUMN: INTERACTIVE DEPENDENCY GRAPH */}
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#0F172A' }}>
                  Statutory Clearance Prerequisite Graph
                </h3>
                <p style={{ fontSize: '12px', color: '#64748B' }}>
                  Click on any node to view regulatory mandate, required documents, and AI guidance.
                </p>
              </div>
              <span style={{ fontSize: '11px', color: '#16A34A', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
                ● Critical Path Optimized
              </span>
            </div>

            {/* Visual Node List / Flow */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {filteredNodes.map((node) => {
                const isSelected = selectedNode?.id === node.id;
                const isCompleted = node.status === 'completed';
                const isReview = node.status === 'review';

                return (
                  <div
                    key={node.id}
                    onClick={() => setSelectedNode(node)}
                    style={{
                      padding: '16px',
                      borderRadius: '12px',
                      border: isSelected ? '2px solid #2563EB' : '1px solid #E2E8F0',
                      backgroundColor: isSelected ? '#F8FAFC' : '#FFFFFF',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '16px',
                      boxShadow: isSelected ? '0 4px 12px rgba(37, 99, 235, 0.08)' : 'none',
                      transition: 'all 150ms ease'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '8px',
                          backgroundColor: isCompleted ? '#F0FDF4' : isReview ? '#EFF6FF' : '#F8FAFC',
                          color: isCompleted ? '#16A34A' : isReview ? '#2563EB' : '#64748B',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 700,
                          fontSize: '12px',
                          fontFamily: 'var(--font-mono)'
                        }}
                      >
                        {isCompleted ? <Check size={16} /> : `S${node.stage}`}
                      </div>

                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                            {node.id}
                          </span>
                          <StatusChip status={node.status} size="sm" />
                        </div>
                        <div style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A', marginTop: 2 }}>
                          {node.name}
                        </div>
                        <div style={{ fontSize: '12px', color: '#64748B', marginTop: 2 }}>
                          {node.dept} • Officer: {node.officer.split('(')[0]}
                        </div>
                      </div>
                    </div>

                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div style={{ fontSize: '12px', fontWeight: 700, color: isCompleted ? '#16A34A' : '#EA580C', fontFamily: 'var(--font-mono)' }}>
                        {node.sla}
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748B', marginTop: 2 }}>
                        Fee: {node.fee}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. RIGHT COLUMN: DETAILED AI GUIDANCE PANEL */}
          {selectedNode && (
            <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ borderBottom: '1px solid #E2E8F0', paddingBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                    {selectedNode.id} • {selectedNode.dept}
                  </span>
                  <StatusChip status={selectedNode.status} size="sm" />
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#0F172A' }}>
                  {selectedNode.name}
                </h3>
              </div>

              {/* Statutory Regulation */}
              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                  STATUTORY ACT & REGULATION
                </div>
                <p style={{ fontSize: '13px', color: '#0F172A', marginTop: 4, fontWeight: 500 }}>
                  {selectedNode.regulation}
                </p>
              </div>

              {/* AI Guidance Box */}
              <div style={{ padding: '14px', borderRadius: '10px', backgroundColor: '#EEF2FF', border: '1px solid #C7D2FE' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, color: '#4F46E5', fontFamily: 'var(--font-mono)' }}>
                  <Sparkles size={14} />
                  <span>AI STATUTORY COPILOT ADVISORY</span>
                </div>
                <p style={{ fontSize: '12px', color: '#3730A3', marginTop: '6px', lineHeight: 1.5 }}>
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
                  <span>COMMON REJECTION PITFALL</span>
                </div>
                <p style={{ fontSize: '12px', color: '#92400E', marginTop: '4px', lineHeight: 1.45 }}>
                  {selectedNode.rejectionReason}
                </p>
              </div>

              {/* Action Button */}
              <button
                onClick={() => navigate('/document-vault')}
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
              >
                <span>Upload Dossier to Vault</span>
                <ArrowRight size={15} />
              </button>
            </div>
          )}

        </div>

        {/* AI WHAT-IF SIMULATOR MODAL */}
        <WhatIfSimulatorModal isOpen={whatIfOpen} onClose={() => setWhatIfOpen(false)} />
      </PageContainer>
    </AppShell>
  );
}
