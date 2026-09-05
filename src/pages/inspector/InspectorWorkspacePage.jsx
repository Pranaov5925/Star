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
  Zap
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHero from '../../components/layout/PageHero';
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

  const totalItems = sections.reduce((acc, s) => acc + s.items.length, 0);
  const checkedItems = sections.reduce(
    (acc, s) => acc + s.items.filter((i) => i.checked).length,
    0
  );
  const progressPct = Math.round((checkedItems / totalItems) * 100);

  return (
    <AppShell breadcrumbs={['Inspector Portal', 'On-Site Inspection Workspace']} portal="inspector" {...props}>
      <PageContainer>
        
        {/* HERO */}
        <PageHero
          badge="GPS-VERIFIED AUDIT IN PROGRESS"
          title="GreenChem Chemical Plant — On-Site Audit Workspace"
          subtitle="Plot C-14, Butibori Phase II, Nagpur MIDC • GPS Verified at 20.9234° N, 79.0123° E"
          status="inspection"
          actions={[
            { label: 'Submit Inspection Report', icon: FileCheck, onClick: () => navigate('/inspector/report'), primary: true }
          ]}
          metrics={[
            { label: 'CHECKLIST PROGRESS', value: `${checkedItems} of ${totalItems} (${progressPct}%)`, color: '#2563EB', sub: 'Live Digital Sync' },
            { label: 'GEOTAGGED PHOTOS', value: '6 Photos Uploaded', color: '#16A34A', sub: 'Cryptographic Hash' },
            { label: 'SAFETY STATUS', value: '94% Compliant', color: '#16A34A', sub: 'Minor Rectifications' },
            { label: 'FORM 4 READY', value: 'Yes', color: '#16A34A', sub: 'Eligible upon Submission' }
          ]}
        />

        {/* PROGRESS BAR STRIP */}
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 600, color: '#0F172A', marginBottom: 6 }}>
              <span>Overall Statutory Audit Completion</span>
              <span style={{ color: '#2563EB', fontFamily: 'var(--font-mono)' }}>{progressPct}%</span>
            </div>
            <div style={{ width: '100%', height: '8px', backgroundColor: '#F1F5F9', borderRadius: '9999px', overflow: 'hidden' }}>
              <div style={{ width: `${progressPct}%`, height: '100%', backgroundColor: '#2563EB', borderRadius: '9999px', transition: 'width 200ms ease' }} />
            </div>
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
                        backgroundColor: item.checked ? '#F0FDF4' : '#F8FAFC',
                        border: item.checked ? '1px solid #BBF7D0' : '1px solid #E2E8F0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '16px',
                        transition: 'all 150ms ease'
                      }}
                    >
                      <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', flex: 1 }}>
                        <input
                          type="checkbox"
                          checked={item.checked}
                          onChange={() => toggleCheck(sec.id, item.id)}
                          style={{ width: '18px', height: '18px', accentColor: '#2563EB', cursor: 'pointer' }}
                        />
                        <span style={{ fontSize: '13px', fontWeight: 500, color: '#0F172A', lineHeight: 1.4 }}>
                          {item.text}
                        </span>
                      </label>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {item.photo ? (
                          <span style={{ fontSize: '11px', color: '#16A34A', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-mono)' }}>
                            <Camera size={13} />
                            <span>{item.photo}</span>
                          </span>
                        ) : (
                          <button
                            onClick={() => { setActiveItem(item); setPhotoModalOpen(true); }}
                            className="btn btn-secondary btn-sm"
                            style={{ fontSize: '11px', padding: '4px 8px', display: 'flex', alignItems: 'center', gap: 4 }}
                          >
                            <Camera size={13} />
                            <span>Capture Photo</span>
                          </button>
                        )}
                      </div>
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
          subtitle="Photo evidence is stamped with GPS coordinates, ISO timestamp and inspector cryptographic hash."
          footer={
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => setPhotoModalOpen(false)} className="btn btn-secondary btn-sm">
                Cancel
              </button>
              <button
                onClick={() => {
                  alert('Photo evidence attached and verified by AI.');
                  setPhotoModalOpen(false);
                }}
                className="btn btn-primary btn-sm"
              >
                Upload Geotagged Photo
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
