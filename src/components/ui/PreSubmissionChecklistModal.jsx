import React, { useState } from 'react';
import {
  ClipboardCheck,
  CheckCircle2,
  AlertTriangle,
  FileCheck,
  ShieldCheck,
  Award,
  Sparkles,
  X,
  UploadCloud,
  FileText,
  Building2,
  Scale,
  RefreshCw,
  ExternalLink,
  ArrowRight
} from 'lucide-react';

const PRE_AUDIT_RULES = [
  {
    id: 'pa-1',
    dept: 'MPCB',
    rule: 'Water Act 1974 — Section 25 (Zero Liquid Discharge)',
    mandate: 'Zero Liquid Discharge (ZLD) Mass Balance & RO Permeate Recovery ≥ 85%',
    status: 'warning',
    finding: 'RO Permeate mass balance calculation in draft P&ID indicates 87.5% recovery. Statutory query likely under Red Category rules if MEE condensate balance is omitted.',
    docRef: 'P&ID_MassBalance_Draft_v1.pdf',
    remedy: 'Attach revised MEE steam balance schematic or specify 90% recovery guarantee.'
  },
  {
    id: 'pa-2',
    dept: 'MPCB',
    rule: 'Air Act 1981 — Section 21 (Air Pollution Control)',
    mandate: 'Minimum stack chimney height formula H = 14 × (SO₂ Q)^0.3 & Bag Filter APC',
    status: 'compliant',
    finding: 'Stack height verified at 32m (minimum mandated: 30m). Multi-cyclone efficiency specified at 99.2%. Fully compliant with CPCB/MPCB norms.',
    docRef: 'Air_Dispersion_Modeling_Report.pdf',
    remedy: null
  },
  {
    id: 'pa-3',
    dept: 'MPCB',
    rule: 'Hazardous Waste Rules 2016 — Rule 6 & Schedule I',
    mandate: 'Secondary containment dyke capacity ≥ 110% of largest storage tank & CHWTSDF authorization',
    status: 'compliant',
    finding: 'Secondary dyke volume verified at 115%. Valid MEPL Ranjangaon CHWTSDF disposal membership certificate #991 linked from Document Vault.',
    docRef: 'MEPL_CHWTSDF_Receipt_991.pdf',
    remedy: null
  },
  {
    id: 'pa-4',
    dept: 'DISH',
    rule: 'Maharashtra Factories Rules 1963 — Rule 4(1)',
    mandate: 'Continuous 6.00-meter peripheral clear driveway for 50-tonne ladder fire tenders',
    status: 'compliant',
    finding: 'Peripheral setback verified from architectural blueprint #DISH-A01: East 6.2m, North 7.1m, South 6.5m, West 6.0m. Meets Rule 4(1).',
    docRef: 'Factory_Building_Blueprint_DISH_A01.pdf',
    remedy: null
  },
  {
    id: 'pa-5',
    dept: 'DISH',
    rule: 'Maharashtra Factories Rules 1963 — Rule 3-A',
    mandate: 'Chartered Structural Engineer Stability Certificate & Soil Bearing Capacity Report',
    status: 'compliant',
    finding: 'Structural stability certificate stamped by Chartered Engineer (Reg #CE-MH-8419). Safe bearing capacity verified at 240 kN/m².',
    docRef: 'Structural_Stability_Certificate_2026.pdf',
    remedy: null
  },
  {
    id: 'pa-6',
    dept: 'MFES',
    rule: 'Maharashtra Fire Prevention & Life Safety Measures Act 2006',
    mandate: '100,000 Liters Underground Static Fire Water Tank & Ring Main Hydrant System',
    status: 'compliant',
    finding: 'Underground static water reservoir specified at 120,000L. Diesel-driven standby fire pump rated at 2,850 LPM @ 7 bar.',
    docRef: 'Fire_Hydrant_Layout_Plan.pdf',
    remedy: null
  }
];

