import React, { useState, useEffect } from 'react';
import {
  ClipboardList, X, ChevronRight, CheckCircle2, AlertCircle,
  Clock, Building2, Droplet, Flame, Zap, Factory, Sparkles,
  ArrowRight, Download, MapPin, Layers
} from 'lucide-react';

/* ================================================================
   APPROVAL CHECKLIST GENERATOR
   Generates a personalized, sector+location+scale-aware checklist
   of all NOCs, licences, and inspections required.
   ================================================================ */

const SECTOR_CLEARANCES = {
  chemical: {
    label: 'Chemical / Specialty Chemicals',
    icon: '⚗️',
    color: '#DC2626',
    clearances: [
      { id: 'MPCB-CTE', dept: 'MPCB', name: 'Consent to Establish (CTE)', law: 'Water Act 1974 Sec 25 + Air Act 1981 Sec 21', sla: '45 days', mandatory: true, category: 'Environmental' },
      { id: 'MPCB-HW', dept: 'MPCB', name: 'Hazardous Waste Authorization', law: 'Hazardous Waste Rules 2016 Rule 6', sla: '30 days', mandatory: true, category: 'Environmental' },
      { id: 'DISH-BP', dept: 'DISH', name: 'Factory Building Plan Approval', law: 'Factories Act 1948 Sec 6', sla: '30 days', mandatory: true, category: 'Safety' },
      { id: 'DISH-LIC', dept: 'DISH', name: 'Factory Licence (Form 6)', law: 'Maharashtra Factory Rules 1963 Rule 4(1)', sla: '21 days', mandatory: true, category: 'Safety' },
      { id: 'MFES-NOC', dept: 'MFES', name: 'Fire NOC (Class A Flammables)', law: 'Maharashtra Fire Prevention Act 2006', sla: '21 days', mandatory: true, category: 'Fire Safety' },
      { id: 'PESO-LIC', dept: 'PESO', name: 'Petroleum Storage Licence', law: 'Petroleum Act 1934 + PESO Rules', sla: '60 days', mandatory: true, category: 'Safety' },
      { id: 'MSEDCL-HT', dept: 'MSEDCL', name: '33kV HT Power Connection Feasibility', law: 'Maharashtra Electricity Regulatory Commission', sla: '30 days', mandatory: true, category: 'Utilities' },
      { id: 'PCB-CTO', dept: 'MPCB', name: 'Consent to Operate (CTO) — Post-Construction', law: 'Water Act 1974 Sec 26', sla: '45 days', mandatory: true, category: 'Environmental' },
      { id: 'MIDC-PLOT', dept: 'MIDC', name: 'Industrial Plot Allotment & Lease Deed', law: 'MIDC Disposal of Land Regulations 1975', sla: '15 days', mandatory: true, category: 'Land' },
    ]
  },
  pharma: {
    label: 'Pharmaceuticals / Biotech',
    icon: '💊',
    color: '#7C3AED',
    clearances: [
      { id: 'MPCB-CTE', dept: 'MPCB', name: 'Consent to Establish (CTE)', law: 'Water Act 1974 Sec 25', sla: '45 days', mandatory: true, category: 'Environmental' },
      { id: 'FDA-MFG', dept: 'FDA Maharashtra', name: 'Drug Manufacturing Licence (Form 25)', law: 'Drugs & Cosmetics Act 1940', sla: '90 days', mandatory: true, category: 'Regulatory' },
      { id: 'DISH-BP', dept: 'DISH', name: 'Factory Building Plan Approval', law: 'Factories Act 1948 Sec 6', sla: '30 days', mandatory: true, category: 'Safety' },
      { id: 'MFES-NOC', dept: 'MFES', name: 'Fire NOC', law: 'Maharashtra Fire Prevention Act 2006', sla: '21 days', mandatory: true, category: 'Fire Safety' },
      { id: 'MSEDCL-HT', dept: 'MSEDCL', name: 'HT Power Connection', law: 'MERC Regulations', sla: '30 days', mandatory: true, category: 'Utilities' },
      { id: 'MJP-WATER', dept: 'MJP / MIDC', name: 'Industrial Water Connection', law: 'MIDC Water Supply Regulations', sla: '21 days', mandatory: true, category: 'Utilities' },
    ]
  },
  automotive: {
    label: 'Automotive / Engineering',
    icon: '🚗',
    color: '#1D4ED8',
    clearances: [
      { id: 'MPCB-CTE', dept: 'MPCB', name: 'Consent to Establish (CTE) — Orange Category', law: 'Water Act 1974 Sec 25', sla: '30 days', mandatory: true, category: 'Environmental' },
      { id: 'DISH-BP', dept: 'DISH', name: 'Factory Building Plan Approval', law: 'Factories Act 1948 Sec 6', sla: '30 days', mandatory: true, category: 'Safety' },
      { id: 'DISH-PRESS', dept: 'DISH', name: 'High Pressure Vessel Registration', law: 'Indian Boilers Act 1923', sla: '21 days', mandatory: false, category: 'Safety' },
      { id: 'MFES-NOC', dept: 'MFES', name: 'Fire NOC', law: 'Maharashtra Fire Prevention Act 2006', sla: '21 days', mandatory: true, category: 'Fire Safety' },
      { id: 'MSEDCL-HT', dept: 'MSEDCL', name: 'HT Power Connection', law: 'MERC Regulations', sla: '30 days', mandatory: true, category: 'Utilities' },
      { id: 'MCA-INC', dept: 'MCA / ROC', name: 'Company/LLP Incorporation', law: 'Companies Act 2013', sla: '5 days', mandatory: true, category: 'Legal' },
    ]
  },
  textile: {
    label: 'Textiles / Technical Fabrics',
    icon: '🧵',
    color: '#059669',
    clearances: [
      { id: 'MPCB-CTE', dept: 'MPCB', name: 'Consent to Establish (CTE) — Green/Orange', law: 'Water Act 1974 Sec 25', sla: '30 days', mandatory: true, category: 'Environmental' },
      { id: 'DISH-BP', dept: 'DISH', name: 'Factory Building Plan Approval', law: 'Factories Act 1948 Sec 6', sla: '30 days', mandatory: true, category: 'Safety' },
      { id: 'MFES-NOC', dept: 'MFES', name: 'Fire NOC', law: 'Maharashtra Fire Prevention Act 2006', sla: '21 days', mandatory: true, category: 'Fire Safety' },
      { id: 'MSEDCL-HT', dept: 'MSEDCL', name: 'Power Connection (33kV/11kV)', law: 'MERC Regulations', sla: '30 days', mandatory: true, category: 'Utilities' },
      { id: 'PCB-ETP', dept: 'MPCB', name: 'Effluent Treatment Plant Clearance', law: 'Environment Protection Act 1986', sla: '30 days', mandatory: true, category: 'Environmental' },
    ]
  },
  food: {
    label: 'Agro / Food Processing',
    icon: '🌾',
    color: '#D97706',
    clearances: [
      { id: 'FSSAI', dept: 'FSSAI', name: 'Food Business Licence', law: 'Food Safety & Standards Act 2006', sla: '60 days', mandatory: true, category: 'Regulatory' },
      { id: 'MPCB-CTE', dept: 'MPCB', name: 'Consent to Establish (CTE) — Green Category', law: 'Water Act 1974 Sec 25', sla: '21 days', mandatory: true, category: 'Environmental' },
      { id: 'DISH-BP', dept: 'DISH', name: 'Factory Building Plan Approval', law: 'Factories Act 1948 Sec 6', sla: '30 days', mandatory: true, category: 'Safety' },
      { id: 'MFES-NOC', dept: 'MFES', name: 'Fire NOC', law: 'Maharashtra Fire Prevention Act 2006', sla: '21 days', mandatory: true, category: 'Fire Safety' },
      { id: 'APEDA', dept: 'APEDA / DGFT', name: 'Export Licence (if exporting)', law: 'Foreign Trade Policy 2023', sla: '30 days', mandatory: false, category: 'Trade' },
    ]
  },
  ev: {
    label: 'Electric Vehicles / Clean Tech',
    icon: '⚡',
    color: '#0F2E5C',
    clearances: [
      { id: 'MPCB-CTE', dept: 'MPCB', name: 'Consent to Establish (CTE)', law: 'Water Act 1974 Sec 25', sla: '30 days', mandatory: true, category: 'Environmental' },
      { id: 'DISH-BP', dept: 'DISH', name: 'Factory Building Plan Approval', law: 'Factories Act 1948 Sec 6', sla: '30 days', mandatory: true, category: 'Safety' },
      { id: 'CEA-HV', dept: 'Chief Electrical Inspector', name: 'HV Installation Safety Clearance', law: 'Central Electricity Authority Regulations 2010', sla: '21 days', mandatory: true, category: 'Safety' },
      { id: 'MSEDCL-HT', dept: 'MSEDCL', name: 'Dedicated 33kV Feeder Connection', law: 'MERC Regulations', sla: '30 days', mandatory: true, category: 'Utilities' },
      { id: 'MFES-NOC', dept: 'MFES', name: 'Fire NOC (Battery Storage)', law: 'Maharashtra Fire Prevention Act 2006', sla: '21 days', mandatory: true, category: 'Fire Safety' },
      { id: 'BIS-CERT', dept: 'BIS', name: 'BIS Product Certification (AIS standards)', law: 'Bureau of Indian Standards Act 2016', sla: '90 days', mandatory: false, category: 'Quality' },
    ]
  }
};

