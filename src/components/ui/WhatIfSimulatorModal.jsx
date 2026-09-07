import React, { useState } from 'react';
import {
  Sparkles,
  Sliders,
  CheckCircle2,
  Clock,
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  Droplet,
  Flame,
  Zap,
  Building2,
  DollarSign,
  TrendingUp,
  MapPin
} from 'lucide-react';
import Modal from './Modal';

export default function WhatIfSimulatorModal({ isOpen, onClose }) {
  const [industry, setIndustry] = useState('Specialty Chemicals (Red Category)');
  const [investment, setInvestment] = useState(75); // ₹75 Cr
  const [landArea, setLandArea] = useState(12); // 12 Acres
  const [district, setDistrict] = useState('Nagpur (Butibori MIDC)');
  const [isHazardous, setIsHazardous] = useState(true);
  const [isExport, setIsExport] = useState(true);

  // Dynamic simulation calculations
  const approvalsCount = isHazardous ? (investment > 50 ? 14 : 11) : (investment > 50 ? 9 : 6);
  const estimatedDays = isHazardous ? 45 : 30;
  const parallelDays = isHazardous ? 27 : 18;
  const subsidyAmount = (investment * 0.08).toFixed(2);
  const complianceScore = 92;
  const riskLevel = isHazardous ? (investment > 100 ? 'High (Mega Chemical Unit)' : 'Medium-High') : 'Low-Medium';

  const [isApplied, setIsApplied] = useState(false);

  const handleApply = () => {
    setIsApplied(true);
    setTimeout(() => {
      setIsApplied(false);
      onClose();
    }, 1400);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="AI What-If Regulatory & Capital Simulator"
      subtitle="Test scenario adjustments to immediately see required statutory clearances, DAG critical path timelines, and eligible Maharashtra PSI 2024 subsidies."
      footer={
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
          <span style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
            Grounded in Maharashtra Industrial Policy 2024 & CPCB Norms
          </span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={onClose} className="btn btn-secondary btn-sm" disabled={isApplied}>
              Close Simulator
            </button>
            <button
              onClick={handleApply}
              className="btn btn-primary btn-sm"
              disabled={isApplied}
              style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              {isApplied ? (
                <>
                  <CheckCircle2 size={14} color="#10B981" />
                  <span>Blueprint Applied!</span>
                </>
              ) : (
                <>
                  <Sparkles size={14} />
                  <span>Apply Simulation to Digital Twin</span>
                </>
              )}
            </button>
          </div>
        </div>
      }
    >
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px', alignItems: 'start' }}>
        
        {/* LEFT: INTERACTIVE CONTROLS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="form-group">
            <label className="form-label">Target Industry & CPCB Classification</label>
            <select
              className="form-select"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
            >
              <option value="Specialty Chemicals (Red Category)">Specialty Chemicals (Red Category)</option>
              <option value="Electric Vehicles & Battery Packs (Orange Category)">Electric Vehicles & Battery Packs (Orange Category)</option>
              <option value="Precision Auto Components (Orange Category)">Precision Auto Components (Orange Category)</option>
              <option value="Agro & Food Processing (Green Category)">Agro & Food Processing (Green Category)</option>
              <option value="Semiconductors & Electronics Assembly (White/Green)">Semiconductors & Electronics Assembly (White/Green)</option>
            </select>
          </div>

          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label className="form-label">Fixed Capital Investment (₹ Crores)</label>
              <span style={{ fontSize: '14px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                ₹{investment} Cr
              </span>
            </div>
            <input
              type="range"
              min="5"
              max="500"
              step="5"
              value={investment}
              onChange={(e) => setInvestment(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#2563EB' }}
            />
          </div>

          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label className="form-label">Land Area Requirement (Acres)</label>
              <span style={{ fontSize: '14px', fontWeight: 700, color: '#0F172A', fontFamily: 'var(--font-mono)' }}>
                {landArea} Acres
              </span>
            </div>
            <input
              type="range"
              min="2"
              max="100"
              step="2"
              value={landArea}
              onChange={(e) => setLandArea(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#2563EB' }}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Industrial Zone & District</label>
            <select
              className="form-select"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
            >
              <option value="Nagpur (Butibori MIDC - Group D Zone)">Nagpur (Butibori MIDC - Group D Zone)</option>
              <option value="Pune (Chakan MIDC - Group A Zone)">Pune (Chakan MIDC - Group A Zone)</option>
              <option value="Chhatrapati Sambhajinagar (Shendra DMIC - Group C Zone)">Chhatrapati Sambhajinagar (Shendra DMIC - Group C Zone)</option>
              <option value="Nashik (Sinnar MIDC - Group C Zone)">Nashik (Sinnar MIDC - Group C Zone)</option>
              <option value="Tarapur (Palghar Chemical Zone - Group B Zone)">Tarapur (Palghar Chemical Zone - Group B Zone)</option>
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 12px', borderRadius: '8px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', cursor: 'pointer', fontSize: '12px', fontWeight: 500 }}>
              <input
                type="checkbox"
                checked={isHazardous}
                onChange={(e) => setIsHazardous(e.target.checked)}
                style={{ width: 16, height: 16, accentColor: '#2563EB' }}
              />
              <span>Hazardous Storage</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 12px', borderRadius: '8px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', cursor: 'pointer', fontSize: '12px', fontWeight: 500 }}>
              <input
                type="checkbox"
                checked={isExport}
                onChange={(e) => setIsExport(e.target.checked)}
                style={{ width: 16, height: 16, accentColor: '#2563EB' }}
              />
              <span>100% Export Unit</span>
            </label>
          </div>
        </div>

        {/* RIGHT: LIVE SIMULATION IMPACT */}
        <div style={{ backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
            LIVE SIMULATION OUTPUT
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '10px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>MANDATED APPROVALS</div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: '#0F172A', marginTop: 2 }}>{approvalsCount} Clearances</div>
            </div>
            <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '10px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>PARALLEL SLA</div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: '#16A34A', marginTop: 2 }}>{parallelDays} Days</div>
              <div style={{ fontSize: '9px', color: '#64748B' }}>vs {estimatedDays}d Linear</div>
            </div>
            <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '10px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>PSI 2024 SUBSIDY</div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: '#2563EB', marginTop: 2 }}>₹{subsidyAmount} Cr</div>
            </div>
            <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '10px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>RISK PROFILE</div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: isHazardous ? '#DC2626' : '#16A34A', marginTop: 4 }}>{riskLevel}</div>
            </div>
          </div>

          <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE', fontSize: '12px', color: '#1E40AF', lineHeight: 1.5 }}>
            <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4, marginBottom: 2 }}>
              <Sparkles size={13} />
              <span>AI Policy Recommendation:</span>
            </div>
            Locating in {district.split('(')[0]} unlocks maximum Vidarbha Zone D capital multipliers, yielding an extra ₹50 Lakhs in annual power tariff rebates.
          </div>
        </div>

      </div>
    </Modal>
  );
}
