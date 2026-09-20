import React, { useRef } from 'react';
import {
  Award,
  ShieldCheck,
  CheckCircle2,
  Printer,
  Download,
  X,
  Building2,
  QrCode,
  FileText,
  Calendar,
  ExternalLink
} from 'lucide-react';

export default function StatutoryCertificateModal({
  isOpen,
  onClose,
  certificateData = {
    certNumber: 'MH-MPCB-CTE-2026-08491-ZLD',
    title: 'CONSENT TO ESTABLISH (CTE) SANCTION ORDER',
    dept: 'MAHARASHTRA POLLUTION CONTROL BOARD (MPCB)',
    subDept: 'Kalpataru Point, 3rd & 4th Floor, Sion Circle, Mumbai / Regional Office Nagpur',
    act: 'Water (Prevention & Control of Pollution) Act 1974 § 25 & Air Act 1981 § 21',
    applicantName: 'Vikram Joshi (Director)',
    enterpriseName: 'GreenChem Industries Pvt Ltd',
    location: 'Plot No. C-14, Butibori Industrial Zone, Nagpur MIDC, Maharashtra',
    category: 'RED CATEGORY — SPECIALTY CHEMICALS (Zero Liquid Discharge)',
    investment: '₹85.00 Crores',
    issueDate: '20 Sep 2026',
    validUntil: '19 Sep 2031 (5 Years Statutory Validity)',
    approvingOfficer: 'Dr. Anita Kulkarni (Regional Officer / Joint Director MPCB)',
    dscSerial: 'MH-GOV-DSC-CLASS3-SHA256-88F4A19B7203E'
  }
}) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(10, 37, 64, 0.7)',
        backdropFilter: 'blur(8px)',
        zIndex: 600,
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
          maxWidth: '820px',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 50px -12px rgba(10, 37, 64, 0.45)',
          border: '1px solid #CBD5E1',
          overflow: 'hidden'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div
          style={{
            padding: '12px 20px',
            backgroundColor: '#0F2E5C',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '2px solid #D97706'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Award size={18} color="#F59E0B" />
            <span style={{ fontSize: '13px', fontWeight: 700 }}>
              Official Maharashtra Statutory Clearance Certificate (Class 3 DSC Verified)
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              onClick={handlePrint}
              className="btn btn-sm"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                color: '#FFFFFF',
                fontSize: '11px',
                padding: '4px 10px',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                border: '1px solid rgba(255, 255, 255, 0.25)'
              }}
            >
              <Printer size={12} />
              <span>Print / PDF</span>
            </button>
            <button
              onClick={onClose}
              style={{ background: 'none', border: 'none', color: '#CBD5E1', cursor: 'pointer', padding: '4px' }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Scrollable Certificate Paper View */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '32px 36px', backgroundColor: '#F8FAFC' }}>
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '2px solid #0F2E5C',
              borderRadius: '8px',
              padding: '36px 40px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
              position: 'relative'
            }}
          >
            {/* Watermark */}
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%) rotate(-30deg)',
                fontSize: '64px',
                fontWeight: 900,
                color: 'rgba(15, 46, 92, 0.03)',
                pointerEvents: 'none',
                whiteSpace: 'nowrap',
                fontFamily: 'var(--font-mono)'
              }}
            >
              MAHARASHTRA MAITRI 2.0
            </div>

            {/* Certificate Header Strip */}
            <div style={{ textAlign: 'center', borderBottom: '2px solid #E2E8F0', paddingBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                <span style={{ fontSize: '24px' }}>🏛️</span>
                <div>
                  <h4 style={{ fontSize: '13px', fontWeight: 800, color: '#D97706', letterSpacing: '0.08em', margin: 0 }}>
                    GOVERNMENT OF MAHARASHTRA • महाराष्ट्र शासन
                  </h4>
                  <h2 style={{ fontSize: '18px', fontWeight: 800, color: '#0F2E5C', margin: '4px 0 0 0' }}>
                    {certificateData.dept}
                  </h2>
                  <div style={{ fontSize: '11px', color: '#64748B', marginTop: 2 }}>
                    {certificateData.subDept}
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: 'inline-block',
                  backgroundColor: '#EFF6FF',
                  border: '1px solid #BFDBFE',
                  padding: '4px 16px',
                  borderRadius: '9999px',
                  marginTop: '14px'
                }}
              >
                <span style={{ fontSize: '12px', fontWeight: 800, color: '#0F2E5C', letterSpacing: '0.04em' }}>
                  {certificateData.title}
                </span>
              </div>
            </div>

            {/* Sanction Ref & Date */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '20px 0', fontSize: '11px' }}>
              <div>
                <span style={{ color: '#64748B' }}>Sanction Order No: </span>
                <strong style={{ color: '#0F2E5C', fontFamily: 'var(--font-mono)' }}>{certificateData.certNumber}</strong>
              </div>
              <div>
                <span style={{ color: '#64748B' }}>Date of Sanction: </span>
                <strong style={{ color: '#0F2E5C' }}>{certificateData.issueDate}</strong>
              </div>
            </div>

            {/* Preamble / Legal Text */}
            <p style={{ fontSize: '12px', color: '#334155', lineHeight: 1.6, textAlign: 'justify', margin: '0 0 16px 0' }}>
              In exercise of the statutory powers conferred under Section 25 of the <strong>Water (Prevention and Control of Pollution) Act, 1974</strong> and Section 21 of the <strong>Air (Prevention and Control of Pollution) Act, 1981</strong>, Consent to Establish (CTE) is hereby granted to:
            </p>

            {/* Unit Details Grid */}
            <div
              style={{
                backgroundColor: '#F8FAFC',
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                padding: '16px',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
                fontSize: '11px',
                marginBottom: '20px'
              }}
            >
              <div>
                <div style={{ color: '#64748B' }}>MANUFACTURING UNIT / APPLICANT:</div>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#0F2E5C', marginTop: 2 }}>
                  {certificateData.enterpriseName}
                </div>
                <div style={{ color: '#475569' }}>{certificateData.applicantName}</div>
              </div>

              <div>
                <div style={{ color: '#64748B' }}>PLOT ALLOTMENT & LOCATION:</div>
                <div style={{ fontSize: '12px', fontWeight: 600, color: '#0F172A', marginTop: 2 }}>
                  {certificateData.location}
                </div>
              </div>

              <div>
                <div style={{ color: '#64748B' }}>ENVIRONMENTAL CATEGORY:</div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#DC2626', marginTop: 2 }}>
                  {certificateData.category}
                </div>
              </div>

              <div>
                <div style={{ color: '#64748B' }}>STATUTORY PERIOD OF VALIDITY:</div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#16A34A', marginTop: 2 }}>
                  {certificateData.validUntil}
                </div>
              </div>
            </div>

            {/* Mandatory Statutory Conditions */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '11px', fontWeight: 800, color: '#0F2E5C', textTransform: 'uppercase', marginBottom: '8px' }}>
                Key Statutory Conditions Mandated by Government of Maharashtra:
              </div>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '11px', color: '#475569', lineHeight: 1.6 }}>
                <li>The industrial unit shall operate on a strict <strong>Zero Liquid Discharge (ZLD)</strong> basis; no industrial trade effluent shall be discharged beyond premises.</li>
                <li>Air Pollution Control (APC) system including high-efficiency multi-cyclone bag filters with stack height of 32 meters shall be maintained.</li>
                <li>All hazardous waste generated shall be routed through Maharashtra Enviro Power Ltd (MEPL) CHWTSDF Ranjangaon.</li>
                <li>Under the <strong>Maharashtra Right to Public Services Act 2015</strong>, this sanction is cryptographically recorded in the State Single Window Registry.</li>
              </ul>
            </div>

            {/* Signatures & QR Verification Strip */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                borderTop: '2px solid #E2E8F0',
                paddingTop: '20px',
                marginTop: '10px'
              }}
            >
              {/* QR Verification */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: 72,
                    height: 72,
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #CBD5E1',
                    borderRadius: '6px',
                    padding: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <QrCode size={64} color="#0F2E5C" />
                </div>
                <div>
                  <div style={{ fontSize: '10px', fontWeight: 700, color: '#0F2E5C' }}>
                    MAITRI 2.0 QR VERIFICATION
                  </div>
                  <div style={{ fontSize: '9px', color: '#64748B', maxWidth: '160px', marginTop: 2 }}>
                    Scan with any smartphone or state enforcement app to verify DSC authenticity.
                  </div>
                </div>
              </div>

              {/* DSC Stamp */}
              <div
                style={{
                  border: '1px solid #BBF7D0',
                  backgroundColor: '#F0FDF4',
                  borderRadius: '8px',
                  padding: '10px 14px',
                  textAlign: 'right'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '5px', color: '#166534', fontSize: '11px', fontWeight: 700 }}>
                  <ShieldCheck size={14} />
                  <span>DIGITALLY SIGNED (CLASS 3 DSC)</span>
                </div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#0F172A', marginTop: 2 }}>
                  {certificateData.approvingOfficer}
                </div>
                <div style={{ fontSize: '9px', color: '#64748B', fontFamily: 'var(--font-mono)', marginTop: 2 }}>
                  Hash: {certificateData.dscSerial}
                </div>
                <div style={{ fontSize: '9px', color: '#16A34A', marginTop: 1 }}>
                  Timestamp: {certificateData.issueDate} • Validated
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div
          style={{
            padding: '12px 24px',
            backgroundColor: '#FFFFFF',
            borderTop: '1px solid #E2E8F0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <span style={{ fontSize: '11px', color: '#64748B' }}>
            Auto-deposited in DigiLocker Single Window Gateway and Document Vault.
          </span>
          <button
            onClick={onClose}
            className="btn btn-primary btn-sm"
            style={{ backgroundColor: '#0F2E5C', color: '#FFFFFF', fontSize: '12px', padding: '6px 16px' }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