export default function PreSubmissionChecklistModal({
  isOpen,
  onClose,
  targetApproval = 'MPCB Consent to Establish (CTE - Red Category)',
  onProceedToSubmit
}) {
  const [items, setItems] = useState(PRE_AUDIT_RULES);
  const [fixedItems, setFixedItems] = useState({});
  const [resolvingId, setResolvingId] = useState(null);

  if (!isOpen) return null;

  const handleQuickFix = (id) => {
    setResolvingId(id);
    setTimeout(() => {
      setFixedItems(prev => ({ ...prev, [id]: true }));
      setItems(prev =>
        prev.map(item =>
          item.id === id
            ? {
                ...item,
                status: 'compliant',
                finding: 'Auto-verified with revised P&ID v2.0 (Mass balance recovery updated to 91.2% with MEE condensate loop). Ready for 0-query approval!',
                remedy: null
              }
            : item
        )
      );
      setResolvingId(null);
    }, 600);
  };

  const compliantCount = items.filter(i => i.status === 'compliant').length;
  const totalCount = items.length;
  const scorePercent = Math.round((compliantCount / totalCount) * 100);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(10, 37, 64, 0.65)',
        backdropFilter: 'blur(6px)',
        zIndex: 500,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '860px',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 50px -12px rgba(10, 37, 64, 0.35)',
          border: '1px solid #CBD5E1',
          overflow: 'hidden'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div
          style={{
            padding: '18px 24px',
            backgroundColor: '#0F2E5C',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '2px solid #D97706'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: '8px',
                backgroundColor: 'rgba(217, 119, 6, 0.2)',
                border: '1px solid #F59E0B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <ClipboardCheck size={20} color="#F59E0B" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 700, margin: 0, color: '#FFFFFF' }}>
                  Pre-Submission Statutory Readiness Self-Audit
                </h3>
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: '4px',
                    backgroundColor: '#D97706',
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-mono)'
                  }}
                >
                  RTS 2015 PRE-CHECK
                </span>
              </div>
              <p style={{ fontSize: '11px', color: '#CBD5E1', margin: '2px 0 0 0' }}>
                Maharashtra Single Window AI Pre-Screening • Auditing against MPCB, DISH & Fire Rules before Desk Submission
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: '#CBD5E1',
              cursor: 'pointer',
              padding: '4px',
              borderRadius: '6px'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Readiness Score Card Banner */}
        <div
          style={{
            padding: '16px 24px',
            backgroundColor: scorePercent === 100 ? '#F0FDF4' : '#FFFBEB',
            borderBottom: '1px solid #E2E8F0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            flexWrap: 'wrap'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: '50%',
                backgroundColor: scorePercent === 100 ? '#16A34A' : '#D97706',
                color: '#FFFFFF',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '15px',
                fontFamily: 'var(--font-mono)',
                boxShadow: scorePercent === 100 ? '0 4px 12px rgba(22, 163, 74, 0.3)' : '0 4px 12px rgba(217, 119, 6, 0.3)'
              }}
            >
              <span>{scorePercent}%</span>
            </div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: scorePercent === 100 ? '#166534' : '#92400E' }}>
                {scorePercent === 100 ? '100% Zero-Defect Ready — Zero Desk Queries Expected!' : `${compliantCount} of ${totalCount} Statutory Rules Satisfied`}
              </div>
              <div style={{ fontSize: '11px', color: scorePercent === 100 ? '#15803D' : '#78350F', marginTop: 2 }}>
                {scorePercent === 100
                  ? 'All statutory criteria strictly comply with Water Act, Air Act, and Maharashtra Factory Rules.'
                  : '1 advisory deficit detected. Resolve it now with 1-click AI auto-balance to prevent officer query pauses under RTS Act.'}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
              Target Mandate:
            </span>
            <span style={{ fontSize: '11px', fontWeight: 700, color: '#0F2E5C', backgroundColor: '#FFFFFF', padding: '4px 10px', borderRadius: '6px', border: '1px solid #CBD5E1' }}>
              {targetApproval}
            </span>
          </div>
        </div>

        {/* Checklist Rule Items List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {items.map((rule, idx) => {
            const isCompliant = rule.status === 'compliant';
            return (
              <div
                key={rule.id}
                style={{
                  border: isCompliant ? '1px solid #BBF7D0' : '1px solid #FCD34D',
                  borderRadius: '10px',
                  backgroundColor: isCompliant ? '#FFFFFF' : '#FFFDF5',
                  padding: '14px 16px',
                  borderLeft: isCompliant ? '4px solid #16A34A' : '4px solid #D97706',
                  transition: 'all 150ms ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 700,
                          padding: '1px 6px',
                          borderRadius: '4px',
                          backgroundColor: '#0F2E5C',
                          color: '#FFFFFF',
                          fontFamily: 'var(--font-mono)'
                        }}
                      >
                        {rule.dept}
                      </span>
                      <span style={{ fontSize: '12px', fontWeight: 700, color: '#0F2E5C' }}>
                        {idx + 1}. {rule.rule}
                      </span>
                    </div>

                    <div style={{ fontSize: '12px', color: '#334155', fontWeight: 600, marginTop: '4px' }}>
                      Mandate: {rule.mandate}
                    </div>

                    <p style={{ fontSize: '11px', color: isCompliant ? '#15803D' : '#92400E', margin: '6px 0 0 0', lineHeight: 1.45 }}>
                      <strong>AI Pre-Audit Finding: </strong>
                      {rule.finding}
                    </p>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '8px', fontSize: '10px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <FileText size={12} color="#0F2E5C" />
                        <span>Source: {rule.docRef}</span>
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                    <span
                      style={{
                        fontSize: '10px',
                        fontWeight: 700,
                        padding: '2px 8px',
                        borderRadius: '4px',
                        backgroundColor: isCompliant ? '#DCFCE7' : '#FEF3C7',
                        color: isCompliant ? '#15803D' : '#B45309',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      {isCompliant ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />}
                      <span>{isCompliant ? 'COMPLIANT' : 'DEFICIT FLAGGED'}</span>
                    </span>

                    {!isCompliant && (
                      <button
                        onClick={() => handleQuickFix(rule.id)}
                        disabled={resolvingId === rule.id}
                        className="btn btn-sm"
                        style={{
                          backgroundColor: '#D97706',
                          color: '#FFFFFF',
                          fontSize: '11px',
                          padding: '4px 10px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          boxShadow: '0 2px 6px rgba(217, 119, 6, 0.3)'
                        }}
                        title="Auto-remedy deficit with verified revised calculation"
                      >
                        {resolvingId === rule.id ? (
                          <>
                            <RefreshCw size={11} className="spin" />
                            <span>Remediating...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles size={11} />
                            <span>Auto-Fix with P&ID v2.0</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Footer Actions */}
        <div
          style={{
            padding: '14px 24px',
            backgroundColor: '#F8FAFC',
            borderTop: '1px solid #E2E8F0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px'
          }}
        >
          <div style={{ fontSize: '11px', color: '#64748B' }}>
            Under Maharashtra RTS Act 2015, zero-defect submissions are protected from statutory scrutiny clock resets.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              onClick={onClose}
              className="btn btn-secondary btn-sm"
              style={{ fontSize: '12px', padding: '6px 14px' }}
            >
              Close
            </button>

            <button
              onClick={() => {
                if (onProceedToSubmit) onProceedToSubmit();
                onClose();
              }}
              className="btn btn-primary btn-sm"
              style={{
                backgroundColor: '#0F2E5C',
                color: '#FFFFFF',
                fontSize: '12px',
                padding: '6px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontWeight: 700
              }}
            >
              <span>{scorePercent === 100 ? 'Submit With Pre-Screen Clearance' : 'Proceed with Filing'}</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
