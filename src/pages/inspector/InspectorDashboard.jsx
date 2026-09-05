import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Wrench,
  MapPin,
  Calendar,
  CheckCircle2,
  Clock,
  Camera,
  FileCheck,
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  Navigation,
  Sparkles
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import StatusChip from '../../components/ui/StatusChip';

const TODAY_VISITS = [
  {
    id: 'INSP-2026-084',
    factoryName: 'GreenChem Chemical Manufacturing Plant',
    applicant: 'Vikram Joshi (Director)',
    location: 'Plot C-14, Butibori Phase II, Nagpur MIDC',
    gps: '20.9234° N, 79.0123° E (1.2 km away)',
    scheduledTime: 'Today at 11:00 AM',
    inspectionType: 'Joint Safety & ZLD Effluent Verification',
    departments: ['DISH', 'MPCB', 'Fire Services'],
    status: 'inspection',
    readiness: '94% Dossier Ready'
  },
  {
    id: 'INSP-2026-092',
    factoryName: 'Vidarbha Engineering Components Unit 4',
    applicant: 'S. N. Mahajan',
    location: 'Plot B-8, Hingna MIDC, Nagpur',
    gps: '21.0945° N, 78.9812° E (14 km away)',
    scheduledTime: 'Today at 03:30 PM',
    inspectionType: 'Boiler & High Pressure Vessel Hydro-Test',
    departments: ['DISH Directorate of Steam Boilers'],
    status: 'inspection',
    readiness: '100% Ready'
  }
];

export default function InspectorDashboard(props) {
  const navigate = useNavigate();

  return (
    <AppShell breadcrumbs={['Inspector Portal', 'Field Workspace']} portal="inspector" {...props}>
      <PageContainer>
        
                {/* STREAMLINED HEADER */}
        <PageHeader
          badge="FIELD SAFETY & ENVIRONMENTAL TASKFORCE"
          title="Er. Rajesh Shinde — Senior Field Inspector Cockpit"
          description="Directorate of Industrial Safety & Health (DISH) • Nagpur Zone • Coordinated field audit schedule and GPS-verified inspection tasks."
          primaryAction={{
            label: 'Start Active Inspection',
            icon: Navigation,
            onClick: () => navigate('/inspector/workspace')
          }}
          secondaryActions={[
            {
              label: 'Submit Inspection Report',
              icon: FileCheck,
              onClick: () => navigate('/inspector/report')
            }
          ]}
        />

        {/* TODAY'S ASSIGNED VISITS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#0F172A' }}>
              Today's Field Inspection Schedule
            </h3>
            <span style={{ fontSize: '12px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
              GPS Location Verified
            </span>
          </div>

          {TODAY_VISITS.map((visit) => (
            <div
              key={visit.id}
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '16px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 4 }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                      {visit.id}
                    </span>
                    <StatusChip status="inspection" size="sm" />
                  </div>
                  <h4 style={{ fontSize: '18px', fontWeight: 600, color: '#0F172A' }}>
                    {visit.factoryName}
                  </h4>
                  <div style={{ fontSize: '13px', color: '#64748B', marginTop: 2 }}>
                    Applicant: {visit.applicant} • {visit.inspectionType}
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                    {visit.scheduledTime}
                  </div>
                  <div style={{ fontSize: '11px', color: '#16A34A', fontWeight: 600, marginTop: 2 }}>
                    {visit.readiness}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '12px', color: '#475569', backgroundColor: '#F8FAFC', padding: '10px 14px', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                <MapPin size={15} color="#2563EB" style={{ flexShrink: 0 }} />
                <span>{visit.location}</span>
                <span style={{ color: '#2563EB', fontWeight: 600, marginLeft: 'auto' }}>({visit.gps})</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '12px', borderTop: '1px solid #F1F5F9' }}>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {visit.departments.map((d, i) => (
                    <span key={i} style={{ padding: '2px 8px', borderRadius: 4, backgroundColor: '#EFF6FF', color: '#2563EB', fontSize: '11px', fontWeight: 600 }}>
                      {d}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => alert(`Starting GPS navigation to ${visit.location}`)}
                    className="btn btn-secondary btn-sm"
                    style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                  >
                    <Navigation size={13} />
                    <span>Navigate</span>
                  </button>
                  <button
                    onClick={() => navigate('/inspector/workspace')}
                    className="btn btn-primary btn-sm"
                    style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                  >
                    <FileCheck size={14} />
                    <span>Launch Audit Workspace</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </PageContainer>
    </AppShell>
  );
}
