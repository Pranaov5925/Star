import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Wrench,
  Camera,
  CheckCircle2,
  AlertTriangle,
  FileCheck,
  ShieldCheck,
  ArrowRight,
  UploadCloud,
  Check,
  MapPin,
  Clock,
  Sparkles,
  Droplet,
  Flame,
  Zap,
  Image as ImageIcon
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import StatusChip from '../../components/ui/StatusChip';
import Modal from '../../components/ui/Modal';

const CHECKLIST_SECTIONS = [
  {
    id: 'sec-fire',
    title: '1. Fire Safety & Life Safety Infrastructure',
    icon: Flame,
    items: [
      { id: 'c1', text: '6-meter peripheral all-weather fire tender driveway unobstructed', checked: true, photo: 'Driveway_North.jpg' },
      { id: 'c2', text: 'Static underground fire water reservoir capacity (350,000L minimum)', checked: true, photo: 'Static_Tank_Gauge.jpg' },
      { id: 'c3', text: 'Hydrant ring main pressure test at 7.0 Bar static output', checked: false, note: 'Hydrant test in progress with Chief Fire Officer.' }
    ]
  },
  {
    id: 'sec-env',
    title: '2. Environmental & ZLD Effluent Containment',
    icon: Droplet,
    items: [
      { id: 'c4', text: 'Zero Liquid Discharge (ZLD) impermeable secondary containment dyke wall', checked: true, photo: 'ZLD_Containment.jpg' },
      { id: 'c5', text: 'Continuous Online Effluent Telemetry (CEMS) sensor connected to MPCB servers', checked: true, photo: 'CEMS_Telemetry_Screen.jpg' },
      { id: 'c6', text: 'Hazardous waste storage shed with impervious concrete floor & leachate drain', checked: true, photo: 'HazWaste_Shed.jpg' }
    ]
  },
  {
    id: 'sec-safety',
    title: '3. Factory Structural & Worker Safety (DISH)',
    icon: ShieldCheck,
    items: [
      { id: 'c7', text: 'Emergency egress exits equipped with 2-hour fire-rated push-bar doors', checked: true, photo: 'Exit_Door_East.jpg' },
      { id: 'c8', text: 'Machinery danger zones fitted with interlocked physical safety guards', checked: true, photo: 'Machine_Guard_Bay3.jpg' },
      { id: 'c9', text: 'First-aid stations and certified occupational health center ready on-site', checked: false, note: 'First-aid box stocked, awaiting medical staff badge.' }
    ]
  }
];

