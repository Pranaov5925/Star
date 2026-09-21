import React, { useState } from 'react';
import {
  SlidersHorizontal,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Clock,
  Zap,
  TrendingUp,
  ShieldAlert,
  ArrowRight,
  GitBranch,
  Building2,
  Layers,
  Sparkles
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHero from '../../components/layout/PageHero';
import { useProject } from '../../context/ProjectContext';

const SIMULATION_SCENARIOS = {
  'surface-treatment': {
    title: 'Add Surface Treatment (Zinc Phosphating & Electro-Deposition)',
    desc: 'Introduce chemical electro-plating and phosphating bath lines requiring effluent treatment.',
    inputs: [
      { label: 'Pollution Category', current: 'Orange Category', proposed: 'Red Category (Schedule I)', changed: true },
      { label: 'Industrial Effluent', current: '15 KLD', proposed: '45 KLD (+200%)', changed: true },
      { label: 'Hazardous Waste', current: '1.2 T/year (Paint sludge)', proposed: '6.8 T/year (Spent acid & bath residue)', changed: true },
      { label: 'Investment Capital', current: '₹42.50 Cr', proposed: '₹48.00 Cr (+₹5.5 Cr for ETP/ZLD)', changed: true }
    ],
    impactSummary: {
      newApprovals: 2,
      modifiedApprovals: 3,
      slaImpactDays: '+35 Days',
      feeDifference: '+₹2,40,000'
    },
    approvalsAffected: [
      {
        name: 'MPCB Consent to Establish (CTE)',
        authority: 'Maharashtra Pollution Control Board',
        impact: 'High',
        action: 'Reclassification from Orange to Red Category requires Regional Officer scrutiny + Public Notice exemption verification.',
        delay: '+21 Days'
      },
      {
        name: 'Hazardous Waste Authorization (Form 1)',
        authority: 'MPCB Hazardous Waste Cell',
        impact: 'Critical (New)',
        action: 'Mandatory registration with Common Hazardous Waste Treatment, Storage & Disposal Facility (CHWTSDF Ranjangaon).',
        delay: '+14 Days'
      },
      {
        name: 'DISH Chemical Process Plan Sanction',
        authority: 'Directorate of Industrial Safety & Health',
        impact: 'Medium',
        action: 'Chemical storage MSDS safety audit and emergency eyewash shower layout certification.',
        delay: '+7 Days'
      }
    ]
  },
  'power-expansion': {
    title: 'Substation Load Escalation (750 kVA to 2,000 kVA)',
    desc: 'Upscale connected load to support 3 high-tonnage automated hydraulic stamping presses.',
    inputs: [
      { label: 'Connected Power Load', current: '750 kVA (11kV feeder)', proposed: '2,000 kVA (Dedicated 33kV bay)', changed: true },
      { label: 'Substation Land Footprint', current: '120 sq.m internal', proposed: '450 sq.m yard space', changed: true },
      { label: 'Peak Demand Security Deposit', current: '₹18 Lakhs', proposed: '₹48 Lakhs', changed: true }
    ],
    impactSummary: {
      newApprovals: 1,
      modifiedApprovals: 2,
      slaImpactDays: '+25 Days',
      feeDifference: '+₹1,85,000'
    },
    approvalsAffected: [
      {
        name: 'MSEDCL 33kV Dedicated Express Feeder Sanction',
        authority: 'Maharashtra State Electricity Distribution Co.',
        impact: 'High',
        action: 'Feasibility survey by Superintending Engineer; Right-of-Way (RoW) clearance for overhead corridor.',
        delay: '+20 Days'
      },
      {
        name: 'Electrical Inspectorate Safety Certificate (Form A)',
        authority: 'Chief Electrical Inspector to Govt. (Industries Dept)',
        impact: 'Medium',
        action: 'HT transformer insulation resistance and earth pit grid resistance (<1 ohm) test audit.',
        delay: '+5 Days'
      }
    ]
  }
};

export default function ChangeImpactPage(props) {
  const { currentProject } = useProject();
  const [selectedKey, setSelectedKey] = useState('surface-treatment');
  const [isSimulating, setIsSimulating] = useState(false);
  const [hasSimulated, setHasSimulated] = useState(false);
  const [applied, setApplied] = useState(false);

  const scenario = SIMULATION_SCENARIOS[selectedKey];

  const runSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
      setHasSimulated(true);
      setApplied(false);
    }, 450);
  };

  const resetSimulation = () => {
    setHasSimulated(false);
    setApplied(false);
  };

  return (
    <AppShell {...props}>
      <PageContainer>
        <PageHero
          badge="UDYAMSETU • AI Change-Impact Engine"
          badgeIcon={Sparkles}
          title="Change Impact Simulator"
          subtitle="Explore regulatory and statutory ripple effects before altering project design parameters. Predicts approval reclassifications, additional fees, and SLA timeline shifts deterministically."
        />

        {applied && (
          <div
            style={{
              marginBottom: '20px',
              padding: '12px 18px',
              backgroundColor: '#ECFDF5',
              border: '1px solid #A7F3D0',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              color: '#065F46',
              fontSize: '13px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle2 size={18} color="#059669" />
              <span>
                <strong>Simulation Baseline Committed:</strong> GreenChem Project Fact model updated with revised Red Category ZLD parameters.
              </span>
            </div>
            <span style={{ fontSize: '11px', color: '#047857', fontWeight: 600 }}>SYNCED WITH UDYAMSETU CORE</span>
          </div>
        )}

        {/* Top Scenario Selector Card */}
        <div className="gov-card gov-card-saffron" style={{ marginBottom: '24px' }}>
          <div className="gov-card-header">
            <div className="gov-card-title">
              <SlidersHorizontal size={16} color="#D97706" />
              <span>Select "What-If" Regulatory Scenario</span>
            </div>
            <span style={{ fontSize: '12px', color: '#64748B' }}>Active Unit: {currentProject?.name || 'GreenChem Plant'}</span>
          </div>

          <div className="gov-card-body">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {Object.entries(SIMULATION_SCENARIOS).map(([key, item]) => {
                const isSelected = selectedKey === key;
                return (
                  <div
                    key={key}
                    onClick={() => {
                      setSelectedKey(key);
                      setHasSimulated(false);
                      setApplied(false);
                    }}
                    style={{
                      border: `2px solid ${isSelected ? '#D97706' : '#E2E8F0'}`,
                      backgroundColor: isSelected ? '#FFFBEB' : '#FFFFFF',
                      borderRadius: '8px',
                      padding: '16px',
                      cursor: 'pointer',
                      transition: 'all 150ms ease'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                      <strong style={{ fontSize: '13px', color: isSelected ? '#92400E' : '#0F172A' }}>
                        {item.title}
                      </strong>
                      <input type="radio" checked={isSelected} readOnly />
                    </div>
                    <p style={{ fontSize: '12px', color: '#64748B', margin: 0 }}>
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button onClick={resetSimulation} className="btn btn-secondary btn-sm" disabled={!hasSimulated}>
                <RotateCcw size={13} style={{ marginRight: '4px' }} />
                <span>Reset</span>
              </button>
              <button
                onClick={runSimulation}
                className="btn btn-sm"
                style={{
                  backgroundColor: '#0A2540',
                  color: '#FFF',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <Play size={13} fill="#FFF" />
                <span>{isSimulating ? 'Evaluating Rules...' : 'Simulate Regulatory Ripple Effect'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Simulation Results Area */}
        {hasSimulated && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Impact Metric Strip */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
              <div className="gov-card" style={{ padding: '16px' }}>
                <span style={{ fontSize: '11px', color: '#64748B', textTransform: 'uppercase' }}>New Statutory Clearances</span>
                <strong style={{ display: 'block', fontSize: '24px', color: '#DC2626', marginTop: '4px' }}>
                  +{scenario.impactSummary.newApprovals}
                </strong>
                <span style={{ fontSize: '11px', color: '#64748B' }}>Requires fresh applications</span>
              </div>

              <div className="gov-card" style={{ padding: '16px' }}>
                <span style={{ fontSize: '11px', color: '#64748B', textTransform: 'uppercase' }}>Modified Approvals</span>
                <strong style={{ display: 'block', fontSize: '24px', color: '#D97706', marginTop: '4px' }}>
                  {scenario.impactSummary.modifiedApprovals} Clearances
                </strong>
                <span style={{ fontSize: '11px', color: '#64748B' }}>Dossier amendment needed</span>
              </div>

              <div className="gov-card" style={{ padding: '16px' }}>
                <span style={{ fontSize: '11px', color: '#64748B', textTransform: 'uppercase' }}>SLA Critical Path Shift</span>
                <strong style={{ display: 'block', fontSize: '24px', color: '#B45309', marginTop: '4px' }}>
                  {scenario.impactSummary.slaImpactDays}
                </strong>
                <span style={{ fontSize: '11px', color: '#64748B' }}>RTS statutory timeline extension</span>
              </div>

              <div className="gov-card" style={{ padding: '16px' }}>
                <span style={{ fontSize: '11px', color: '#64748B', textTransform: 'uppercase' }}>Additional Statutory Fees</span>
                <strong style={{ display: 'block', fontSize: '24px', color: '#0A2540', marginTop: '4px' }}>
                  {scenario.impactSummary.feeDifference}
                </strong>
                <span style={{ fontSize: '11px', color: '#64748B' }}>Computed via MPCB/MSEDCL tariffs</span>
              </div>
            </div>

            {/* Detailed Changes & Affected Approvals */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '20px' }}>
              {/* Left: Input Fact Modifications */}
              <div className="gov-card">
                <div className="gov-card-header">
                  <span className="gov-card-title">Parameter Shifts</span>
                </div>
                <div className="gov-card-body" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {scenario.inputs.map((inp, idx) => (
                    <div key={idx} style={{ padding: '10px', backgroundColor: '#F8FAFC', borderRadius: '6px', border: '1px solid #E2E8F0' }}>
                      <span style={{ fontSize: '11px', color: '#64748B', display: 'block' }}>{inp.label}</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px', fontSize: '12px' }}>
                        <span style={{ color: '#64748B', textDecoration: 'line-through' }}>{inp.current}</span>
                        <ArrowRight size={12} color="#D97706" />
                        <strong style={{ color: '#0F172A' }}>{inp.proposed}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Approvals Affected List */}
              <div className="gov-card">
                <div className="gov-card-header">
                  <span className="gov-card-title">Statutory Regulatory Cascades</span>
                  <button
                    onClick={() => setApplied(true)}
                    className="btn btn-sm"
                    style={{ backgroundColor: '#059669', color: '#FFF', fontSize: '11px', padding: '4px 12px' }}
                  >
                    Commit & Update Project Master Profile
                  </button>
                </div>
                <div className="gov-card-body" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {scenario.approvalsAffected.map((app, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: '12px',
                        border: '1px solid #E2E8F0',
                        borderRadius: '6px',
                        backgroundColor: '#FFFFFF',
                        borderLeft: '4px solid #DC2626'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <strong style={{ fontSize: '13px', color: '#0A2540' }}>{app.name}</strong>
                        <span style={{ fontSize: '11px', color: '#DC2626', fontWeight: 600 }}>{app.delay}</span>
                      </div>
                      <span style={{ fontSize: '11px', color: '#64748B', display: 'block', margin: '2px 0 6px' }}>
                        {app.authority}
                      </span>
                      <p style={{ fontSize: '12px', color: '#334155', margin: 0, backgroundColor: '#F8FAFC', padding: '6px 8px', borderRadius: '4px' }}>
                        <strong>Rule Trigger: </strong>{app.action}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </PageContainer>
    </AppShell>
  );
}
