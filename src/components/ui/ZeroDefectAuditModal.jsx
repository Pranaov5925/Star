import React, { useState } from 'react';
import {
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  X,
  FileText,
  Sparkles,
  ArrowRight,
  RefreshCw,
  Layers,
  Database
} from 'lucide-react';

export default function ZeroDefectAuditModal({ isOpen, onClose, onApplyFix }) {
  const [isAuditing, setIsAuditing] = useState(false);
  const [fixedItems, setFixedItems] = useState({});

  if (!isOpen) return null;

  const discrepancies = [
    {
      id: 'disc-1',
      title: 'Plot Boundary & Built-Up Area Mismatch',
      deptA: 'MIDC Chakan Lease Deed #LD-8491',
      valA: '12,500 sq. meters',
      deptB: 'MPCB Form 1 (CTE) Draft Annexure',
      valB: '14,000 sq. meters (+12% Discrepancy)',
      impact: 'Statutory rejection query at MPCB Sub-Regional Officer desk (adds 21 days delay)',
      recommendation: 'Reconcile draft application with official MIDC Cadastral Survey (12,500 sq.m).'
    },
    {
      id: 'disc-2',
      title: 'Connected Power Load Inconsistency',
      deptA: 'MSEDCL Sanction Letter #MS-771',
      valA: '750 kVA Connected Load',
      deptB: 'DISH Factory Plan Equipment Schedule',
      valB: '920 kVA Peak Requirement',
      impact: 'DISH Inspection Clause 4.2 violation: Under-rated transformer safety penalty',
      recommendation: 'Auto-generate MSEDCL 200 kVA load enhancement supplement draft.'
    },
    {
      id: 'disc-3',
      title: 'Missing Mandatory Red-Category Annexure IV-C',
      deptA: 'Water Act 1974 Sec 25 Compliance Rule',
      valA: 'Mandatory Zero Liquid Discharge (ZLD) RO Permeate Flow Diagram',
      deptB: 'Document Vault Status',
      valB: 'Not Attached (Pending Upload)',
      impact: 'Incomplete scrutiny objection leading to SLA clock stoppage',
      recommendation: 'Link verified P&ID Mass Balance schematic from Master Vault.'
    }
  ];

  const handleFix = (id) => {
    setFixedItems(prev => ({ ...prev, [id]: true }));
    if (onApplyFix) onApplyFix(id);
  };

  const handleRunAudit = () => {
    setIsAuditing(true);
    setTimeout(() => {
      setIsAuditing(false);
    }, 600);
  };

  const totalFixed = Object.keys(fixedItems).length;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(10, 25, 47, 0.65)',
        backdropFilter: 'blur(4px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
    >
      <div
        className="gov-card"
        style={{
          width: '100%',
          maxWidth: '780px',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
          borderTop: '4px solid #D97706'
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '16px 20px',
            backgroundColor: '#0A2540',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                backgroundColor: 'rgba(217, 119, 6, 0.2)',
                border: '1px solid #D97706',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Sparkles size={18} color="#F59E0B" />
            </div>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 700, margin: 0, color: '#FFFFFF' }}>
                Zero-Defect Pre-Submission AI Scrutinizer
              </h3>
              <span style={{ fontSize: '11px', color: '#CBD5E1' }}>
                Cross-Department Consistency & Statutory Verification (MAITRI 2.0 Core)
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#94A3B8',
              cursor: 'pointer',
              padding: '4px'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Banner */}
        <div
          style={{
            padding: '12px 20px',
            backgroundColor: '#FFFBEB',
            borderBottom: '1px solid #FDE68A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#92400E' }}>
            <AlertTriangle size={16} />
            <span>
              <strong>3 Statutory Discrepancies Detected:</strong> Submitting now will trigger rejection queries and freeze your 45-day RTS clock.
            </span>
          </div>
          <button
            onClick={handleRunAudit}
            className="gov-utility-btn"
            style={{ backgroundColor: '#D97706', color: '#FFF', border: 'none', padding: '4px 10px' }}
          >
            {isAuditing ? 'Auditing...' : 'Re-Run AI Scrutiny'}
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '20px', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {discrepancies.map((d) => {
            const isFixed = fixedItems[d.id];
            return (
              <div
                key={d.id}
                style={{
                  border: `1px solid ${isFixed ? '#A7F3D0' : '#FECACA'}`,
                  backgroundColor: isFixed ? '#F0FDF4' : '#FFFFFF',
                  borderRadius: '8px',
                  padding: '14px',
                  transition: 'all 200ms ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {isFixed ? (
                      <CheckCircle2 size={18} color="#059669" />
                    ) : (
                      <AlertTriangle size={18} color="#DC2626" />
                    )}
                    <strong style={{ fontSize: '13px', color: isFixed ? '#059669' : '#0F172A' }}>
                      {d.title}
                    </strong>
                  </div>
                  {isFixed ? (
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        color: '#059669',
                        backgroundColor: '#DCFCE7',
                        padding: '2px 8px',
                        borderRadius: '4px'
                      }}
                    >
                      RECONCILED
                    </span>
                  ) : (
                    <button
                      onClick={() => handleFix(d.id)}
                      className="btn btn-sm"
                      style={{
                        backgroundColor: '#0A2540',
                        color: '#FFFFFF',
                        fontSize: '11px',
                        padding: '4px 10px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px'
                      }}
                    >
                      <Sparkles size={12} color="#F59E0B" />
                      <span>Auto-Fix</span>
                    </button>
                  )}
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '10px',
                    backgroundColor: isFixed ? '#FFFFFF' : '#F8FAFC',
                    padding: '8px 10px',
                    borderRadius: '6px',
                    fontSize: '11px',
                    marginBottom: '8px',
                    border: '1px solid #E2E8F0'
                  }}
                >
                  <div>
                    <span style={{ color: '#64748B', display: 'block' }}>Verified Source ({d.deptA}):</span>
                    <strong style={{ color: '#059669' }}>{d.valA}</strong>
                  </div>
                  <div>
                    <span style={{ color: '#64748B', display: 'block' }}>Form Submission Draft ({d.deptB}):</span>
                    <strong style={{ color: isFixed ? '#059669' : '#DC2626' }}>
                      {isFixed ? d.valA : d.valB}
                    </strong>
                  </div>
                </div>

                <div style={{ fontSize: '11px', color: '#475569' }}>
                  <span style={{ fontWeight: 600, color: '#0A2540' }}>Regulatory Impact: </span>
                  <span>{d.impact}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div
          style={{
            padding: '14px 20px',
            backgroundColor: '#FAFBFD',
            borderTop: '1px solid #E2E8F0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ fontSize: '12px', color: '#475569' }}>
            Reconciled: <strong>{totalFixed} of 3</strong> items
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={onClose}
              className="btn btn-secondary"
              style={{ fontSize: '12px', padding: '6px 14px' }}
            >
              Close
            </button>
            <button
              onClick={() => {
                setFixedItems({ 'disc-1': true, 'disc-2': true, 'disc-3': true });
                setTimeout(onClose, 400);
              }}
              className="btn"
              style={{
                backgroundColor: '#059669',
                color: '#FFF',
                fontSize: '12px',
                padding: '6px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <CheckCircle2 size={14} />
              <span>Reconcile All & Certify Zero-Defect</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