export default function InspectorWorkspacePage(props) {
  const navigate = useNavigate();
  const [sections, setSections] = useState(CHECKLIST_SECTIONS);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4500);
  };

  const toggleCheck = (secId, itemId) => {
    setSections((prev) =>
      prev.map((sec) => {
        if (sec.id !== secId) return sec;
        return {
          ...sec,
          items: sec.items.map((item) => {
            if (item.id !== itemId) return item;
            return { ...item, checked: !item.checked };
          })
        };
      })
    );
  };

  const handleAttachPhoto = () => {
    if (activeItem) {
      setSections((prev) =>
        prev.map((sec) => {
          if (sec.id !== activeItem.secId) return sec;
          return {
            ...sec,
            items: sec.items.map((item) => {
              if (item.id !== activeItem.itemId) return item;
              return { ...item, photo: `Proof_GPS_${Date.now().toString().slice(-4)}.jpg`, checked: true };
            })
          };
        })
      );
    }
    setPhotoModalOpen(false);
    showToast('Geotagged photographic evidence stamped with GPS coordinates and attached!');
  };

  const totalItems = sections.reduce((acc, s) => acc + s.items.length, 0);
  const checkedItems = sections.reduce(
    (acc, s) => acc + s.items.filter((i) => i.checked).length,
    0
  );
  const progressPct = Math.round((checkedItems / totalItems) * 100);

  return (
    <AppShell breadcrumbs={['Inspector Portal', 'On-Site Inspection Workspace']} portal="inspector" {...props}>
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
          badge="GPS-VERIFIED AUDIT IN PROGRESS"
          title="GreenChem Chemical Plant — On-Site Audit Workspace"
          description="Plot C-14, Butibori Phase II, Nagpur MIDC • GPS Verified at 20.9234° N, 79.0123° E (Differential GNSS Locked)"
          primaryAction={{
            label: 'Submit Inspection Report',
            icon: FileCheck,
            onClick: () => navigate('/inspector/report')
          }}
        />

        {/* AUDIT STATUS METRIC STRIP */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginBottom: '20px' }}>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>CHECKLIST PROGRESS</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#2563EB', marginTop: 2 }}>
              {checkedItems} of {totalItems} <span style={{ fontSize: '12px', fontWeight: 400, color: '#64748B' }}>({progressPct}%)</span>
            </div>
            <div style={{ width: '100%', height: '6px', backgroundColor: '#F1F5F9', borderRadius: '4px', marginTop: 8, overflow: 'hidden' }}>
              <div style={{ width: `${progressPct}%`, height: '100%', backgroundColor: '#2563EB', borderRadius: '4px', transition: 'width 200ms ease' }} />
            </div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>GEOTAGGED PHOTOS</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#16A34A', marginTop: 2 }}>
              7 Photos <span style={{ fontSize: '12px', fontWeight: 400, color: '#64748B' }}>Cryptographic Hash</span>
            </div>
            <div style={{ fontSize: '11px', color: '#64748B', marginTop: 6 }}>SHA-256 Tamper Protected</div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>SAFETY COMPLIANCE</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#16A34A', marginTop: 2 }}>
              94% Compliant <span style={{ fontSize: '12px', fontWeight: 400, color: '#16A34A' }}>Satisfactory</span>
            </div>
            <div style={{ fontSize: '11px', color: '#64748B', marginTop: 6 }}>Minor first-aid badge pending</div>
          </div>

          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>FORM 4 READINESS</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#10B981', marginTop: 2 }}>
              Eligible <span style={{ fontSize: '12px', fontWeight: 400, color: '#64748B' }}>Post-Submission</span>
            </div>
            <div style={{ fontSize: '11px', color: '#64748B', marginTop: 6 }}>Instant Dispatch to Scrutiny</div>
          </div>
        </div>

        {/* CHECKLIST SECTIONS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {sections.map((sec) => {
            const Icon = sec.icon;
            return (
              <div
                key={sec.id}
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
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: '#EFF6FF', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={18} />
                  </div>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#0F172A' }}>
                    {sec.title}
                  </h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {sec.items.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        padding: '14px 16px',
                        borderRadius: '10px',
                        backgroundColor: item.checked ? '#F8FAFC' : '#FFFFFF',
                        border: item.checked ? '1px solid #CBD5E1' : '1px solid #E2E8F0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '16px',
                        flexWrap: 'wrap'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', flex: 1 }}>
                        <input
                          type="checkbox"
                          checked={item.checked}
                          onChange={() => toggleCheck(sec.id, item.id)}
                          style={{ width: '18px', height: '18px', marginTop: '2px', cursor: 'pointer' }}
                        />
                        <div>
                          <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>
                            {item.text}
                          </div>
                          {item.note && (
                            <div style={{ fontSize: '11px', color: '#D97706', marginTop: 4, display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <AlertTriangle size={12} />
                              <span>{item.note}</span>
                            </div>
                          )}
                          {item.photo && (
                            <div style={{ fontSize: '11px', color: '#16A34A', marginTop: 4, display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <Camera size={12} />
                              <span>Geotagged Proof: {item.photo} (GPS Geofenced)</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setActiveItem({ secId: sec.id, itemId: item.id });
                          setPhotoModalOpen(true);
                        }}
                        className="btn btn-secondary btn-sm"
                        style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', padding: '4px 10px' }}
                      >
                        <Camera size={13} />
                        <span>{item.photo ? 'Retake Photo' : 'Capture Photo'}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* PHOTO UPLOAD MODAL */}
        <Modal
          isOpen={photoModalOpen}
          onClose={() => setPhotoModalOpen(false)}
          title="Attach Geotagged Photographic Proof"
          subtitle="Photo evidence is stamped with GPS coordinates, ISO timestamp, and inspector cryptographic hash."
          footer={
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', width: '100%' }}>
              <button onClick={() => setPhotoModalOpen(false)} className="btn btn-secondary btn-sm">
                Cancel
              </button>
              <button onClick={handleAttachPhoto} className="btn btn-primary btn-sm" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Camera size={13} />
                <span>Upload Geotagged Photo</span>
              </button>
            </div>
          }
        >
          <div style={{ padding: '24px', border: '2px dashed #CBD5E1', borderRadius: '12px', textAlign: 'center', backgroundColor: '#F8FAFC' }}>
            <Camera size={32} color="#2563EB" style={{ margin: '0 auto 8px auto' }} />
            <div style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A' }}>Capture On-Site Photo with Camera</div>
            <div style={{ fontSize: '11px', color: '#64748B', marginTop: 4 }}>Auto-geotags: 20.9234° N, 79.0123° E • Butibori MIDC</div>
          </div>
        </Modal>
      </PageContainer>
    </AppShell>
  );
}
