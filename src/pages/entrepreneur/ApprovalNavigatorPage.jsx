import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  GitBranch,
  ShieldCheck,
  CheckCircle2,
  Clock,
  AlertTriangle,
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
  Sparkles,
  X,
  ExternalLink,
  SlidersHorizontal,
  Scale,
  ClipboardList
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHero from '../../components/layout/PageHero';
import StatusChip from '../../components/ui/StatusChip';
import { useProject } from '../../context/ProjectContext';
import ZeroDefectAuditModal from '../../components/ui/ZeroDefectAuditModal';
import ChecklistGeneratorModal from '../../components/ui/ChecklistGeneratorModal';

const STATUTORY_PHASES = [
  {
    phaseId: 1,
    name: 'Phase 1: Land Allotment & Inception',
    dept: 'MIDC',
    status: 'completed',
    statutoryDays: '15 Days (Actual: 12d)',
    clearances: [
      {
        id: 'CLR-MIDC-01',
        code: 'MIDC-PLOT-95',
        name: 'Industrial Plot Allotment & Registered 95-Year Lease Deed',
        dept: 'MIDC Land Division',
        officer: 'Shri V. R. Sharma (Area Manager)',
        law: 'MIDC Disposal of Land Regulations 1975',
        status: 'completed',
        slaLabel: 'Completed in 12 Days',
        fee: '₹12,50,000',
        note: 'Plot #C-14, Butibori Phase II, 12.5 Acres possession granted with cadastral demarcations.',
        docs: ['7/12 Land Extract', 'Project DPR', 'Board Resolution', 'Lease Deed #LD-8491']
      }
    ]
  },
  {
    phaseId: 2,
    name: 'Phase 2: Pre-Establishment Clearances (Parallel Track)',
    dept: 'MPCB • MFES • DISH',
    status: 'active',
    isParallel: true,
    statutoryDays: '45 Days Statutory (Saved 45 Days via Concurrent Review)',
    clearances: [
      {
        id: 'CLR-MPCB-08491',
        code: 'MPCB-CTE-RED',
        name: 'Consent to Establish (CTE - Red Category Zero Liquid Discharge)',
        dept: 'Maharashtra Pollution Control Board (MPCB)',
        officer: 'Shri S. Patil (Sub-Regional Officer)',
        law: 'Water Act 1974 (Sec 25) & Air Act 1981 (Sec 21)',
        status: 'query',
        slaLabel: '4 Days Remaining (Statutory: 45d)',
        fee: '₹2,40,000',
        note: 'Technical query on RO permeate mass balance. Revised P&ID uploaded to vault.',
        docs: ['EIA Exemption Study', 'ZLD Mass Balance P&ID', 'CHWTSDF Ranjangaon Tie-up', 'Air Dispersion Model'],
        actionRequired: 'Clarification Submitted • Awaiting Desk Sign-off'
      },
      {
        id: 'CLR-MFES-03410',
        code: 'MFES-NOC-PROV',
        name: 'Provisional Fire Safety No-Objection Certificate (NOC)',
        dept: 'Directorate of Maharashtra Fire Services',
        officer: 'Chief Fire Officer, MIDC Fire Station',
        law: 'Maharashtra Fire Prevention & Life Safety Act 2006',
        status: 'completed',
        slaLabel: 'Completed in 14 Days',
        fee: '₹45,000',
        note: 'Internal hydrant ring layout, automatic deluge foam system, and 50T ladder access approved.',
        docs: ['Fire Hydrant Layout Blueprint', 'Explosion Hazard Zone Map', 'Water Reservoir Capacity Cert']
      },
      {
        id: 'CLR-DISH-09142',
        code: 'DISH-BP-SANCT',
        name: 'DISH Factory Building Plan & Structural Safety Sanction',
        dept: 'Directorate of Industrial Safety & Health',
        officer: 'Er. Rajesh Shinde (Joint Director DISH)',
        law: 'Factories Act 1948 (Section 6) & Maharashtra Factory Rules 1963',
        status: 'review',
        slaLabel: '14 Days Remaining (Statutory: 30d)',
        fee: '₹1,10,000',
        note: 'Structural stability calculations verified by Empanelled Chartered Engineer. Scrutiny report drafted.',
        docs: ['Architectural Cross-Sections', 'Chartered Engineer Stability Cert #SE-491', 'Solvent Yard Ventilation Plan']
      }
    ]
  },
  {
    phaseId: 3,
    name: 'Phase 3: Pre-Construction & Utility Grid Sanctions',
    dept: 'MSEDCL • MIDC Water',
    status: 'pending',
    statutoryDays: '30 Days Statutory Projected',
    clearances: [
      {
        id: 'CLR-MSEDCL-0419',
        code: 'MSEDCL-33KV',
        name: 'MSEDCL 33kV Dedicated Express Feeder Power Sanction',
        dept: 'Maharashtra State Electricity Distribution Co. (MSEDCL)',
        officer: 'Superintending Engineer, Nagpur O&M Circle',
        law: 'Electricity Act 2003 & MERC Supply Code',
        status: 'pending',
        slaLabel: 'Starts upon DISH Sanction',
        fee: '₹18,50,000',
        note: 'Substation bay allocation and right-of-way (RoW) feeder corridor survey ready.',
        docs: ['Connected Load Declaration (750 kVA)', 'Single Line Diagram (SLD)', 'Transformer Yard Layout']
      },
      {
        id: 'CLR-WATER-0811',
        code: 'MIDC-WTR-200',
        name: 'Industrial Bulk Water Connection (200 KLD Supply)',
        dept: 'MIDC Engineering Division',
        officer: 'Executive Engineer (Water Supply)',
        law: 'MIDC Industrial Water Supply By-laws',
        status: 'pending',
        slaLabel: 'Starts with Phase 3',
        fee: '₹3,20,000',
        note: '200 KLD industrial supply line from Butibori Headworks pipeline.',
        docs: ['Water Balance Diagram', 'Zero Liquid Discharge Permeate Recycle Flow Sheet']
      }
    ]
  },
  {
    phaseId: 4,
    name: 'Phase 4: Commercial Commissioning & Subsidies',
    dept: 'MPCB • DISH • Directorate of Industries',
    status: 'pending',
    statutoryDays: '45 Days Statutory post-Erection',
    clearances: [
      {
        id: 'CLR-MPCB-CTO',
        code: 'MPCB-CTO-RED',
        name: 'Consent to Operate (CTO - Industrial Commissioning)',
        dept: 'MPCB Regional Office',
        officer: 'Regional Officer MPCB',
        law: 'Water Act 1974 & Air Act 1981',
        status: 'pending',
        slaLabel: 'Post Joint Inspection',
        fee: '₹2,40,000',
        note: 'Final site audit, emissions sampling test, and commercial operation license.',
        docs: ['Capital Investment Certificate', 'Joint Inspection Compliance Report']
      },
      {
        id: 'CLR-DISH-FORM4',
        code: 'DISH-LIC-F4',
        name: 'Factory Commercial License (Form 4)',
        dept: 'DISH Head Office',
        officer: 'Chief Inspector of Factories, Maharashtra',
        law: 'Factories Act 1948 Section 6',
        status: 'pending',
        slaLabel: 'Post Civil Erection',
        fee: '₹85,000',
        note: 'Official license to employ up to 150 workers with hazardous chemical processing operations.',
        docs: ['Form 2 Notice of Occupation', 'Appointed Factory Manager Declaration']
      },
      {
        id: 'CLR-PSI-2024',
        code: 'PSI-2024-D-PLUS',
        name: 'Maharashtra Package Scheme of Incentives (PSI 2024) Sanction',
        dept: 'Directorate of Industries, Maharashtra',
        officer: 'Joint Director of Industries (Incentives)',
        law: 'Maharashtra Industries, Investment & Services Policy 2025',
        status: 'pending',
        slaLabel: 'Eligible Post Commercial Date',
        fee: 'Nil (Statutory Scheme)',
        note: 'Group D+ Zone benefits: 60% Gross Capital Subsidy (₹51.00 Cr) + 10-year Electricity Duty Exemption.',
        docs: ['Audited Project Balance Sheet', 'Bank Commercial Sanction Letter', 'MSME / Large Unit Eligibility Cert']
      }
    ]
  }
];

