import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Eye,
  Calendar,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  Clock,
  User,
  Camera,
  FileCheck,
  ArrowRight,
  Sparkles,
  AlertTriangle,
  ClipboardList,
  Check
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import StatusChip from '../../components/ui/StatusChip';
import Modal from '../../components/ui/Modal';
import RightContextDrawer from '../../components/ui/RightContextDrawer';
import InspectorRouteMap from '../../components/ui/InspectorRouteMap';

const INSPECTIONS = [
  {
    id: 'INSP-2026-084',
    title: 'Joint Field Safety & Environmental Audit',
    departments: ['DISH (Safety)', 'MPCB (Pollution)', 'MFES (Fire Services)'],
    scheduledDate: 'Thursday, 10 Sep 2026 at 11:00 AM',
    leadInspector: 'Er. Rajesh Shinde (Joint Director DISH)',
    officers: [
      { name: 'Er. Rajesh Shinde', role: 'Lead Inspector, DISH' },
      { name: 'Shri S. Patil', role: 'Sub-Regional Officer, MPCB' },
      { name: 'Shri A. G. Deshmukh', role: 'Chief Fire Officer, MFES' }
    ],
    location: 'Plot C-14, Butibori Phase II, Nagpur (GPS: 20.9234° N, 79.0123° E)',
    status: 'inspection',
    checklistItems: 18,
    readinessScore: '94%',
    scope: 'Verification of 6m peripheral fire road, ZLD secondary containment lining, and worker emergency egress exits.',
    checklists: [
      { item: '6-meter peripheral all-weather fire tender driveway', passed: true },
      { item: 'Static underground fire water reservoir (350k Liters)', passed: true },
      { item: 'Zero Liquid Discharge (ZLD) impermeable containment dyke', passed: true },
      { item: 'Hazardous chemicals bulk storage segregated blast wall', passed: true },
      { item: 'Primary & secondary worker emergency evacuation doors', passed: false, note: 'Fire exit signboards pending illumination' }
    ]
  },
  {
    id: 'INSP-2026-041',
    title: '33kV Substation & Transformer Pre-Commissioning Check',
    departments: ['MSEDCL (Power)', 'Chief Electrical Inspectorate'],
    scheduledDate: 'Completed on 18 Aug 2026',
    leadInspector: 'Er. P. V. Kulkarni (Executive Engineer)',
    officers: [
      { name: 'Er. P. V. Kulkarni', role: 'Executive Engineer MSEDCL' },
      { name: 'Er. V. Deshpande', role: 'Electrical Inspector' }
    ],
    location: 'Plot C-14 Substation Yard, Butibori',
    status: 'completed',
    checklistItems: 12,
    readinessScore: '100%',
    scope: 'Transformer insulation resistance test, earth pit resistance (<1.0 Ohm), and lightning arrester inspection.',
    checklists: [
      { item: 'Dual-earth pit resistance verification (<0.85 Ohm)', passed: true },
      { item: '33kV HT Vacuum Circuit Breaker trip timing', passed: true },
      { item: 'Transformer dielectric breakdown voltage check', passed: true }
    ]
  }
];

