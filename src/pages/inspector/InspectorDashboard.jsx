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
  Sparkles,
  Eye,
  Send,
  Droplet,
  Flame,
  FileText
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import StatusChip from '../../components/ui/StatusChip';
import RightContextDrawer from '../../components/ui/RightContextDrawer';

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
    readiness: '94% Dossier Ready',
    hazards: 'Flammable Solvents (Class A), Dilute H2SO4, ZLD Evaporator Sludge',
    machinery: 'High-pressure reactors (15 Bar), Centrifuges, 350,000L Fire Hydrant Ring',
    pastAudits: 'Provisional CTE issued Aug 2026. Zero structural non-compliances reported.'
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
    readiness: '100% Ready',
    hazards: 'Superheated steam lines, LPG storage yard',
    machinery: 'Dual-fuel packaged boiler (5 Ton/hr), Hydraulic presses',
    pastAudits: 'Annual renewal inspection completed Aug 2025. Steam safety valve calibrated.'
  }
];

const UPCOMING_VISITS = [
  {
    id: 'INSP-2026-101',
    factoryName: 'Nagpur Precision Auto Castings Ltd',
    applicant: 'Anil Deshmukh',
    location: 'Plot A-12, MIDC Umred, Nagpur',
    gps: '20.8521° N, 79.3245° E (32 km away)',
    scheduledTime: 'Tomorrow at 10:30 AM',
    inspectionType: 'Induction Furnace & Ventilation Safety',
    departments: ['DISH', 'MPCB'],
    status: 'review',
    readiness: '88% Ready',
    hazards: 'Molten metal splatter, High voltage furnace busbars',
    machinery: '3.5 Ton Electric induction furnace, Overhead EOT crane',
    pastAudits: 'Initial plant layout approved July 2026.'
  },
  {
    id: 'INSP-2026-105',
    factoryName: 'Marathwada Bio-Agro Storage Silos',
    applicant: 'Sunil Patil',
    location: 'Plot D-4, Shendra DMIC Smart City',
    gps: '19.8821° N, 75.4812° E',
    scheduledTime: '10 Sep 2026 at 02:00 PM',
    inspectionType: 'Dust Explosion & Grain Handling Safety',
    departments: ['DISH', 'Fire Services'],
    status: 'review',
    readiness: '92% Ready',
    hazards: 'Combustible grain dust, Nitrogen purging systems',
    machinery: 'Pneumatic conveyors, High-capacity grain bucket elevators',
    pastAudits: 'New facility pre-commissioning review.'
  }
];