export default function ApprovalNavigatorPage(props) {
  const navigate = useNavigate();
  const { activeProject } = useProject();

  const [selectedClearance, setSelectedClearance] = useState(STATUTORY_PHASES[1].clearances[0]); // MPCB CTE
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [zeroDefectOpen, setZeroDefectOpen] = useState(false);
  const [filterDept, setFilterDept] = useState('ALL');
  const [checklistGenOpen, setChecklistGenOpen] = useState(false);

  const handleOpenDetail = (clr) => {
    setSelectedClearance(clr);
    setDrawerOpen(true);
  };

  return (
    <AppShell breadcrumbs={['Project Roadmap', 'Approval Navigator']} portal="entrepreneur" {...props}>
      <PageContainer>
        <PageHero
          badge="MAITRI 2.0 • APPROVAL HIGHWAY & CRITICAL PATH"
          badgeIcon={GitBranch}
          title="Approval Navigator & Regulatory Highway"
          subtitle="Sequential and parallel approval roadmap for Maharashtra industrial units. Explicitly highlights parallel processing tracks that eliminate idle waiting and compress gestation by up to 45 days."
          actions={[
            {
              label: 'Checklist Generator',
              icon: ClipboardList,
              onClick: () => setChecklistGenOpen(true),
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
              label: 'Interconnected Pipeline',
              icon: Layers,
              onClick: () => navigate('/department-pipeline')
            }
          ]}
          metrics={[
            { label: 'COMPLETED', value: '5 Clearances', color: '#059669', sub: 'Phase 1 Fully Certified' },
            { label: 'ACTIVE PARALLEL', value: '3 Tracks', color: '#D97706', sub: 'MPCB + Fire + DISH' },
            { label: 'CRITICAL PATH', value: 'MPCB CTE', color: '#DC2626', sub: '4 Days to SLA Limit' },
            { label: 'TIME SAVED', value: '45 Days', color: '#B45309', sub: 'via Concurrent Scrutiny' }
          ]}
        />

        {/* PARALLEL PROCESSING ADVANTAGE CALLOUT */}
        <div
          style={{
            marginTop: '20px',
            marginBottom: '24px',
            padding: '14px 20px',
            backgroundColor: '#FFFBEB',
            border: '1px solid #FCD34D',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                backgroundColor: '#D97706',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <Zap size={20} />
            </div>
            <div>
              <strong style={{ fontSize: '13px', color: '#92400E' }}>
                Parallel Processing Advantage (Phase 2): 45 Days Compressed
              </strong>
              <p style={{ fontSize: '12px', color: '#78350F', margin: '2px 0 0 0' }}>
                Under MAITRI 2.0 regulations, <strong>MPCB Consent to Establish</strong>, <strong>Provisional Fire NOC</strong>, and <strong>DISH Factory Plan</strong> are evaluated concurrently rather than sequentially.
              </p>
            </div>
          </div>
          <button
            onClick={() => navigate('/dependency-graph')}
            className="btn btn-sm"
            style={{
              backgroundColor: '#D97706',
              color: '#FFFFFF',
              fontSize: '11px',
              padding: '6px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 2px 6px rgba(217, 119, 6, 0.3)'
            }}
          >
            <span>View Dependency Topology</span>
            <ArrowRight size={13} />
          </button>
        </div>

        {/* FILTER STRIP */}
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: 600, color: '#92400E' }}>Filter by Department:</span>
            {['ALL', 'MPCB', 'DISH', 'MIDC', 'MFES', 'MSEDCL'].map((dept) => (
              <button
                key={dept}
                onClick={() => setFilterDept(dept)}
                className="gov-utility-btn"
                style={{
                  backgroundColor: filterDept === dept ? '#D97706' : '#FFFFFF',
                  color: filterDept === dept ? '#FFFFFF' : '#57534E',
                  border: filterDept === dept ? '1px solid #D97706' : '1px solid #E7E5E4',
                  fontWeight: filterDept === dept ? 700 : 500
                }}
              >
                {dept}
              </button>
            ))}
          </div>

          <div style={{ fontSize: '12px', color: '#64748B' }}>
            Showing 4-Phase Statutory Sequence for <strong>{activeProject?.name || 'GreenChem Plant'}</strong>
          </div>
        </div>

        {/* 4-PHASE APPROVAL HIGHWAY */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          {STATUTORY_PHASES.map((phase) => {
            const filteredClearances = phase.clearances.filter(
              c => filterDept === 'ALL' || c.dept.includes(filterDept) || c.code.includes(filterDept)
            );

            if (filteredClearances.length === 0) return null;

            return (
              <div
                key={phase.phaseId}
                className="gov-card"
                style={{
                  borderTop: phase.status === 'completed'
                    ? '3px solid #059669'
                    : phase.status === 'active'
                    ? '3px solid #D97706'
                    : '3px solid #CBD5E1'
                }}
              >
                {/* Phase Header */}
                <div className="gov-card-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 800,
                        backgroundColor: '#D97706',
                        color: '#FFFFFF',
                        padding: '2px 8px',
                        borderRadius: '4px',
                        fontFamily: 'var(--font-mono)',
                        boxShadow: '0 1px 4px rgba(217, 119, 6, 0.3)'
                      }}
                    >
                      PHASE {phase.phaseId}
                    </span>
                    <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#92400E', margin: 0 }}>
                      {phase.name}
                    </h3>
                    {phase.isParallel && (
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 700,
                          backgroundColor: '#FFFBEB',
                          color: '#B45309',
                          border: '1px solid #FCD34D',
                          padding: '1px 8px',
                          borderRadius: '4px'
                        }}
                      >
                        PARALLEL CONCURRENT EVALUATION
                      </span>
                    )}
                  </div>

                  <span style={{ fontSize: '11px', color: '#78716C', fontFamily: 'var(--font-mono)' }}>
                    {phase.statutoryDays}
                  </span>
                </div>

                {/* Clearances Grid */}
                <div className="gov-card-body">
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
                      gap: '16px'
                    }}
                  >
                    {filteredClearances.map((clr) => {
                      const isDone = clr.status === 'completed';
                      const isQuery = clr.status === 'query';
                      const isReview = clr.status === 'review';

                      return (
                        <div
                          key={clr.id}
                          onClick={() => handleOpenDetail(clr)}
                          style={{
                            border: `1px solid ${isQuery ? '#FCD34D' : isReview ? '#CBD5E1' : isDone ? '#A7F3D0' : '#E2E8F0'}`,
                            backgroundColor: isQuery ? '#FFFDF8' : isDone ? '#F0FDF4' : '#FFFFFF',
                            borderRadius: '8px',
                            padding: '16px',
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            gap: '12px',
                            transition: 'all 150ms ease',
                            boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#D97706')}
                          onMouseLeave={(e) => (e.currentTarget.style.borderColor = isQuery ? '#FCD34D' : isDone ? '#A7F3D0' : '#E7E5E4')}
                        >
                          <div>
                            {/* Top Badges */}
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                              <span
                                style={{
                                  fontSize: '10px',
                                  fontWeight: 700,
                                  color: '#B45309',
                                  fontFamily: 'var(--font-mono)',
                                  backgroundColor: '#FFFBEB',
                                  border: '1px solid #FDE68A',
                                  padding: '2px 6px',
                                  borderRadius: '3px'
                                }}
                              >
                                {clr.code}
                              </span>
                              <StatusChip status={clr.status} size="sm" />
                            </div>

                            {/* Clearance Title */}
                            <h4 style={{ fontSize: '13px', fontWeight: 600, color: '#1C1917', margin: '0 0 6px 0', lineHeight: 1.4 }}>
                              {clr.name}
                            </h4>

                            <div style={{ fontSize: '11px', color: '#78716C', marginBottom: '8px' }}>
                              {clr.dept}
                            </div>

                            <div
                              style={{
                                backgroundColor: isQuery ? '#FEF2F2' : '#FAF9F6',
                                border: `1px solid ${isQuery ? '#FECACA' : '#E7E5E4'}`,
                                borderRadius: '5px',
                                padding: '6px 10px',
                                fontSize: '11px',
                                color: isQuery ? '#991B1B' : '#57534E',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px'
                              }}
                            >
                              {isQuery ? <AlertTriangle size={13} color="#DC2626" /> : <Clock size={13} />}
                              <span>{clr.slaLabel}</span>
                            </div>
                          </div>

                          {/* Footer Action */}
                          <div
                            style={{
                              borderTop: '1px solid #E7E5E4',
                              paddingTop: '10px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              fontSize: '11px'
                            }}
                          >
                            <span style={{ color: '#78716C' }}>Law: {clr.law.split('(')[0]}</span>
                            <span style={{ color: '#D97706', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '3px' }}>
                              <span>Dossier</span>
                              <ChevronRight size={13} />
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT DETAIL DRAWER */}
        {drawerOpen && selectedClearance && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(28, 18, 12, 0.6)',
              backdropFilter: 'blur(3px)',
              zIndex: 9999,
              display: 'flex',
              justifyContent: 'flex-end'
            }}
            onClick={() => setDrawerOpen(false)}
          >
            <div
              style={{
                width: '100%',
                maxWidth: '540px',
                backgroundColor: '#FFFFFF',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '-10px 0 30px rgba(67, 20, 7, 0.25)',
                overflowY: 'auto'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Drawer Header */}
              <div
                style={{
                  padding: '16px 20px',
                  background: 'linear-gradient(135deg, #B45309 0%, #D97706 100%)',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  boxShadow: '0 2px 8px rgba(180, 83, 9, 0.3)'
                }}
              >
                <div>
                  <span style={{ fontSize: '10px', color: '#D97706', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                    {selectedClearance.code}
                  </span>
                  <h3 style={{ fontSize: '15px', fontWeight: 700, margin: '2px 0 0 0', color: '#FFFFFF' }}>
                    {selectedClearance.name}
                  </h3>
                </div>
                <button
                  onClick={() => setDrawerOpen(false)}
                  style={{ background: 'transparent', border: 'none', color: '#CBD5E1', cursor: 'pointer' }}
                >
                  <X size={20} />
                </button>
              </div>

              {/* Drawer Content */}
              <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <StatusChip status={selectedClearance.status} size="md" />
                  <span className="rts-guarantee-chip">RTS 2015 SLA Guaranteed</span>
                </div>

                <div style={{ backgroundColor: '#FFFBEB', padding: '12px', borderRadius: '6px', border: '1px solid #FCD34D', fontSize: '12px' }}>
                  <strong style={{ display: 'block', color: '#92400E', marginBottom: '4px' }}>Statutory Scope & Notes:</strong>
                  <p style={{ margin: 0, color: '#78350F', lineHeight: 1.4 }}>{selectedClearance.note}</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #E7E5E4', paddingBottom: '6px' }}>
                    <span style={{ color: '#78716C' }}>Competent Authority:</span>
                    <strong style={{ color: '#1C1917' }}>{selectedClearance.dept}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #E7E5E4', paddingBottom: '6px' }}>
                    <span style={{ color: '#78716C' }}>Jurisdictional Officer:</span>
                    <strong style={{ color: '#1C1917' }}>{selectedClearance.officer}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #E7E5E4', paddingBottom: '6px' }}>
                    <span style={{ color: '#78716C' }}>Governing Legislation:</span>
                    <strong style={{ color: '#D97706' }}>{selectedClearance.law}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #E7E5E4', paddingBottom: '6px' }}>
                    <span style={{ color: '#78716C' }}>Statutory Fee:</span>
                    <strong style={{ color: '#1C1917' }}>{selectedClearance.fee}</strong>
                  </div>
                </div>

                {/* Mandatory Dossier Attachments */}
                <div>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: '#92400E', display: 'block', marginBottom: '8px' }}>
                    Verified Dossier Attachments ({selectedClearance.docs?.length || 0}):
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {selectedClearance.docs?.map((doc, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: '8px 10px',
                          backgroundColor: '#F8FAFC',
                          borderRadius: '6px',
                          border: '1px solid #E2E8F0',
                          fontSize: '11px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          color: '#334155'
                        }}
                      >
                        <FileCheck size={14} color="#059669" />
                        <span>{doc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '8px', paddingTop: '16px' }}>
                  {selectedClearance.status === 'query' && (
                    <button
                      onClick={() => {
                        setDrawerOpen(false);
                        setZeroDefectOpen(true);
                      }}
                      className="btn"
                      style={{
                        backgroundColor: '#D97706',
                        color: '#FFFFFF',
                        padding: '8px',
                        fontSize: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px'
                      }}
                    >
                      <Sparkles size={14} />
                      <span>Run Zero-Defect Audit & Resolve Query</span>
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setDrawerOpen(false);
                      navigate('/document-vault');
                    }}
                    className="btn btn-secondary"
                    style={{ fontSize: '12px', padding: '8px' }}
                  >
                    Open Document Vault
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ZERO DEFECT MODAL */}
        <ZeroDefectAuditModal isOpen={zeroDefectOpen} onClose={() => setZeroDefectOpen(false)} />

        {/* CHECKLIST GENERATOR MODAL */}
        {checklistGenOpen && (
          <ChecklistGeneratorModal onClose={() => setChecklistGenOpen(false)} />
        )}
      </PageContainer>
    </AppShell>
  );
}