const SCALE_EXTRAS = {
  mega: [
    { id: 'MoEF-EIA', dept: 'MoEF&CC', name: 'Environmental Impact Assessment (EIA)', law: 'EIA Notification 2006 Category A/B', sla: '120 days', mandatory: true, category: 'Environmental' },
    { id: 'GOV-ANCHOR', dept: 'Industries Dept', name: 'Mega Project MoU with GoM', law: 'Maharashtra Industrial Policy 2023', sla: '30 days', mandatory: true, category: 'Government MoU' },
    { id: 'SEAC-EC', dept: 'State EAC', name: 'State Environment Appraisal Committee EC', law: 'EP Act 1986', sla: '90 days', mandatory: true, category: 'Environmental' },
  ],
  large: [
    { id: 'MoEF-B2', dept: 'SEIAA', name: 'State-Level EIA (Category B2)', law: 'EIA Notification 2006 Category B', sla: '60 days', mandatory: false, category: 'Environmental' },
  ],
  msme: []
};

const LOCATION_EXTRAS = {
  coastal: [
    { id: 'CRZ', dept: 'Maharashtra Coastal Zone Management', name: 'Coastal Regulation Zone (CRZ) NOC', law: 'CRZ Notification 2019', sla: '45 days', mandatory: true, category: 'Environmental' },
  ],
  forest: [
    { id: 'FOREST', dept: 'Forest Dept', name: 'Forest Land Diversion Clearance', law: 'Forest Conservation Act 1980', sla: '120 days', mandatory: true, category: 'Land' },
  ],
  midc: [],
  non_midc: [
    { id: 'NA-CONV', dept: 'Revenue / Collectorate', name: 'Non-Agricultural Land Conversion (NA)', law: 'Maharashtra Land Revenue Code 1966 Sec 44', sla: '30 days', mandatory: true, category: 'Land' },
    { id: 'TOWN-PLAN', dept: 'Town Planning Dept', name: 'Development Permission / Layout Approval', law: 'MRTP Act 1966', sla: '45 days', mandatory: true, category: 'Planning' },
  ]
};

