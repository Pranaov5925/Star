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
  AlertTriangle
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import StatusChip from '../../components/ui/StatusChip';
import Modal from '../../components/ui/Modal';

const INSPECTIONS = [
  {
    id: 'INSP-2026-084',
    title: 'Joint Field Safety & Environmental Audit',
    departments: ['DISH (Safety)', 'MPCB (Pollution)', 'MFES (Fire Services)'],
    scheduledDate: 'Thursday, 10 Sep 2026 at 11:00 AM',
    leadInspector: 'Er. Rajesh Shinde (Joint Director DISH)',
    location: 'Plot C-14, Butibori Phase II, Nagpur (GPS: 20.9234° N, 79.0123° E)',
    status: 'inspection',
    checklistItems: 18,
    readinessScore: '94%',
    scope: 'Verification of 6m peripheral fire road, ZLD secondary containment lining, and worker emergency egress exits.'
  },
  {
    id: 'INSP-2026-041',
    title: '33kV Substation & Transformer Pre-Commissioning Check',
    departments: ['MSEDCL (Power)', 'Chief Electrical Inspectorate'],
    scheduledDate: 'Completed on 18 Aug 2026',
    leadInspector: 'P. V. Kulkarni (Executive Engineer)',
    location: 'Plot C-14 Substation Yard',
    status: 'completed',
    checklistItems: 12,
    readinessScore: '100%',
    scope: 'Transformer insulation resistance test, earth pit resistance (<1.0 Ohm), and lightning arrester inspection.'
  }
];

export default function InspectionsPage(props) {
  const navigate = useNavigate();
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);

  return (
    <AppShell breadcrumbs={['Dashboard', 'Inspections & Audits']} portal="entrepreneur" {...props}>
      <PageContainer>
        
                {/* STREAMLINED HEADER */}
        <PageHeader
          badge="ON-SITE VERIFICATION"
          title="Joint Field Inspections & Safety Audits"
          description="Coordinated joint inspections between MPCB, DISH, and Fire Services with GPS geofencing and zero repeated audits."
          primaryAction={{
            label: 'Schedule Joint Inspection',
            icon: Calendar,
            onClick: () => setScheduleModalOpen(true)
          }}
        />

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
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                      {insp.id}
                    </span>
                    <StatusChip status={insp.status} size="sm" />
                  </div>
                  <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#0F172A' }}>
                    {insp.title}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: 4, flexWrap: 'wrap' }}>
                    {insp.departments.map((d, i) => (
                      <span key={i} style={{ padding: '2px 8px', borderRadius: 4, backgroundColor: '#EFF6FF', color: '#2563EB', fontSize: '11px', fontWeight: 600 }}>
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A', fontFamily: 'var(--font-mono)' }}>
                    {insp.scheduledDate}
                  </div>
                  <div style={{ fontSize: '12px', color: '#64748B', marginTop: 2 }}>
                    Lead: {insp.leadInspector}
                  </div>
                </div>
              </div>

              <div style={{ padding: '12px 16px', borderRadius: '10px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', fontSize: '13px', color: '#475569', lineHeight: 1.5 }}>
                <strong>Statutory Scope:</strong> {insp.scope}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '12px', borderTop: '1px solid #F1F5F9' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '12px', color: '#64748B' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={14} color="#64748B" />
                    <span>{insp.location}</span>
                  </span>
                  <span style={{ color: '#16A34A', fontWeight: 600 }}>
                    ✓ Readiness: {insp.readinessScore}
                  </span>
                </div>

                <button
                  onClick={() => alert(`Opening checklist for ${insp.id}`)}
                  className="btn btn-primary btn-sm"
                  style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <FileCheck size={14} />
                  <span>Inspect Audit Checklist</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* SCHEDULE MODAL */}
        <Modal
          isOpen={scheduleModalOpen}
          onClose={() => setScheduleModalOpen(false)}
          title="Schedule Joint Statutory Field Inspection"
          subtitle="Select desired dates. The platform coordinates availability across MPCB, DISH and Fire Services."
          footer={
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => setScheduleModalOpen(false)} className="btn btn-secondary btn-sm">
                Cancel
              </button>
              <button
                onClick={() => {
                  alert('Joint inspection request sent to District Collector & Department Heads.');
                  setScheduleModalOpen(false);
                }}
                className="btn btn-primary btn-sm"
              >
                Book Joint Slot
              </button>
            </div>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Preferred Audit Date</label>
              <input type="date" className="form-input" defaultValue="2026-09-15" />
            </div>
            <div className="form-group">
              <label className="form-label">Participating State Authorities</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '13px' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input type="checkbox" defaultChecked /> Directorate of Industrial Safety & Health (DISH)
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input type="checkbox" defaultChecked /> Maharashtra Pollution Control Board (MPCB)
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input type="checkbox" defaultChecked /> Directorate of Maharashtra Fire Services
                </label>
              </div>
            </div>
          </div>
        </Modal>

      </PageContainer>
    </AppShell>
  );
}
