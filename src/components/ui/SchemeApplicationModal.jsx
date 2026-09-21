import React, { useState } from 'react';
import {
  X, Award, CheckCircle2, Clock, ChevronRight,
  FileText, Upload, CreditCard, ArrowRight, Sparkles, Building2
} from 'lucide-react';

/* ================================================================
   SCHEME APPLICATION MODAL
   Full PSI 2024 DBT subsidy application workflow:
   Step 1: Eligibility Confirmation
   Step 2: DBT Bank Account & Aadhaar Verification
   Step 3: Supporting Documents
   Step 4: Application Submitted — Status Tracker
   ================================================================ */

const STAGES = [
  { id: 'applied', label: 'Applied', desc: 'Application submitted via UdyamSetu portal', done: true },
  { id: 'verification', label: 'Under Verification', desc: 'Documents being verified by dept. officer', done: false },
  { id: 'sanctioned', label: 'Sanctioned', desc: 'Scheme benefit order issued by authority', done: false },
  { id: 'disbursed', label: 'DBT Disbursed', desc: 'Amount credited directly to bank account', done: false },
];

export default function SchemeApplicationModal({ scheme, onClose }) {
  const [step, setStep] = useState(1);
  const [aadhaarLinked] = useState(true);
  const [bankAccount] = useState('SBI — ••••4821 (Verified)');
  const [declared, setDeclared] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [activeDoc, setActiveDoc] = useState(null);

  const REQUIRED_DOCS = [
    { id: 'd1', name: 'Company PAN Card & CIN (MCA Portal)', status: 'vault', vaultRef: 'DOC-LEGAL-001' },
    { id: 'd2', name: 'MIDC Plot Allotment Letter / Land Possession Certificate', status: 'vault', vaultRef: 'DOC-LND-001' },
    { id: 'd3', name: 'Fixed Capital Investment Certificate (CA Certified)', status: 'upload', vaultRef: null },
    { id: 'd4', name: 'Aadhaar + PAN of Authorised Signatory', status: 'vault', vaultRef: 'DOC-LEGAL-002' },
    { id: 'd5', name: scheme?.id?.includes('GREEN') ? 'ZLD Installation Completion Certificate (CE Certified)' : 'GST Registration Certificate', status: 'vault', vaultRef: 'DOC-LEGAL-003' },
  ];

  const handleSubmit = () => {
    setSubmitted(true);
    setStep(4);
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 3000,
      backgroundColor: 'rgba(10, 37, 64, 0.7)',
      backdropFilter: 'blur(6px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '20px',
        boxShadow: '0 25px 60px rgba(10, 37, 64, 0.25)',
        width: '100%',
        maxWidth: '640px',
        maxHeight: '90vh',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* HEADER */}
        <div style={{
          padding: '20px 24px',
          background: 'linear-gradient(135deg, #0A2540, #0F2E5C)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: 42, height: 42, borderRadius: 10, backgroundColor: 'rgba(245,158,11,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Award size={22} color="#F59E0B" />
            </div>
            <div>
              <div style={{ fontSize: '15px', fontWeight: 700, color: '#FFFFFF' }}>Apply for Subsidy Scheme</div>
              <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: 2, maxWidth: 340, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {scheme?.name}
              </div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94A3B8' }}>
            <X size={20} />
          </button>
        </div>

        {/* STEP INDICATORS */}
        {step < 4 && (
          <div style={{ padding: '12px 24px', backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0', display: 'flex', gap: '6px', alignItems: 'center' }}>
            {['Eligibility', 'Bank & DBT', 'Documents', 'Confirm'].map((s, i) => (
              <React.Fragment key={i}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: '50%', fontSize: '10px', fontWeight: 700,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    backgroundColor: i + 1 < step ? '#16A34A' : i + 1 === step ? '#0F2E5C' : '#E2E8F0',
                    color: i + 1 <= step ? '#FFFFFF' : '#94A3B8'
                  }}>{i + 1 < step ? '✓' : i + 1}</div>
                  <span style={{ fontSize: '11px', fontWeight: i + 1 === step ? 600 : 400, color: i + 1 === step ? '#0F172A' : '#94A3B8' }}>{s}</span>
                </div>
                {i < 3 && <ChevronRight size={11} color="#CBD5E1" />}
              </React.Fragment>
            ))}
          </div>
        )}

        {/* BODY */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>

          {/* STEP 1: ELIGIBILITY */}
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ padding: '16px', borderRadius: '12px', backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <CheckCircle2 size={18} color="#16A34A" />
                  <span style={{ fontSize: '14px', fontWeight: 700, color: '#15803D' }}>Pre-Qualified — Eligible</span>
                </div>
                <p style={{ fontSize: '13px', color: '#166534', margin: 0, lineHeight: 1.6 }}>
                  {scheme?.eligibility}
                </p>
              </div>

              <div style={{ backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', marginBottom: '12px' }}>SCHEME DETAILS</div>
                <div style={{ display: 'grid', gap: '10px' }}>
                  {[
                    { label: 'Scheme ID', value: scheme?.id },
                    { label: 'Department', value: scheme?.dept },
                    { label: 'Category', value: scheme?.category },
                    { label: 'Estimated Benefit', value: scheme?.unlockedAmount },
                  ].map(({ label, value }) => (
                    <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span style={{ color: '#64748B' }}>{label}</span>
                      <span style={{ fontWeight: 600, color: '#0F172A', fontFamily: 'var(--font-mono)' }}>{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ padding: '14px', borderRadius: '10px', backgroundColor: 'rgba(15,46,92,0.05)', border: '1px solid #CBD5E1' }}>
                <p style={{ fontSize: '13px', color: '#475569', margin: 0, lineHeight: 1.6 }}>
                  {scheme?.description}
                </p>
              </div>
            </div>
          )}

          {/* STEP 2: BANK & DBT */}
          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ padding: '16px', borderRadius: '12px', backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle2 size={20} color="#16A34A" />
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: '#15803D' }}>Aadhaar Seeded Bank Account Verified</div>
                  <div style={{ fontSize: '12px', color: '#166534', marginTop: 2 }}>{bankAccount}</div>
                </div>
              </div>

              <div style={{ backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', marginBottom: '12px' }}>DBT PAYMENT CONFIGURATION</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div className="form-group">
                    <label className="form-label">Account Holder Name</label>
                    <input className="form-input" defaultValue="GreenChem Industries Pvt Ltd" readOnly />
                  </div>
                  <div className="form-group">
                    <label className="form-label">IFSC Code</label>
                    <input className="form-input" defaultValue="SBIN0011204" readOnly />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Aadhaar Linkage Status</label>
                    <input className="form-input" defaultValue="✓ Linked — UIDAI Verified on 12 Aug 2026" readOnly style={{ color: '#16A34A' }} />
                  </div>
                </div>
              </div>

              <div style={{ padding: '12px 14px', borderRadius: '8px', backgroundColor: '#FFFBEB', border: '1px solid #FDE68A', fontSize: '12px', color: '#92400E' }}>
                ℹ️ Subsidy will be disbursed directly via PFMS (Public Financial Management System) within 30 working days of sanction order.
              </div>
            </div>
          )}

          {/* STEP 3: DOCUMENTS */}
          {step === 3 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <p style={{ fontSize: '13px', color: '#64748B', margin: '0 0 4px 0' }}>
                The following documents are required. Items marked "From Vault" are pre-filled from your verified Document Vault.
              </p>
              {REQUIRED_DOCS.map(doc => (
                <div key={doc.id} style={{
                  padding: '14px 16px', borderRadius: '10px',
                  backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, minWidth: 0 }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                      backgroundColor: doc.status === 'vault' ? '#F0FDF4' : '#F8FAFC',
                      display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                      {doc.status === 'vault' ? <CheckCircle2 size={16} color="#16A34A" /> : <Upload size={16} color="#64748B" />}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '13px', fontWeight: 500, color: '#0F172A', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{doc.name}</div>
                      <div style={{ fontSize: '11px', color: doc.status === 'vault' ? '#16A34A' : '#D97706', marginTop: 2 }}>
                        {doc.status === 'vault' ? `✓ Pre-filled from Vault — ${doc.vaultRef}` : '⚠ Upload required'}
                      </div>
                    </div>
                  </div>
                  {doc.status === 'upload' && (
                    <button
                      onClick={() => setActiveDoc(doc.id)}
                      style={{
                        padding: '6px 12px', borderRadius: '6px', fontSize: '11px', fontWeight: 600,
                        backgroundColor: activeDoc === doc.id ? '#16A34A' : '#0F2E5C',
                        color: '#FFFFFF', border: 'none', cursor: 'pointer', flexShrink: 0
                      }}
                    >
                      {activeDoc === doc.id ? '✓ Attached' : 'Upload'}
                    </button>
                  )}
                </div>
              ))}

              <div style={{ marginTop: '8px', padding: '14px', borderRadius: '10px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', cursor: 'pointer' }}>
                  <input type="checkbox" checked={declared} onChange={e => setDeclared(e.target.checked)} style={{ marginTop: 2, accentColor: '#0F2E5C' }} />
                  <span style={{ fontSize: '12px', color: '#475569', lineHeight: 1.5 }}>
                    I, Vikram Joshi (Director), hereby declare that all information submitted is true and correct to the best of my knowledge. I understand that any misrepresentation will attract penal action under Maharashtra Government Schemes Act.
                  </span>
                </label>
              </div>
            </div>
          )}

          {/* STEP 4: SUBMITTED STATUS TRACKER */}
          {step === 4 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{
                padding: '20px', borderRadius: '14px',
                background: 'linear-gradient(135deg, #0A2540, #0F2E5C)',
                textAlign: 'center'
              }}>
                <CheckCircle2 size={40} color="#10B981" style={{ margin: '0 auto 12px' }} />
                <div style={{ fontSize: '18px', fontWeight: 700, color: '#FFFFFF' }}>Application Submitted!</div>
                <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: 6 }}>
                  Reference No: <span style={{ color: '#F59E0B', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>PSI-2026-{scheme?.id?.replace('PSI-2024-', '')}-{Math.floor(Math.random() * 9000) + 1000}</span>
                </div>
              </div>

              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#0F172A', marginBottom: '14px' }}>Disbursement Status Tracker</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                  {STAGES.map((stage, idx) => (
                    <div key={stage.id} style={{ display: 'flex', gap: '14px', position: 'relative' }}>
                      {/* Timeline line */}
                      {idx < STAGES.length - 1 && (
                        <div style={{
                          position: 'absolute', left: 13, top: 28, width: 2, height: 48,
                          backgroundColor: stage.done ? '#16A34A' : '#E2E8F0'
                        }} />
                      )}
                      <div style={{
                        width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                        backgroundColor: stage.done ? '#16A34A' : idx === 1 ? '#FEF3C7' : '#F1F5F9',
                        border: `2px solid ${stage.done ? '#16A34A' : idx === 1 ? '#D97706' : '#E2E8F0'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 8
                      }}>
                        {stage.done ? <CheckCircle2 size={14} color="#FFFFFF" fill="#16A34A" /> : idx === 1 ? <Clock size={12} color="#D97706" /> : null}
                      </div>
                      <div style={{ paddingBottom: idx < STAGES.length - 1 ? '24px' : '0', paddingTop: '8px' }}>
                        <div style={{ fontSize: '13px', fontWeight: 600, color: stage.done ? '#15803D' : idx === 1 ? '#92400E' : '#94A3B8' }}>{stage.label}</div>
                        <div style={{ fontSize: '11px', color: '#64748B', marginTop: 2 }}>{stage.desc}</div>
                        {idx === 1 && <div style={{ fontSize: '11px', color: '#D97706', marginTop: 4, fontFamily: 'var(--font-mono)' }}>Estimated: 7–14 working days</div>}
                        {stage.done && idx === 0 && <div style={{ fontSize: '11px', color: '#16A34A', marginTop: 4, fontFamily: 'var(--font-mono)' }}>Completed: {new Date().toLocaleDateString('en-IN')}</div>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ padding: '14px', borderRadius: '10px', backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0', fontSize: '12px', color: '#166534' }}>
                📧 Confirmation SMS & email sent to registered mobile/email. Track status on UdyamSetu dashboard under <strong>Applications → Government Schemes</strong>.
              </div>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div style={{ padding: '16px 24px', borderTop: '1px solid #E2E8F0', backgroundColor: '#F8FAFC', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {step < 4 ? (
            <>
              <button
                onClick={() => step > 1 ? setStep(step - 1) : onClose()}
                style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #E2E8F0', backgroundColor: '#FFFFFF', color: '#475569', fontSize: '13px', cursor: 'pointer' }}
              >
                {step === 1 ? 'Cancel' : '← Back'}
              </button>
              <button
                onClick={() => step === 3 ? handleSubmit() : setStep(step + 1)}
                disabled={step === 3 && !declared}
                style={{
                  padding: '10px 24px', borderRadius: '8px',
                  backgroundColor: step === 3 && !declared ? '#E2E8F0' : '#0F2E5C',
                  color: step === 3 && !declared ? '#94A3B8' : '#FFFFFF',
                  fontSize: '13px', fontWeight: 600, border: 'none',
                  cursor: step === 3 && !declared ? 'not-allowed' : 'pointer',
                  display: 'flex', alignItems: 'center', gap: '6px'
                }}
              >
                {step === 3 ? '✅ Submit Application' : 'Continue'} <ChevronRight size={14} />
              </button>
            </>
          ) : (
            <button
              onClick={onClose}
              style={{ marginLeft: 'auto', padding: '10px 24px', borderRadius: '8px', backgroundColor: '#0F2E5C', color: '#FFFFFF', fontSize: '13px', fontWeight: 600, border: 'none', cursor: 'pointer' }}
            >
              Back to Schemes
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
