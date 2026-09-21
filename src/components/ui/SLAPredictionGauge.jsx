import React from 'react';
import { AlertTriangle, Clock, TrendingUp, ShieldAlert, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function SLAPredictionGauge({
  riskPercent = 68,
  historicalDays = 42,
  predictedDelayDays = 8,
  bottleneckAuthority = 'MPCB Nagpur Regional Office',
  approvalName = 'MPCB Consent to Establish (CTE - Red Category ZLD)',
  onRemediate
}) {
  // SVG circular arc math for semi/radial gauge
  const radius = 62;
  const circumference = 2 * Math.PI * radius;
  // We use a 240 degree gauge arc
  const arcTotal = circumference * 0.75;
  const strokeDashoffset = arcTotal - (riskPercent / 100) * arcTotal;

  const isHighRisk = riskPercent >= 60;
  const riskColor = isHighRisk ? '#DC2626' : riskPercent >= 40 ? '#D97706' : '#059669';
  const riskBg = isHighRisk ? '#FEF2F2' : riskPercent >= 40 ? '#FFFBEB' : '#ECFDF5';

  return (
    <div className="gov-card" style={{ borderTop: `3px solid ${riskColor}`, height: '100%' }}>
      <div className="gov-card-header">
        <div className="gov-card-title">
          <Clock size={16} color={riskColor} />
          <span>SLA Delay Prediction Gauge</span>
        </div>
        <span
          style={{
            fontSize: '11px',
            fontWeight: 700,
            padding: '2px 8px',
            borderRadius: '4px',
            backgroundColor: riskBg,
            color: riskColor,
            border: `1px solid ${riskColor}33`
          }}
        >
          {riskPercent >= 60 ? 'HIGH RISK' : 'MODERATE'}
        </span>
      </div>

      <div className="gov-card-body" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Radial Dial */}
        <div style={{ position: 'relative', width: '160px', height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="160" height="140" viewBox="0 0 160 140" style={{ transform: 'rotate(-135deg)', overflow: 'visible' }}>
            {/* Background Arc */}
            <circle
              cx="80"
              cy="75"
              r={radius}
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="12"
              strokeDasharray={`${arcTotal} ${circumference}`}
              strokeLinecap="round"
            />
            {/* Value Arc */}
            <circle
              cx="80"
              cy="75"
              r={radius}
              fill="none"
              stroke={riskColor}
              strokeWidth="12"
              strokeDasharray={`${arcTotal} ${circumference}`}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 800ms ease' }}
            />
          </svg>

          {/* Center Content */}
          <div
            style={{
              position: 'absolute',
              top: '55px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            <span style={{ fontSize: '28px', fontWeight: 800, color: riskColor, lineHeight: 1 }}>
              {riskPercent}%
            </span>
            <span style={{ fontSize: '11px', fontWeight: 600, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.04em', marginTop: '2px' }}>
              Delay Risk
            </span>
          </div>
        </div>

        {/* Delay Stats comparison pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            backgroundColor: '#F8FAFC',
            border: '1px solid var(--color-border)',
            borderRadius: '5px',
            padding: '8px 12px',
            marginTop: '8px'
          }}
        >
          <div style={{ textAlign: 'center', flex: 1 }}>
            <span style={{ display: 'block', fontSize: '10px', color: '#64748B', textTransform: 'uppercase' }}>Statutory SLA</span>
            <strong style={{ fontSize: '14px', color: '#0F172A' }}>{historicalDays} Days</strong>
          </div>
          <div style={{ height: '24px', width: '1px', backgroundColor: '#CBD5E1' }} />
          <div style={{ textAlign: 'center', flex: 1 }}>
            <span style={{ display: 'block', fontSize: '10px', color: '#DC2626', textTransform: 'uppercase', fontWeight: 600 }}>Predicted Delay</span>
            <strong style={{ fontSize: '14px', color: '#DC2626' }}>+{predictedDelayDays} Days</strong>
          </div>
          <div style={{ height: '24px', width: '1px', backgroundColor: '#CBD5E1' }} />
          <div style={{ textAlign: 'center', flex: 1 }}>
            <span style={{ display: 'block', fontSize: '10px', color: '#64748B', textTransform: 'uppercase' }}>Forecast Est.</span>
            <strong style={{ fontSize: '14px', color: '#0F172A' }}>{historicalDays + predictedDelayDays} Days</strong>
          </div>
        </div>

        {/* Bottleneck alert banner */}
        <div
          style={{
            marginTop: '12px',
            padding: '10px 12px',
            backgroundColor: '#FEF2F2',
            border: '1px solid #FECACA',
            borderRadius: '5px',
            width: '100%',
            fontSize: '12px',
            color: '#991B1B',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '8px'
          }}
        >
          <AlertTriangle size={15} color="#DC2626" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div style={{ lineHeight: 1.45 }}>
            <strong style={{ color: '#7F1D1D' }}>High SLA Risk Alert:</strong> Historical clearance queue at MPCB Nagpur for Red Category units currently exhibits a 12-day scrutiny backlog.
          </div>
        </div>

        {/* Action Button */}
        {onRemediate && (
          <button
            onClick={onRemediate}
            className="btn btn-sm"
            style={{
              marginTop: '12px',
              width: '100%',
              backgroundColor: '#0F2E5C',
              color: '#FFFFFF',
              borderRadius: '5px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              fontSize: '12px',
              fontWeight: 600,
              padding: '8px',
              boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)'
            }}
          >
            <span>Resolve Blocker Pre-emptively</span>
            <ArrowRight size={13} />
          </button>
        )}
      </div>
    </div>
  );
}
