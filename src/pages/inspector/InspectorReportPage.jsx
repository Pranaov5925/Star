import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FileCheck,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  MapPin,
  Camera,
  ArrowRight,
  Download,
  Check,
  Award,
  Clock,
  Printer
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import StatusChip from '../../components/ui/StatusChip';

export default function InspectorReportPage(props) {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4500);
  };

  const handleSubmitReport = () => {
    setSubmitted(true);
    showToast('Inspection Report digitally sealed with SHA-256 HSM Key and dispatched to MPCB & DISH scrutiny desks!');
  };

  return (
    <AppShell breadcrumbs={['Inspector Portal', 'Statutory Inspection Report']} portal="inspector" {...props}>
      <PageContainer>
        {/* TOAST FEEDBACK */}
        {toastMessage && (
          <div
            style={{
              position: 'fixed',
              top: '20px',
              right: '20px',
              zIndex: 2000,
              backgroundColor: '#0F172A',
              color: '#FFFFFF',
              padding: '12px 18px',
              borderRadius: '10px',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.25)',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '13px',
              border: '1px solid #334155',
              animation: 'slideInRight 200ms ease'
            }}
          >
            <CheckCircle2 size={18} color="#10B981" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* STREAMLINED HEADER */}
        <PageHeader
          badge="STATUTORY AUDIT CERTIFICATION"
          title="Joint Field Inspection Report & Form 4 Endorsement"
          description="Plot C-14, Butibori Phase II, Nagpur MIDC • GreenChem Chemical Manufacturing Plant (Orange/Red Category)"
          primaryAction={{
            label: submitted ? 'Report Digitally Sealed & Dispatched' : 'Digitally Sign & Dispatch Report',
            icon: submitted ? CheckCircle2 : Check,
            onClick: handleSubmitReport
          }}
          secondaryActions={[
            {
              label: 'Print Dossier',
              icon: Printer,
              onClick: () => showToast('Preparing printable certified inspection report...')
            }
          ]}
        />

        {/* 4 SUMMARY METRIC CARDS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>OVERALL COMPLIANCE</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#16A34A', marginTop: 2 }}>
              Satisfactory (94%) <span style={{ fontSize: '12px', fontWeight: 400, color: '#16A34A' }}>Passed</span>
            </div>
            <div style={{ fontSize: '11px', color: '#64748B', marginTop: 4 }}>Eligible for Form 4 Grant</div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>INSPECTORS PARTICIPATING</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#2563EB', marginTop: 2 }}>
              3 Officers <span style={{ fontSize: '12px', fontWeight: 400, color: '#64748B' }}>Joint Audit</span>
            </div>
            <div style={{ fontSize: '11px', color: '#64748B', marginTop: 4 }}>DISH + MPCB + Fire Services</div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>VERIFIED EVIDENCE</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#16A34A', marginTop: 2 }}>
              7 Photos <span style={{ fontSize: '12px', fontWeight: 400, color: '#64748B' }}>GPS Geofenced</span>
            </div>
            <div style={{ fontSize: '11px', color: '#64748B', marginTop: 4 }}>Cryptographic Geotags Verified</div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>RECTIFICATION WINDOW</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#EA580C', marginTop: 2 }}>
              7 Days <span style={{ fontSize: '12px', fontWeight: 400, color: '#64748B' }}>Minor</span>
            </div>
            <div style={{ fontSize: '11px', color: '#64748B', marginTop: 4 }}>First-Aid Medical Badge</div>
          </div>
        </div>

        {/* REPORT SUMMARY CONTAINER */}
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '28px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Executive Summary */}
          <div>
            <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#0F172A', marginBottom: '8px' }}>
              1. Executive Audit Summary
            </h3>
            <p style={{ fontSize: '13px', color: '#475569', lineHeight: 1.6 }}>
              Joint on-site physical inspection was conducted at Plot C-14, Butibori Phase II, Nagpur on 10 Sep 2026. The inspection team verified structural fire setbacks, Zero Liquid Discharge (ZLD) secondary containment, and machinery safety guards in compliance with the Factories Act 1948 and Water Act 1974.
            </p>
          </div>

          {/* Observations Matrix */}
          <div>
            <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#0F172A', marginBottom: '12px' }}>
              2. Key Field Observations & Findings
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '14px' }}>
              <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#166534', fontFamily: 'var(--font-mono)' }}>FIRE & LIFE SAFETY</div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A', marginTop: 4 }}>Passed (100%)</div>
                <div style={{ fontSize: '12px', color: '#475569', marginTop: 2 }}>6m clear driveway and 350,000L static tank verified.</div>
              </div>
              <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#166534', fontFamily: 'var(--font-mono)' }}>POLLUTION & ZLD</div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A', marginTop: 4 }}>Passed (96%)</div>
                <div style={{ fontSize: '12px', color: '#475569', marginTop: 2 }}>Impervious dyke wall and CEMS telemetry active.</div>
              </div>
              <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#166534', fontFamily: 'var(--font-mono)' }}>WORKER SAFETY (DISH)</div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A', marginTop: 4 }}>Passed (90%)</div>
                <div style={{ fontSize: '12px', color: '#475569', marginTop: 2 }}>Emergency egress push-bar doors verified.</div>
              </div>
            </div>
          </div>

          {/* Statutory Recommendation */}
          <div style={{ padding: '18px 20px', borderRadius: '12px', backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
              INSPECTION TEAM STATUTORY RECOMMENDATION
            </div>
            <p style={{ fontSize: '13px', color: '#1E40AF', marginTop: 6, lineHeight: 1.5 }}>
              Recommended for <strong>Form 4 Factory Operating License</strong> and final <strong>Consent to Operate (CTO)</strong> grant subject to routine 7-day occupational medical center staff deployment.
            </p>
          </div>

          {/* Digital Sign-off Seal */}
          <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>Er. Rajesh Shinde (Joint Director DISH)</div>
              <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>SHA-256: 8f9b2c34a1d04e5f67b8a9c0d1e2f3a4</div>
            </div>
            <div style={{ textAlign: 'right', fontSize: '12px', color: '#16A34A', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShieldCheck size={16} />
              <span>Digitally Sealed via MAITRI 2.0+ HSM Key</span>
            </div>
          </div>

        </div>
      </PageContainer>
    </AppShell>
  );
}
