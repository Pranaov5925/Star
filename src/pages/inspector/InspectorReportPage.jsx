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
  Check
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHero from '../../components/layout/PageHero';
import StatusChip from '../../components/ui/StatusChip';

export default function InspectorReportPage(props) {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);

  return (
    <AppShell breadcrumbs={['Inspector Portal', 'Statutory Inspection Report']} portal="inspector" {...props}>
      <PageContainer>
        
        {/* HERO */}
        <PageHero
          badge="STATUTORY AUDIT CERTIFICATION"
          title="Joint Field Inspection Report & Form 4 Endorsement"
          subtitle="Plot C-14, Butibori Phase II, Nagpur MIDC • GreenChem Chemical Manufacturing Plant"
          status="completed"
          actions={[
            {
              label: submitted ? 'Report Submitted & Dispatched' : 'Digitally Sign & Dispatch Report',
              icon: Check,
              onClick: () => {
                setSubmitted(true);
                alert('Inspection Report digitally signed with SHA-256 cryptographic seal and dispatched to MPCB & DISH scrutiny desks!');
              },
              primary: true
            }
          ]}
          metrics={[
            { label: 'OVERALL COMPLIANCE', value: 'Satisfactory (94%)', color: '#16A34A', sub: 'Eligible for Form 4' },
            { label: 'INSPECTORS PARTICIPATING', value: '3 Officers', color: '#2563EB', sub: 'DISH + MPCB + Fire' },
            { label: 'VERIFIED EVIDENCE', value: '6 Geotagged Photos', color: '#16A34A', sub: 'GPS Geofenced' },
            { label: 'RECTIFICATION PERIOD', value: '7 Days', color: '#EA580C', sub: 'Minor First-Aid Badge' }
          ]}
        />

        {/* REPORT SUMMARY CONTAINER */}
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Executive Summary */}
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#0F172A', marginBottom: '8px' }}>
              1. Executive Audit Summary
            </h3>
            <p style={{ fontSize: '14px', color: '#475569', lineHeight: 1.6 }}>
              Joint on-site physical inspection was conducted at Plot C-14, Butibori Phase II, Nagpur on 10 Sep 2026. The inspection team verified structural fire setbacks, Zero Liquid Discharge (ZLD) secondary containment, and machinery safety guards in compliance with the Factories Act 1948 and Water Act 1974.
            </p>
          </div>

          {/* Observations Matrix */}
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#0F172A', marginBottom: '12px' }}>
              2. Key Field Observations & Findings
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }}>
              <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#166534', fontFamily: 'var(--font-mono)' }}>FIRE & LIFE SAFETY</div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A', marginTop: 4 }}>Passed (100%)</div>
                <div style={{ fontSize: '12px', color: '#475569', marginTop: 2 }}>6m clear driveway and 350,000L static tank verified.</div>
              </div>
              <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#166534', fontFamily: 'var(--font-mono)' }}>POLLUTION & ZLD</div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A', marginTop: 4 }}>Passed (96%)</div>
                <div style={{ fontSize: '12px', color: '#475569', marginTop: 2 }}>Impervious dyke wall and CEMS telemetry active.</div>
              </div>
              <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#166534', fontFamily: 'var(--font-mono)' }}>WORKER SAFETY (DISH)</div>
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
            <p style={{ fontSize: '14px', color: '#1E40AF', marginTop: 6, lineHeight: 1.5 }}>
              Recommended for <strong>Form 4 Factory Operating License</strong> and final <strong>Consent to Operate (CTO)</strong> grant subject to routine 7-day occupational medical center staff deployment.
            </p>
          </div>

          {/* Digital Sign-off Seal */}
          <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>Er. Rajesh Shinde (Joint Director DISH)</div>
              <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>SHA-256: 8f9b2c34a1d04e5f67b8a9c0d1e2f3a4</div>
            </div>
            <div style={{ textAlign: 'right', fontSize: '12px', color: '#16A34A', fontWeight: 600 }}>
              ✓ Digitally Sealed via MAITRI 2.0+ HSM Key
            </div>
          </div>

        </div>

      </PageContainer>
    </AppShell>
  );
}
