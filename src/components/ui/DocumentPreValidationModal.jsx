import React, { useState } from 'react';
import {
  X,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  RefreshCw,
  Check
} from 'lucide-react';
import { MOCK_DOCUMENT_PREVALIDATION } from '../../data/mockData';

export default function DocumentPreValidationModal({ isOpen, onClose }) {
  const [fixedItems, setFixedItems] = useState({});

  if (!isOpen) return null;

  const data = MOCK_DOCUMENT_PREVALIDATION;

  const handleFix = (id) => {
    setFixedItems((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        backgroundColor: 'rgba(15, 23, 42, 0.75)',
        backdropFilter: 'blur(8px)'
      }}
    >
      <div
        style={{
          backgroundColor: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-modal)',
          width: '100%',
          maxWidth: '850px',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 'var(--shadow-xl)',
          overflow: 'hidden'
        }}
      >
        {/* Modal Header */}
        <div style={{ padding: '20px', borderBottom: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ padding: '10px', borderRadius: '10px', backgroundColor: 'var(--color-ai-light)', border: '1px solid var(--color-ai-mid)', color: 'var(--color-ai)' }}>
              <Sparkles size={22} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h2 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--color-text-primary)', margin: 0 }}>
                  AI Document Pre-Validation Engine
                </h2>
                <span style={{ fontSize: '11px', backgroundColor: 'var(--color-success-light)', color: 'var(--color-success)', border: '1px solid var(--color-success-mid)', fontWeight: 600, padding: '2px 8px', borderRadius: '12px' }}>
                  OCR Active
                </span>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', margin: '2px 0 0' }}>
                Cross-document contradiction analysis across DPR, MPCB Form-1 & Land Deed
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{ padding: '6px', background: 'none', border: 'none', color: 'var(--color-text-tertiary)', cursor: 'pointer', borderRadius: '6px' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Scan Summary Ribbon */}
        <div style={{ backgroundColor: 'var(--color-surface-2)', padding: '12px 20px', borderBottom: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <div>
              <span style={{ color: 'var(--color-text-tertiary)', display: 'block', fontSize: '11px' }}>Documents Scanned:</span>
              <span style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>{data.scannedCount} Dossiers</span>
            </div>
            <div>
              <span style={{ color: 'var(--color-text-tertiary)', display: 'block', fontSize: '11px' }}>Passed Auto-Checks:</span>
              <span style={{ fontWeight: 700, color: 'var(--color-success)' }}>{data.passedChecks} Attributes</span>
            </div>
            <div>
              <span style={{ color: 'var(--color-text-tertiary)', display: 'block', fontSize: '11px' }}>Discrepancies Flagged:</span>
              <span style={{ fontWeight: 700, color: 'var(--color-danger)' }}>{data.discrepancyCount} Contradictions</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: 'var(--color-ai-light)', border: '1px solid var(--color-ai-mid)', padding: '6px 12px', borderRadius: '8px', color: 'var(--color-ai)', fontWeight: 600 }}>
            <CheckCircle2 size={16} />
            <span>Accuracy: {data.confidenceScore}%</span>
          </div>
        </div>

        {/* Body Content */}
        <div style={{ padding: '20px', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0 }}>
            Detected Cross-Document Discrepancies ({data.discrepancyCount})
          </h3>

          {data.discrepancies.map((item) => {
            const isFixed = fixedItems[item.id];
            return (
              <div
                key={item.id}
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  border: isFixed ? '1px solid var(--color-success-mid)' : item.severity === 'high' ? '1px solid var(--color-danger-mid)' : '1px solid var(--color-warning-mid)',
                  backgroundColor: isFixed ? 'var(--color-success-light)' : item.severity === 'high' ? 'var(--color-danger-light)' : 'var(--color-warning-light)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <AlertTriangle size={18} color={isFixed ? 'var(--color-success)' : item.severity === 'high' ? 'var(--color-danger)' : 'var(--color-warning)'} />
                    <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-text-primary)', margin: 0 }}>{item.field}</h4>
                    <span style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', padding: '2px 6px', borderRadius: '4px', backgroundColor: isFixed ? 'var(--color-success-mid)' : item.severity === 'high' ? 'var(--color-danger-mid)' : 'var(--color-warning-mid)', color: 'var(--color-text-primary)' }}>
                      {isFixed ? 'Resolved' : `${item.severity} Severity`}
                    </span>
                  </div>

                  {!isFixed ? (
                    <button
                      onClick={() => handleFix(item.id)}
                      className="btn btn-primary btn-sm"
                      style={{ fontSize: '11px', padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '4px' }}
                    >
                      <RefreshCw size={12} />
                      <span>Auto-Sync Values</span>
                    </button>
                  ) : (
                    <span style={{ fontSize: '12px', color: 'var(--color-success)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Check size={14} /> Values Synchronized
                    </span>
                  )}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '10px' }}>
                  <div style={{ backgroundColor: 'var(--color-surface)', padding: '10px', borderRadius: '8px', border: '1px solid var(--color-border)', fontSize: '12px' }}>
                    <span style={{ color: 'var(--color-text-tertiary)', display: 'block', marginBottom: 4 }}>{item.documentA.name}</span>
                    <span style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>{item.documentA.value}</span>
                  </div>
                  <div style={{ backgroundColor: 'var(--color-surface)', padding: '10px', borderRadius: '8px', border: '1px solid var(--color-border)', fontSize: '12px' }}>
                    <span style={{ color: 'var(--color-text-tertiary)', display: 'block', marginBottom: 4 }}>{item.documentB.name}</span>
                    <span style={{ fontWeight: 700, color: isFixed ? 'var(--color-success)' : 'var(--color-danger)' }}>
                      {isFixed ? item.documentA.value : item.documentB.value}
                    </span>
                  </div>
                </div>

                <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', backgroundColor: 'rgba(255,255,255,0.6)', padding: '8px 10px', borderRadius: '6px' }}>
                  <strong>Impact: </strong>{item.impact}
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Footer */}
        <div style={{ padding: '16px 20px', borderTop: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>
            Pre-validating ensures 0 queries & 40% faster scrutiny clearance.
          </span>
          <button onClick={onClose} className="btn btn-primary" style={{ fontSize: '13px', padding: '8px 18px' }}>
            Apply Fixes & Ready for Submission
          </button>
        </div>
      </div>
    </div>
  );
}
