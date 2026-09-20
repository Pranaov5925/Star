import React, { useState } from 'react';
import {
  AlertTriangle,
  UploadCloud,
  FileCheck,
  CheckCircle2,
  X,
  Send,
  Sparkles,
  FileText,
  ShieldCheck,
  Building2,
  Scale
} from 'lucide-react';
import { useProject } from '../../context/ProjectContext';

export default function QueryResolutionModal({
  isOpen,
  onClose,
  clearanceId = 'CLR-MPCB-08491',
  clearanceName = 'MPCB Consent to Establish (CTE - Red Category ZLD)',
  queryText = 'Formal Scrutiny Query under Section 25 of Water Act 1974: The submitted Zero Liquid Discharge (ZLD) RO permeate mass balance reports 87.5% recovery. Red Category guidelines mandate ≥ 90.0% recovery with clear MEE steam condensate recycling loops. Please furnish revised P&ID and mass balance flowsheet.',
  officerName = 'Shri S. Patil (Sub-Regional Officer, MPCB Nagpur)'
}) {
  const { resolveClearanceQuery } = useProject();
  const [remarks, setRemarks] = useState(
    'Revised P&ID (Drawing #ZLD-MB-02) submitted. The RO recovery rate has been enhanced to 91.2% by integrating a high-pressure secondary membrane stage and a multi-effect evaporator (MEE) condensate recycling loop. Zero liquid discharge into inland surface waters is guaranteed.'
  );
  const [selectedFile, setSelectedFile] = useState('P&ID_RO_Permeate_MassBalance_Rev2_Signed.pdf');
  const [declared, setDeclared] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!declared) return;

    setIsSubmitting(true);
    setTimeout(() => {
      if (resolveClearanceQuery) {
        resolveClearanceQuery(clearanceId, selectedFile);
      }
      setIsSubmitting(false);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        onClose();
      }, 1500);
    }, 800);
  };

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
          maxWidth: '720px',
          boxShadow: '0 25px 50px -12px rgba(10, 37, 64, 0.35)',
          border: '1px solid #CBD5E1',
          overflow: 'hidden'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: '16px 20px',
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
                width: 34,
                height: 34,
                borderRadius: '8px',
                backgroundColor: 'rgba(217, 119, 6, 0.2)',
                border: '1px solid #F59E0B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <AlertTriangle size={18} color="#F59E0B" />
            </div>
            <div>
              <div style={{ fontSize: '15px', fontWeight: 700, color: '#FFFFFF' }}>
                Respond to Statutory Desk Query
              </div>
              <div style={{ fontSize: '11px', color: '#CBD5E1' }}>
                {clearanceName} • Ref #{clearanceId}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: '#CBD5E1', cursor: 'pointer', padding: 4 }}
          >
            <X size={18} />
          </button>
        </div>

        {submitted ? (
          <div style={{ padding: '40px 24px', textAlign: 'center' }}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: '50%',
                backgroundColor: '#DCFCE7',
                color: '#16A34A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px'
              }}
            >
              <CheckCircle2 size={32} />
            </div>
            <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0F172A', margin: '0 0 8px 0' }}>
              Statutory Query Response Submitted!
            </h3>
            <p style={{ fontSize: '13px', color: '#475569', maxWidth: '460px', margin: '0 auto', lineHeight: 1.5 }}>
              Your revised mass balance dossier has been linked to MPCB Scrutiny Desk. Under Maharashtra RTS Act 2015, the statutory disposal clock has resumed.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Officer Query Quotation Box */}
            <div
              style={{
                backgroundColor: '#FFFBEB',
                border: '1px solid #FCD34D',
                borderRadius: '10px',
                padding: '14px 16px',
                borderLeft: '4px solid #D97706'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#92400E', fontFamily: 'var(--font-mono)' }}>
                  OFFICIAL SCRUTINY NOTICE • {officerName}
                </span>
                <span style={{ fontSize: '10px', fontWeight: 700, backgroundColor: '#D97706', color: '#FFF', padding: '1px 6px', borderRadius: '4px' }}>
                  STATUTORY QUERY
                </span>
              </div>
              <p style={{ fontSize: '12px', color: '#78350F', lineHeight: 1.5, margin: 0 }}>
                "{queryText}"
              </p>
            </div>

            {/* Applicant Remedial Response Notes */}
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#0F2E5C', marginBottom: '6px' }}>
                Technical Justification & Remedial Submission:
              </label>
              <textarea
                rows={4}
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  border: '1px solid #CBD5E1',
                  fontSize: '12px',
                  color: '#0F172A',
                  lineHeight: 1.5,
                  fontFamily: 'inherit',
                  boxSizing: 'border-box'
                }}
                required
              />
            </div>

            {/* Upload Revised Technical Dossier */}
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#0F2E5C', marginBottom: '6px' }}>
                Revised Technical Attachment (P&ID Flowsheet):
              </label>
              <div
                style={{
                  border: '2px dashed #93C5FD',
                  borderRadius: '10px',
                  backgroundColor: '#EFF6FF',
                  padding: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <FileText size={20} color="#0F2E5C" />
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: 700, color: '#0F2E5C' }}>
                      {selectedFile}
                    </div>
                    <div style={{ fontSize: '10px', color: '#64748B' }}>
                      Auto-verified with Maharashtra GIS Cadastral Boundary & AI Mass Balance Checker (91.2% Recovery)
                    </div>
                  </div>
                </div>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#059669', backgroundColor: '#ECFDF5', padding: '3px 8px', borderRadius: '4px' }}>
                  ✓ AI Validated
                </span>
              </div>
            </div>

            {/* Legal RTS Act Declaration */}
            <label style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', cursor: 'pointer', marginTop: '4px' }}>
              <input
                type="checkbox"
                checked={declared}
                onChange={(e) => setDeclared(e.target.checked)}
                style={{ marginTop: '2px' }}
              />
              <span style={{ fontSize: '11px', color: '#475569', lineHeight: 1.4 }}>
                I hereby declare under the <strong>Maharashtra Right to Public Services Act 2015</strong> that the revised mass balance calculations and engineering schematics are accurate and verified by our certified environmental engineer.
              </span>
            </label>

            {/* Footer Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '10px', borderTop: '1px solid #E2E8F0', paddingTop: '14px', marginTop: '6px' }}>
              <button
                type="button"
                onClick={onClose}
                className="btn btn-secondary btn-sm"
                style={{ fontSize: '12px', padding: '6px 14px' }}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!declared || isSubmitting}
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
                {isSubmitting ? (
                  <>
                    <span className="spin">⟳</span>
                    <span>Submitting to MPCB Desk...</span>
                  </>
                ) : (
                  <>
                    <Send size={13} />
                    <span>Submit Query Response & Resume SLA</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