export default function InspectorDashboard(props) {
  const navigate = useNavigate();
  const [scheduleTab, setScheduleTab] = useState('TODAY');
  const [selectedVisit, setSelectedVisit] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4500);
  };

  const currentVisits = scheduleTab === 'TODAY' ? TODAY_VISITS : UPCOMING_VISITS;

  const handleOpenBrief = (visit) => {
    setSelectedVisit(visit);
    setDrawerOpen(true);
  };

  return (
    <AppShell breadcrumbs={['Inspector Portal', 'Field Workspace']} portal="inspector" {...props}>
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

        {/* 4 INSPECTOR PRODUCTIVITY KPI CARDS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: 42, height: 42, borderRadius: 8, backgroundColor: 'rgba(15, 46, 92, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0F2E5C' }}>
              <Calendar size={20} />
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>TODAY'S VISITS</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A' }}>
                2 Audits <span style={{ fontSize: '12px', fontWeight: 400, color: '#10B981' }}>100% Geofenced</span>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: 42, height: 42, borderRadius: 8, backgroundColor: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10B981' }}>
              <CheckCircle2 size={20} />
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>COMPLETED THIS MONTH</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A' }}>
                14 Units <span style={{ fontSize: '12px', fontWeight: 400, color: '#10B981' }}>94.2% Compliant</span>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: 42, height: 42, borderRadius: 8, backgroundColor: '#FFFBEB', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D97706' }}>
              <Camera size={20} />
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>GEOTAGGED PROOFS</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A' }}>
                42 Photos <span style={{ fontSize: '12px', fontWeight: 400, color: '#64748B' }}>SHA-256 Sealed</span>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: 42, height: 42, borderRadius: 8, backgroundColor: '#F8FAFC', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748B' }}>
              <Clock size={20} />
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>DISPATCH VELOCITY</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A' }}>
                4.8 Hours <span style={{ fontSize: '12px', fontWeight: 400, color: '#10B981' }}>vs 48h Limit</span>
              </div>
            </div>
          </div>
        </div>

        {/* TABBED SCHEDULE SELECTOR */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => setScheduleTab('TODAY')}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: scheduleTab === 'TODAY' ? 600 : 500,
                backgroundColor: scheduleTab === 'TODAY' ? '#0F2E5C' : '#FFFFFF',
                color: scheduleTab === 'TODAY' ? '#FFFFFF' : '#475569',
                border: scheduleTab === 'TODAY' ? '1px solid #0F2E5C' : '1px solid #E2E8F0',
                cursor: 'pointer',
                transition: 'all 150ms ease'
              }}
            >
              Today's Field Schedule ({TODAY_VISITS.length})
            </button>
            <button
              onClick={() => setScheduleTab('UPCOMING')}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: scheduleTab === 'UPCOMING' ? 600 : 500,
                backgroundColor: scheduleTab === 'UPCOMING' ? '#0F2E5C' : '#FFFFFF',
                color: scheduleTab === 'UPCOMING' ? '#FFFFFF' : '#475569',
                border: scheduleTab === 'UPCOMING' ? '1px solid #0F2E5C' : '1px solid #E2E8F0',
                cursor: 'pointer',
                transition: 'all 150ms ease'
              }}
            >
              Upcoming 48-Hour Pipeline ({UPCOMING_VISITS.length})
            </button>
          </div>

          <span style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#10B981', display: 'inline-block' }} />
            GPS Geofenced • High Precision Differential GNSS
          </span>
        </div>

        {/* SCHEDULE CARDS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {currentVisits.map((visit) => (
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
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#0F2E5C', fontFamily: 'var(--font-mono)' }}>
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
                  <div style={{ fontSize: '15px', fontWeight: 700, color: '#0F2E5C', fontFamily: 'var(--font-mono)' }}>
                    {visit.scheduledTime}
                  </div>
                  <div style={{ fontSize: '11px', color: '#16A34A', fontWeight: 600, marginTop: 2 }}>
                    {visit.readiness}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '12px', color: '#475569', backgroundColor: '#F8FAFC', padding: '10px 14px', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                <MapPin size={15} color="#0F2E5C" style={{ flexShrink: 0 }} />
                <span>{visit.location}</span>
                <span style={{ color: '#0F2E5C', fontWeight: 600, marginLeft: 'auto' }}>({visit.gps})</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '12px', borderTop: '1px solid #F1F5F9', flexWrap: 'wrap', gap: '10px' }}>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {visit.departments.map((d, i) => (
                    <span key={i} style={{ padding: '2px 8px', borderRadius: 4, backgroundColor: 'rgba(15, 46, 92, 0.08)', color: '#0F2E5C', fontSize: '11px', fontWeight: 600 }}>
                      {d}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => handleOpenBrief(visit)}
                    className="btn btn-secondary btn-sm"
                    style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                  >
                    <Eye size={13} />
                    <span>Audit Brief</span>
                  </button>
                  <button
                    onClick={() => showToast(`GPS routing initialized to ${visit.location}. Turn-by-turn guidance active.`)}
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
                    <span>Launch Workspace</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CONTEXTUAL AUDIT BRIEF DRAWER */}
        {selectedVisit && (
          <RightContextDrawer
            isOpen={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            title={selectedVisit.id}
            subtitle={selectedVisit.factoryName}
            width="480px"
            tabs={[
              { id: 'brief', label: 'Site Brief' },
              { id: 'hazards', label: 'Chemicals & Hazards' },
              { id: 'history', label: 'Prior History' }
            ]}
            activeTab="brief"
            onTabChange={() => {}}
            footer={
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                <span style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
                  GNSS: {selectedVisit.gps}
                </span>
                <button
                  onClick={() => {
                    setDrawerOpen(false);
                    navigate('/inspector/workspace');
                  }}
                  className="btn btn-primary btn-sm"
                  style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <FileCheck size={13} />
                  <span>Start Audit Check</span>
                </button>
              </div>
            }
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ padding: '12px 14px', borderRadius: '8px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>LOCATION & ACCESS</div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A', marginTop: 4 }}>{selectedVisit.location}</div>
                <div style={{ fontSize: '12px', color: '#0F2E5C', marginTop: 2 }}>{selectedVisit.gps}</div>
              </div>

              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', marginBottom: 4 }}>IDENTIFIED HAZARDS</div>
                <div style={{ fontSize: '12px', color: '#1E293B', backgroundColor: '#FEF2F2', border: '1px solid #FECACA', padding: '10px 12px', borderRadius: '8px' }}>
                  {selectedVisit.hazards}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', marginBottom: 4 }}>MACHINERY & INFRASTRUCTURE</div>
                <div style={{ fontSize: '12px', color: '#334155', backgroundColor: 'rgba(15, 46, 92, 0.06)', border: '1px solid #CBD5E1', padding: '10px 12px', borderRadius: '8px' }}>
                  {selectedVisit.machinery}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', marginBottom: 4 }}>PRIOR AUDIT RECORD</div>
                <p style={{ fontSize: '12px', color: '#475569', lineHeight: 1.5 }}>
                  {selectedVisit.pastAudits}
                </p>
              </div>
            </div>
          </RightContextDrawer>
        )}
      </PageContainer>
    </AppShell>
  );
}
