import React, { useState } from 'react';
import { X, AlertCircle, UploadCloud, CheckCircle2, ArrowRight } from 'lucide-react';

export default function QueryActionModal({ isOpen, onClose, mode = 'officer', item, onComplete }) {
  const [queryText, setQueryText] = useState('');
  const [fileUploaded, setFileUploaded] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onComplete) {
      onComplete({
        mode,
        queryText: queryText || 'Clarification required on mass balance sheet',
        fileUploaded
      });
    }
    onClose();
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
          maxWidth: '560px',
          padding: '24px',
          boxShadow: 'var(--shadow-xl)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                padding: '8px',
                borderRadius: '10px',
                backgroundColor: mode === 'officer' ? '#FEF2F2' : '#EFF6FF',
                border: mode === 'officer' ? '1px solid #FECACA' : '1px solid #BFDBFE',
                color: mode === 'officer' ? '#DC2626' : '#2563EB'
              }}
            >
              <AlertCircle size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--color-text-primary)', margin: 0 }}>
                {mode === 'officer' ? 'Raise Scrutiny Query / Reject Field' : 'Resubmit Corrected Document'}
              </h3>
              <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', margin: '2px 0 0' }}>
                {item?.name || 'Consent to Establish (CTE) - MPCB'}
              </p>
            </div>
          </div>

          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--color-text-tertiary)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {mode === 'officer' ? (
            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-text-primary)', display: 'block', marginBottom: 6 }}>
                Statutory Query Details (Sent to Applicant Inbox)
              </label>
              <textarea
                rows={4}
                required
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                placeholder="Specify exact missing calculations, unlined storage tanks, or drawing mismatches..."
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '8px',
                  border: '1px solid var(--color-border-strong)',
                  fontSize: '13px',
                  boxSizing: 'border-box'
                }}
              />
            </div>
          ) : (
            <div>
              <div style={{ backgroundColor: '#FEF2F2', border: '1px solid #FECACA', padding: '12px', borderRadius: '10px', fontSize: '12px', color: '#991B1B', marginBottom: '12px' }}>
                <strong>Officer Query: </strong>
                {item?.queryText || 'Discrepancy in Zero Liquid Discharge mass balance. Please upload revised RO permeate calculations.'}
              </div>

              <div
                onClick={() => setFileUploaded(true)}
                style={{
                  border: '2px dashed var(--color-accent)',
                  backgroundColor: fileUploaded ? '#F0FDF4' : 'var(--color-surface-2)',
                  borderRadius: '10px',
                  padding: '20px',
                  textAlign: 'center',
                  cursor: 'pointer'
                }}
              >
                <UploadCloud size={24} color={fileUploaded ? '#16A34A' : '#2563EB'} style={{ margin: '0 auto 8px' }} />
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                  {fileUploaded ? 'Revised_ZLD_Calculations_v2.pdf Attached' : 'Click to Upload Corrected Dossier File'}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginTop: 2 }}>
                  PDF, DWG or scanned certificate up to 25MB
                </div>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: '10px', justifyEnd: 'flex-end', marginTop: 8 }}>
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" style={{ backgroundColor: mode === 'officer' ? '#DC2626' : '#2563EB' }}>
              {mode === 'officer' ? 'Return File to Applicant with Red Alert' : 'Resubmit File to Officer Queue'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
