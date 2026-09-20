import React, { useState } from 'react';
import {
  GitBranch,
  Layers,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowRight,
  Filter,
  ShieldCheck,
  Zap,
  Info,
  Maximize2
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHero from '../../components/layout/PageHero';

const DAG_NODES = [
  {
    id: 'node-land',
    label: 'MIDC Land Allotment & Lease Deed',
    authority: 'MIDC Land Division',
    stage: 'Phase 1: Inception',
    status: 'completed',
    slaDays: '15 Days (Actual: 12)',
    parallelGroup: 1,
    desc: 'Plot #C-16, Chakan Industrial Area 95-year registered lease deed execution.'
  },
  {
    id: 'node-survey',
    label: 'Topographical Survey & Soil Investigation',
    authority: 'Private Chartered Geotech',
    stage: 'Phase 1: Inception',
    status: 'completed',
    slaDays: '7 Days',
    parallelGroup: 1,
    desc: 'Geotechnical bore log reports establishing 250 kN/m² safe bearing capacity.'
  },
  {
    id: 'node-mpcb-cte',
    label: 'MPCB Consent to Establish (CTE - Red ZLD)',
    authority: 'Maharashtra Pollution Control Board',
    stage: 'Phase 2: Clearances',
    status: 'active',
    slaDays: '45 Days Statutory (18 Remaining)',
    parallelGroup: 2,
    desc: 'Section 25 Water Act & Section 21 Air Act consent. Query on RO mass balance active.'
  },
  {
    id: 'node-fire-noc',
    label: 'Provisional Fire Safety NOC',
    authority: 'Directorate of Maharashtra Fire Services',
    stage: 'Phase 2: Clearances',
    status: 'completed',
    slaDays: '30 Days (Completed in 14)',
    parallelGroup: 2,
    desc: 'Hydrant ring layout, sprinkler calculations, and hazardous solvent tank fireproofing approval.'
  },
  {
    id: 'node-dish-plan',
    label: 'DISH Factory Building Plan & Structural Sanction',
    authority: 'Directorate of Industrial Safety & Health',
    stage: 'Phase 2: Clearances',
    status: 'active',
    slaDays: '30 Days Statutory (12 Remaining)',
    parallelGroup: 2,
    desc: 'Factories Act 1948 Section 6 scrutiny. Structural stability certificate validation.'
  },
  {
    id: 'node-construction',
    label: 'Civil Construction & Equipment Erection',
    authority: 'EPC Contractor & MIDC Engineering Cell',
    stage: 'Phase 3: Execution',
    status: 'pending',
    slaDays: '180 Days Projected',
    parallelGroup: 3,
    desc: 'Factory shed erection, foundation bolting for reactor vessels, ETP construction.'
  },
  {
    id: 'node-cto',
    label: 'Consent to Operate (CTO) & Form 4 License',
    authority: 'MPCB & DISH Joint Inspectorate',
    stage: 'Phase 4: Commissioning',
    status: 'pending',
    slaDays: '45 Days Statutory',
    parallelGroup: 4,
    desc: 'Final site audit, emissions sampling test, and official commercial commissioning permit.'
  }
];

export default function DependencyGraphPage(props) {
  const [filterStage, setFilterStage] = useState('all');
  const [selectedNode, setSelectedNode] = useState(DAG_NODES[2]); // Default to MPCB CTE

  const filteredNodes = DAG_NODES.filter(n => filterStage === 'all' || n.stage.includes(filterStage));

  return (
    <AppShell {...props}>
      <PageContainer>
        <PageHero
          badge="MAITRI 2.0 • DAG Approval Engine"
          badgeIcon={GitBranch}
          title="Approval Dependency Graph & Critical Path"
          subtitle="Visualize multi-department clearance dependencies (DAG). Identifies concurrent parallel-processing tracks to eliminate sequential waiting and compress project gestation by up to 45 days."
        />

        {/* Parallel Processing Callout */}
        <div
          style={{
            marginBottom: '20px',
            padding: '14px 18px',
            backgroundColor: '#EFF6FF',
            border: '1px solid #BFDBFE',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Zap size={20} color="#2563EB" />
            <div style={{ fontSize: '12px', color: '#1E40AF' }}>
              <strong>Active Parallel Pipeline (Phase 2): </strong>
              <span>
                MPCB Consent to Establish, Provisional Fire NOC, and DISH Factory Sanction are mapped for concurrent evaluation, saving <strong>45 days</strong> of sequential delays.
              </span>
            </div>
          </div>
          <span style={{ fontSize: '11px', fontWeight: 700, color: '#1D4ED8', backgroundColor: '#DBEAFE', padding: '3px 8px', borderRadius: '4px' }}>
            PARALLEL ENABLED
          </span>
        </div>

        {/* Graph & Inspector Split View */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
          {/* Left: Interactive DAG Pipeline */}
          <div className="gov-card">
            <div className="gov-card-header">
              <div className="gov-card-title">
                <GitBranch size={16} color="#0A2540" />
                <span>Regulatory Dependency Topology</span>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                {['all', 'Inception', 'Clearances', 'Execution', 'Commissioning'].map(s => (
                  <button
                    key={s}
                    onClick={() => setFilterStage(s)}
                    className="gov-utility-btn"
                    style={{
                      backgroundColor: filterStage === s ? '#0A2540' : 'transparent',
                      color: filterStage === s ? '#FFFFFF' : '#475569',
                      border: '1px solid #CBD5E1'
                    }}
                  >
                    {s === 'all' ? 'All Stages' : s}
                  </button>
                ))}
              </div>
            </div>

            <div className="gov-card-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Pipeline sequence visual */}
              {filteredNodes.map((node, i) => {
                const isSelected = selectedNode?.id === node.id;
                const isDone = node.status === 'completed';
                const isActive = node.status === 'active';

                return (
                  <div
                    key={node.id}
                    onClick={() => setSelectedNode(node)}
                    style={{
                      border: `2px solid ${isSelected ? '#D97706' : isActive ? '#3B82F6' : '#E2E8F0'}`,
                      backgroundColor: isSelected ? '#FFFBEB' : isActive ? '#F8FAFC' : '#FFFFFF',
                      borderRadius: '8px',
                      padding: '14px',
                      cursor: 'pointer',
                      position: 'relative',
                      transition: 'all 120ms ease'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {isDone ? (
                          <CheckCircle2 size={16} color="#059669" />
                        ) : isActive ? (
                          <Clock size={16} color="#2563EB" />
                        ) : (
                          <Clock size={16} color="#94A3B8" />
                        )}
                        <strong style={{ fontSize: '13px', color: '#0A2540' }}>{node.label}</strong>
                      </div>
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: '4px',
                          backgroundColor: isDone ? '#ECFDF5' : isActive ? '#EFF6FF' : '#F1F5F9',
                          color: isDone ? '#059669' : isActive ? '#1D4ED8' : '#64748B'
                        }}
                      >
                        {isDone ? 'COMPLETED' : isActive ? 'UNDER SCRUTINY' : 'PENDING'}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '11px', color: '#64748B' }}>
                      <span>{node.authority} • {node.stage}</span>
                      <strong style={{ color: isActive ? '#D97706' : '#475569' }}>{node.slaDays}</strong>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Selected Clearance Node Details */}
          <div className="gov-card gov-card-saffron">
            <div className="gov-card-header">
              <div className="gov-card-title">
                <ShieldCheck size={16} color="#D97706" />
                <span>Clearance Inspector</span>
              </div>
              <span style={{ fontSize: '11px', color: '#D97706', fontWeight: 600 }}>RTS STATUTORY</span>
            </div>

            <div className="gov-card-body" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <span style={{ fontSize: '10px', color: '#64748B', textTransform: 'uppercase' }}>Selected Approval</span>
                <h4 style={{ fontSize: '14px', color: '#0A2540', margin: '2px 0 6px' }}>{selectedNode.label}</h4>
                <span style={{ fontSize: '11px', color: '#475569' }}>{selectedNode.authority}</span>
              </div>

              <div style={{ backgroundColor: '#F8FAFC', padding: '10px', borderRadius: '6px', border: '1px solid #E2E8F0', fontSize: '12px' }}>
                <strong style={{ display: 'block', color: '#0A2540', marginBottom: '4px' }}>Description & Scope:</strong>
                <p style={{ margin: 0, color: '#475569', lineHeight: 1.4 }}>{selectedNode.desc}</p>
              </div>

              <div style={{ fontSize: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748B' }}>Statutory Law:</span>
                  <strong style={{ color: '#0A2540' }}>Water Act 1974 / RTS 2015</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748B' }}>Processing Track:</span>
                  <strong style={{ color: '#2563EB' }}>Parallel Processing (Group {selectedNode.parallelGroup})</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748B' }}>SLA Guarantee:</span>
                  <strong style={{ color: '#059669' }}>Maharashtra Right to Public Services</strong>
                </div>
              </div>

              <div style={{ marginTop: '10px', borderTop: '1px solid #E2E8F0', paddingTop: '12px' }}>
                <button
                  className="btn btn-sm"
                  style={{ width: '100%', backgroundColor: '#0A2540', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
                >
                  <span>View Scrutiny Dossier</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </AppShell>
  );
}