const CATEGORY_COLORS = {
  Environmental: '#16A34A',
  Safety: '#DC2626',
  'Fire Safety': '#EA580C',
  Regulatory: '#7C3AED',
  Utilities: '#0369A1',
  Legal: '#0F2E5C',
  Land: '#D97706',
  Trade: '#0891B2',
  'Government MoU': '#D97706',
  Quality: '#475569',
  Planning: '#6366F1'
};

export default function ChecklistGeneratorModal({ onClose }) {
  const [step, setStep] = useState(1);
  const [sector, setSector] = useState('');
  const [scale, setScale] = useState('');
  const [location, setLocation] = useState('');
  const [cpcbCategory, setCpcbCategory] = useState('');
  const [generated, setGenerated] = useState(false);
  const [checklist, setChecklist] = useState([]);
  const [filterCategory, setFilterCategory] = useState('ALL');

  const generateChecklist = () => {
    const base = SECTOR_CLEARANCES[sector]?.clearances || [];
    const scaleExtras = SCALE_EXTRAS[scale] || [];
    const locationExtras = LOCATION_EXTRAS[location] || [];
    // Common to all
    const common = [
      { id: 'GST-REG', dept: 'GST Dept', name: 'GST Registration', law: 'GST Act 2017', sla: '7 days', mandatory: true, category: 'Legal' },
      { id: 'UDYAM', dept: 'MSME Ministry', name: 'Udyam Registration (MSME Portal)', law: 'MSMED Act 2006', sla: '1 day (Online)', mandatory: false, category: 'Legal' },
      { id: 'EPFO', dept: 'EPFO', name: 'Employees PF Registration', law: 'EPF & MP Act 1952', sla: '3 days', mandatory: true, category: 'Legal' },
      { id: 'ESIC', dept: 'ESIC', name: 'ESI Registration', law: 'ESI Act 1948', sla: '3 days', mandatory: true, category: 'Legal' },
    ];
    const combined = [...common, ...base, ...scaleExtras, ...locationExtras];
    // Deduplicate by id
    const seen = new Set();
    const deduped = combined.filter(c => { if (seen.has(c.id)) return false; seen.add(c.id); return true; });
    setChecklist(deduped);
    setGenerated(true);
    setStep(4);
  };

  const mandatoryCount = checklist.filter(c => c.mandatory).length;
  const optionalCount = checklist.filter(c => !c.mandatory).length;
  const categories = ['ALL', ...new Set(checklist.map(c => c.category))];
  const filtered = filterCategory === 'ALL' ? checklist : checklist.filter(c => c.category === filterCategory);

  const totalSLA = checklist.filter(c => c.mandatory).reduce((acc, c) => {
    const days = parseInt(c.sla);
    return acc + (isNaN(days) ? 0 : days);
  }, 0);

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
        maxWidth: step === 4 ? '900px' : '600px',
        maxHeight: '90vh',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* HEADER */}
        <div style={{
          padding: '20px 28px',
          borderBottom: '1px solid #E2E8F0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #0A2540 0%, #0F2E5C 100%)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: 42, height: 42, borderRadius: 10, backgroundColor: 'rgba(245,158,11,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ClipboardList size={22} color="#F59E0B" />
            </div>
            <div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: '#FFFFFF' }}>Approval Checklist Generator</div>
              <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: 2 }}>
                {step < 4 ? `Step ${step} of 3 — ` : ''}
                {step === 1 && 'Select your industrial sector'}
                {step === 2 && 'Project scale & CPCB category'}
                {step === 3 && 'Location & land type'}
                {step === 4 && `${checklist.length} clearances identified for your project`}
              </div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94A3B8', padding: 4 }}>
            <X size={20} />
          </button>
        </div>

        {/* STEP INDICATOR */}
        {step < 4 && (
          <div style={{ padding: '14px 28px', backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0', display: 'flex', gap: '8px' }}>
            {[1, 2, 3].map(s => (
              <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{
                  width: 24, height: 24, borderRadius: '50%',
                  backgroundColor: s < step ? '#16A34A' : s === step ? '#0F2E5C' : '#E2E8F0',
                  color: s <= step ? '#FFFFFF' : '#94A3B8',
                  fontSize: '11px', fontWeight: 700,
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  {s < step ? '✓' : s}
                </div>
                <span style={{ fontSize: '11px', color: s === step ? '#0F172A' : '#94A3B8', fontWeight: s === step ? 600 : 400 }}>
                  {s === 1 ? 'Sector' : s === 2 ? 'Scale' : 'Location'}
                </span>
                {s < 3 && <ChevronRight size={12} color="#CBD5E1" />}
              </div>
            ))}
          </div>
        )}

        {/* BODY */}
        <div style={{ flex: 1, overflowY: 'auto', padding: step === 4 ? '20px 24px' : '28px' }}>

          {/* STEP 1: SECTOR */}
          {step === 1 && (
            <div>
              <p style={{ fontSize: '13px', color: '#64748B', marginBottom: '20px' }}>
                Select your primary industrial sector to get the exact list of mandatory clearances.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '12px' }}>
                {Object.entries(SECTOR_CLEARANCES).map(([key, val]) => (
                  <button
                    key={key}
                    onClick={() => setSector(key)}
                    style={{
                      padding: '16px',
                      borderRadius: '12px',
                      border: `2px solid ${sector === key ? val.color : '#E2E8F0'}`,
                      backgroundColor: sector === key ? `${val.color}10` : '#FFFFFF',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 150ms ease',
                      display: 'flex', alignItems: 'center', gap: '12px'
                    }}
                  >
                    <span style={{ fontSize: '24px' }}>{val.icon}</span>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>{val.label}</div>
                      <div style={{ fontSize: '11px', color: '#64748B', marginTop: 2 }}>{val.clearances.length} clearances required</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: SCALE */}
          {step === 2 && (
            <div>
              <p style={{ fontSize: '13px', color: '#64748B', marginBottom: '20px' }}>
                Select your project investment scale. Larger projects attract additional state and central-level clearances.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { key: 'msme', label: 'MSME Unit', sub: 'Investment < ₹10 Crore', extra: 'No additional state EIA required' },
                  { key: 'large', label: 'Large Enterprise', sub: 'Investment ₹10 Cr – ₹500 Cr', extra: 'May require State-level EIA Category B2' },
                  { key: 'mega', label: 'Mega / Anchor Project', sub: 'Investment > ₹500 Crore', extra: 'MoEF EIA + GoM MoU required' }
                ].map(s => (
                  <button
                    key={s.key}
                    onClick={() => setScale(s.key)}
                    style={{
                      padding: '18px 20px',
                      borderRadius: '12px',
                      border: `2px solid ${scale === s.key ? '#0F2E5C' : '#E2E8F0'}`,
                      backgroundColor: scale === s.key ? 'rgba(15,46,92,0.06)' : '#FFFFFF',
                      cursor: 'pointer', textAlign: 'left', transition: 'all 150ms ease'
                    }}
                  >
                    <div style={{ fontWeight: 600, color: '#0F172A', fontSize: '14px' }}>{s.label}</div>
                    <div style={{ fontSize: '12px', color: '#64748B', marginTop: 4 }}>{s.sub}</div>
                    <div style={{ fontSize: '11px', color: scale === s.key ? '#0F2E5C' : '#94A3B8', marginTop: 6, fontFamily: 'var(--font-mono)' }}>
                      {s.extra}
                    </div>
                  </button>
                ))}
              </div>
              <div style={{ marginTop: '20px' }}>
                <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '8px' }}>
                  CPCB Pollution Category
                </label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {[{ key: 'red', label: '🔴 Red Category', sub: 'High pollution potential' },
                    { key: 'orange', label: '🟠 Orange Category', sub: 'Moderate pollution' },
                    { key: 'green', label: '🟢 Green Category', sub: 'Low/no pollution' }].map(c => (
                    <button
                      key={c.key}
                      onClick={() => setCpcbCategory(c.key)}
                      style={{
                        flex: 1, padding: '10px', borderRadius: '8px',
                        border: `2px solid ${cpcbCategory === c.key ? '#0F2E5C' : '#E2E8F0'}`,
                        backgroundColor: cpcbCategory === c.key ? 'rgba(15,46,92,0.05)' : '#FFFFFF',
                        cursor: 'pointer', fontSize: '12px', fontWeight: 600, color: '#0F172A'
                      }}
                    >
                      <div>{c.label}</div>
                      <div style={{ fontSize: '10px', color: '#64748B', fontWeight: 400, marginTop: 2 }}>{c.sub}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: LOCATION */}
          {step === 3 && (
            <div>
              <p style={{ fontSize: '13px', color: '#64748B', marginBottom: '20px' }}>
                Select your land type. Location determines additional clearances (NA conversion, CRZ, Forest, etc.)
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { key: 'midc', label: '🏭 MIDC Notified Industrial Area', sub: 'No NA conversion needed — fastest route', extra: 'Plot directly allotted by MIDC' },
                  { key: 'non_midc', label: '🏘️ Non-MIDC / Private Land', sub: 'NA conversion + Development Permission required', extra: '~45–60 extra days for land conversion' },
                  { key: 'coastal', label: '🌊 Coastal / CRZ Zone', sub: 'Coastal Regulation Zone NOC mandatory', extra: 'Adds ~45 days for CRZ clearance' },
                  { key: 'forest', label: '🌳 Forest Proximate Area', sub: 'Forest diversion clearance from MoEF', extra: 'Adds 90–120 days — plan well in advance' },
                ].map(l => (
                  <button
                    key={l.key}
                    onClick={() => setLocation(l.key)}
                    style={{
                      padding: '16px 20px',
                      borderRadius: '12px',
                      border: `2px solid ${location === l.key ? '#0F2E5C' : '#E2E8F0'}`,
                      backgroundColor: location === l.key ? 'rgba(15,46,92,0.05)' : '#FFFFFF',
                      cursor: 'pointer', textAlign: 'left', transition: 'all 150ms ease'
                    }}
                  >
                    <div style={{ fontWeight: 600, color: '#0F172A', fontSize: '14px' }}>{l.label}</div>
                    <div style={{ fontSize: '12px', color: '#64748B', marginTop: 4 }}>{l.sub}</div>
                    <div style={{ fontSize: '11px', color: location === l.key ? '#0F2E5C' : '#94A3B8', marginTop: 4, fontFamily: 'var(--font-mono)' }}>
                      {l.extra}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4: GENERATED CHECKLIST */}
          {step === 4 && (
            <div>
              {/* Summary stats */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px', marginBottom: '20px' }}>
                {[
                  { label: 'Total Clearances', value: checklist.length, color: '#0F2E5C' },
                  { label: 'Mandatory', value: mandatoryCount, color: '#DC2626' },
                  { label: 'Optional / Advisory', value: optionalCount, color: '#D97706' },
                  { label: 'Max Sequential SLA', value: `~${totalSLA}d`, color: '#16A34A', sub: 'With parallel processing' },
                ].map((s, i) => (
                  <div key={i} style={{ backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '14px' }}>
                    <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>{s.label.toUpperCase()}</div>
                    <div style={{ fontSize: '20px', fontWeight: 700, color: s.color, marginTop: 4 }}>{s.value}</div>
                    {s.sub && <div style={{ fontSize: '10px', color: '#94A3B8', marginTop: 2 }}>{s.sub}</div>}
                  </div>
                ))}
              </div>

              {/* AI Insight Banner */}
              <div style={{
                padding: '14px 16px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #0A2540, #0F2E5C)',
                marginBottom: '16px', display: 'flex', alignItems: 'flex-start', gap: '12px'
              }}>
                <Sparkles size={18} color="#F59E0B" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#FFFFFF' }}>AI Planning Insight</div>
                  <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: 4 }}>
                    Your {SECTOR_CLEARANCES[sector]?.label} project in {location === 'midc' ? 'MIDC' : 'Non-MIDC'} zone can run <strong style={{ color: '#F59E0B' }}>MPCB CTE + DISH Building Plan + MSEDCL HT Connection in parallel</strong>, saving up to 30 days compared to sequential processing.
                  </div>
                </div>
              </div>

              {/* Category Filter */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' }}>
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    style={{
                      padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 600,
                      border: `1px solid ${filterCategory === cat ? '#0F2E5C' : '#E2E8F0'}`,
                      backgroundColor: filterCategory === cat ? '#0F2E5C' : '#FFFFFF',
                      color: filterCategory === cat ? '#FFFFFF' : '#475569',
                      cursor: 'pointer'
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Clearance List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {filtered.map((clr, idx) => (
                  <div
                    key={clr.id}
                    style={{
                      padding: '14px 16px', borderRadius: '10px',
                      backgroundColor: '#FFFFFF',
                      border: `1px solid ${clr.mandatory ? '#E2E8F0' : '#F1F5F9'}`,
                      display: 'flex', alignItems: 'flex-start', gap: '12px',
                      borderLeft: `4px solid ${CATEGORY_COLORS[clr.category] || '#94A3B8'}`
                    }}
                  >
                    <div style={{
                      width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                      backgroundColor: clr.mandatory ? '#FEF2F2' : '#F8FAFC',
                      border: `2px solid ${clr.mandatory ? '#FCA5A5' : '#E2E8F0'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '11px', fontWeight: 700, color: clr.mandatory ? '#DC2626' : '#94A3B8'
                    }}>
                      {idx + 1}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>{clr.name}</span>
                        {clr.mandatory
                          ? <span style={{ fontSize: '10px', color: '#DC2626', backgroundColor: '#FEF2F2', padding: '2px 6px', borderRadius: '4px', fontWeight: 700 }}>MANDATORY</span>
                          : <span style={{ fontSize: '10px', color: '#64748B', backgroundColor: '#F1F5F9', padding: '2px 6px', borderRadius: '4px', fontWeight: 600 }}>ADVISORY</span>
                        }
                        <span style={{ fontSize: '10px', color: CATEGORY_COLORS[clr.category] || '#64748B', backgroundColor: '#F8FAFC', padding: '2px 6px', borderRadius: '4px', border: `1px solid #E2E8F0` }}>{clr.category}</span>
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748B', marginTop: '4px', fontFamily: 'var(--font-mono)' }}>
                        {clr.dept} • {clr.law}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div style={{ fontSize: '12px', fontWeight: 700, color: '#0F2E5C', fontFamily: 'var(--font-mono)' }}>{clr.sla}</div>
                      <div style={{ fontSize: '10px', color: '#94A3B8', marginTop: 2 }}>SLA</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div style={{
          padding: '16px 24px',
          borderTop: '1px solid #E2E8F0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: '#F8FAFC'
        }}>
          {step === 4 ? (
            <>
              <button onClick={() => { setStep(1); setGenerated(false); setSector(''); setScale(''); setLocation(''); setCpcbCategory(''); }}
                style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #E2E8F0', backgroundColor: '#FFFFFF', color: '#475569', fontSize: '13px', cursor: 'pointer' }}>
                ← Generate New Checklist
              </button>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={onClose}
                  style={{ padding: '10px 20px', borderRadius: '8px', backgroundColor: '#0F2E5C', color: '#FFFFFF', fontSize: '13px', fontWeight: 600, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <Download size={14} />
                  Save Checklist to Dashboard
                </button>
              </div>
            </>
          ) : (
            <>
              <button
                onClick={() => step > 1 && setStep(step - 1)}
                disabled={step === 1}
                style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #E2E8F0', backgroundColor: step === 1 ? '#F8FAFC' : '#FFFFFF', color: step === 1 ? '#CBD5E1' : '#475569', fontSize: '13px', cursor: step === 1 ? 'not-allowed' : 'pointer' }}
              >
                ← Back
              </button>
              <button
                onClick={() => {
                  if (step === 1 && !sector) return;
                  if (step === 2 && (!scale || !cpcbCategory)) return;
                  if (step === 3) { generateChecklist(); return; }
                  setStep(step + 1);
                }}
                disabled={(step === 1 && !sector) || (step === 2 && (!scale || !cpcbCategory)) || (step === 3 && !location)}
                style={{
                  padding: '10px 24px', borderRadius: '8px',
                  backgroundColor: (step === 1 && !sector) || (step === 2 && (!scale || !cpcbCategory)) || (step === 3 && !location) ? '#E2E8F0' : '#0F2E5C',
                  color: (step === 1 && !sector) || (step === 2 && (!scale || !cpcbCategory)) || (step === 3 && !location) ? '#94A3B8' : '#FFFFFF',
                  fontSize: '13px', fontWeight: 600, border: 'none',
                  cursor: (step === 1 && !sector) || (step === 2 && (!scale || !cpcbCategory)) || (step === 3 && !location) ? 'not-allowed' : 'pointer',
                  display: 'flex', alignItems: 'center', gap: '6px'
                }}
              >
                {step === 3 ? '✨ Generate My Checklist' : 'Continue'} <ChevronRight size={14} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