export default function InspectionsPage(props) {
  const navigate = useNavigate();
  const [selectedInsp, setSelectedInsp] = useState(null);
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [feedbackToast, setFeedbackToast] = useState(null);

  const showToast = (msg) => {
    setFeedbackToast(msg);
    setTimeout(() => setFeedbackToast(null), 3000);
  };

  return (
    <AppShell breadcrumbs={['Project Command', 'Joint Inspections']} portal="entrepreneur" {...props}>
      <PageContainer>
        {/* TOAST NOTIFICATION */}
        {feedbackToast && (
          <div
            style={{
              position: 'fixed',
              top: '80px',
              right: '24px',
              backgroundColor: '#0F172A',
              color: '#FFFFFF',
              padding: '12px 20px',
              borderRadius: '8px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
              zIndex: 9999,
              fontSize: '13px',
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <CheckCircle2 size={16} color="#16A34A" />
            <span>{feedbackToast}</span>
          </div>
        )}

        {/* HEADER */}
        <PageHeader
          badge="CONSOLIDATED ON-SITE SCRUTINY"
          title="Joint Field Inspections & Safety Audits"
          description="Consolidated multi-departmental inspections between DISH, MPCB, and Fire Services with GPS geofencing and single-visit compliance sign-off."
          primaryAction={{
            label: 'Request Joint Inspection',
            icon: Calendar,
            onClick: () => setScheduleModalOpen(true)
          }}
        />

        {/* SUMMARY TILES */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '16px' }}>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>INSPECTIONS SCHEDULED</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#0F2E5C', fontFamily: 'var(--font-mono)', marginTop: 4 }}>1 Scheduled</div>
            <div style={{ fontSize: '11px', color: '#0F2E5C', marginTop: 2 }}>Thursday, 10 Sep 2026</div>
          </div>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>AUDIT READINESS SCORE</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)', marginTop: 4 }}>94% Ready</div>
            <div style={{ fontSize: '11px', color: '#16A34A', marginTop: 2 }}>17 of 18 Criteria Verified</div>
          </div>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>JOINT DEPARTMENTS</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A', fontFamily: 'var(--font-mono)', marginTop: 4 }}>3 Combined</div>
            <div style={{ fontSize: '11px', color: '#64748B', marginTop: 2 }}>DISH • MPCB • MFES</div>
          </div>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>COMPLETED AUDITS</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)', marginTop: 4 }}>1 Signed</div>
            <div style={{ fontSize: '11px', color: '#64748B', marginTop: 2 }}>33kV Substation Sanction</div>
          </div>
        </div>

        {/* INSPECTOR ROUTE OPTIMIZATION MAP (VRP ALGORITHM) */}
        <div style={{ marginBottom: '24px' }}>
          <InspectorRouteMap />
        </div>

        {/* INSPECTIONS LIST */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {INSPECTIONS.map((insp) => (
            <div
              key={insp.id}
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '16px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 4 }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#0F2E5C', fontFamily: 'var(--font-mono)' }}>
                      {insp.id}
                    </span>
                    <StatusChip status={insp.status} size="sm" />
                  </div>
                  <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
                    {insp.title}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: 6, flexWrap: 'wrap' }}>
                    {insp.departments.map((d, i) => (
                      <span key={i} style={{ padding: '2px 8px', borderRadius: 4, backgroundColor: 'rgba(15, 46, 92, 0.08)', color: '#0F2E5C', fontSize: '11px', fontWeight: 600 }}>
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>
                    {insp.scheduledDate}
                  </div>
                  <div style={{ fontSize: '11px', color: '#64748B', marginTop: 2 }}>
                    Lead: {insp.leadInspector}
                  </div>
                </div>
              </div>

              {/* 5-STAGE JOINT INSPECTION PIPELINE */}
              <div
                style={{
                  padding: '14px 16px',
                  borderRadius: '12px',
                  backgroundColor: '#F8FAFC',
                  border: '1px solid #E2E8F0',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                    CONSOLIDATED JOINT INSPECTION PIPELINE
                  </span>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: insp.status === 'completed' ? '#16A34A' : '#0F2E5C', fontFamily: 'var(--font-mono)' }}>
                    {insp.status === 'completed' ? 'STAGE 5/5: ALL SIGN-OFFS COMPLETE' : 'STAGE 3/5: ON-SITE SCRUTINY ACTIVE'}
                  </span>
                </div>

                {/* Pipeline Step Track */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                    gap: '8px',
                    position: 'relative'
                  }}
                >
                  {[
                    { num: 1, name: 'Notice Dispatched', desc: 'Single joint summons' },
                    { num: 2, name: 'GPS Arrival', desc: 'Geofenced radius' },
                    { num: 3, name: 'Physical Scrutiny', desc: 'Joint team on-site' },
                    { num: 4, name: 'Rectification', desc: '7-day upload window' },
                    { num: 5, name: 'Unified Sign-Off', desc: 'Single cryptographic permit' }
                  ].map((step) => {
                    const isPassed = insp.status === 'completed' || step.num < 3;
                    const isCurrent = insp.status !== 'completed' && step.num === 3;
                    const isPending = insp.status !== 'completed' && step.num > 3;

                    return (
                      <div
                        key={step.num}
                        style={{
                          padding: '8px 10px',
                          borderRadius: '8px',
                          border: isCurrent
                            ? '1.5px solid #0F2E5C'
                            : isPassed
                            ? '1px solid #BBF7D0'
                            : '1px solid #E2E8F0',
                          backgroundColor: isCurrent
                            ? 'rgba(15, 46, 92, 0.06)'
                            : isPassed
                            ? '#F0FDF4'
                            : '#FFFFFF',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '2px'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <span
                            style={{
                              width: 16,
                              height: 16,
                              borderRadius: '50%',
                              backgroundColor: isPassed ? '#16A34A' : isCurrent ? '#0F2E5C' : '#94A3B8',
                              color: '#FFFFFF',
                              fontSize: '10px',
                              fontWeight: 700,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}
                          >
                            {isPassed ? '✓' : step.num}
                          </span>
                          <span
                            style={{
                              fontSize: '11px',
                              fontWeight: 600,
                              color: isCurrent ? '#0F2E5C' : isPassed ? '#166534' : '#475569',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis'
                            }}
                          >
                            {step.name}
                          </span>
                        </div>
                        <span style={{ fontSize: '10px', color: '#64748B', marginLeft: '21px' }}>
                          {step.desc}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div style={{ padding: '12px 14px', borderRadius: '8px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', fontSize: '12px', color: '#475569' }}>
                <strong>Statutory Scope:</strong> {insp.scope}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#64748B' }}>
                  <MapPin size={14} color="#0F2E5C" />
                  <span>{insp.location}</span>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => setSelectedInsp(insp)}
                    className="btn btn-secondary btn-sm"
                    style={{ fontSize: '12px' }}
                  >
                    View Checklist & Audit Scope
                  </button>
                  {insp.status === 'inspection' && (
                    <button
                      onClick={() => showToast('Joint inspection confirmed! SMS notice dispatched to factory safety officer.')}
                      className="btn btn-primary btn-sm"
                      style={{ fontSize: '12px' }}
                    >
                      Confirm Site Readiness
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* DETAILS DRAWER */}
        <RightContextDrawer
          isOpen={!!selectedInsp}
          onClose={() => setSelectedInsp(null)}
          title={selectedInsp?.title}
          subtitle={`${selectedInsp?.id} • ${selectedInsp?.scheduledDate}`}
          width="500px"
        >
          {selectedInsp && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: 6 }}>
                  JOINT INSPECTOR TASKFORCE
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {selectedInsp.officers?.map((off, idx) => (
                    <div key={idx} style={{ padding: '10px 12px', borderRadius: 6, backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', fontSize: '12px' }}>
                      <div style={{ fontWeight: 600, color: '#0F172A' }}>{off.name}</div>
                      <div style={{ fontSize: '11px', color: '#64748B' }}>{off.role}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: 6 }}>
                  STATUTORY AUDIT CRITERIA CHECKLIST
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {selectedInsp.checklists?.map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: '10px 12px',
                        borderRadius: 6,
                        backgroundColor: '#FFFFFF',
                        border: '1px solid #E2E8F0',
                        fontSize: '12px'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ fontWeight: 500, color: '#0F172A' }}>{item.item}</span>
                        {item.passed ? (
                          <span style={{ color: '#16A34A', fontWeight: 700, fontSize: '11px' }}>✓ Compliant</span>
                        ) : (
                          <span style={{ color: '#EA580C', fontWeight: 700, fontSize: '11px' }}>● Pending Proof</span>
                        )}
                      </div>
                      {item.note && (
                        <div style={{ fontSize: '11px', color: '#EA580C', marginTop: 4 }}>{item.note}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </RightContextDrawer>

        {/* SCHEDULE JOINT INSPECTION MODAL */}
        <Modal
          isOpen={scheduleModalOpen}
          onClose={() => setScheduleModalOpen(false)}
          title="Schedule Consolidated Joint Field Audit"
          subtitle="Mandated single-visit joint audit under Maharashtra Right to Services Act 2015."
          footer={
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => setScheduleModalOpen(false)} className="btn btn-secondary btn-sm">
                Cancel
              </button>
              <button
                onClick={() => {
                  setScheduleModalOpen(false);
                  showToast('Joint inspection requested! Department officers alerted for slot confirmation.');
                }}
                className="btn btn-primary btn-sm"
              >
                Submit Inspection Booking
              </button>
            </div>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div className="form-group">
              <label className="form-label">Select Manufacturing Plant / Plot</label>
              <input
                type="text"
                className="form-input"
                defaultValue="GreenChem Chemical Plant • Plot C-14, MIDC Butibori, Nagpur"
                readOnly
              />
            </div>
            <div className="form-group">
              <label className="form-label">Preferred Date Slot</label>
              <input type="date" className="form-input" defaultValue="2026-09-18" />
            </div>
            <div style={{ padding: '10px 12px', borderRadius: '8px', backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE', fontSize: '12px', color: '#1E40AF' }}>
              ℹ️ Coordinated visit will assemble 1 DISH Safety Inspector, 1 MPCB Environmental Engineer, and 1 Municipal Fire Officer.
            </div>
          </div>
        </Modal>
      </PageContainer>
    </AppShell>
  );
}
