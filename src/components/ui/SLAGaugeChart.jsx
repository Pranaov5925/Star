import React from 'react';
import { Clock, AlertTriangle } from 'lucide-react';

export default function SLAGaugeChart({
  delayProbability = 68,
  statutorySLA = 45,
  elapsedDays = 38,
  predictedDelayDays = 8,
  department = 'MPCB Nagpur'
}) {
  const isHighRisk = delayProbability > 50;

  const radius = 65;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (delayProbability / 100) * (circumference * 0.75);

  return (
    <div
      style={{
        backgroundColor: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-card)',
        padding: '20px',
        boxShadow: 'var(--shadow-sm)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyBetween: 'space-between', marginBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              padding: '8px',
              borderRadius: '10px',
              backgroundColor: isHighRisk ? '#FEF2F2' : '#F0FDF4',
              border: isHighRisk ? '1px solid #FECACA' : '1px solid #BBF7D0',
              color: isHighRisk ? '#DC2626' : '#16A34A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Clock size={18} />
          </div>
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-text-primary)', margin: 0 }}>
              SLA Delay Prediction Gauge
            </h3>
            <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)', margin: '2px 0 0' }}>
              {department} Scrutiny Velocity
            </p>
          </div>
        </div>

        <span
          style={{
            fontSize: '11px',
            fontWeight: 700,
            padding: '4px 10px',
            borderRadius: '20px',
            marginLeft: 'auto',
            backgroundColor: isHighRisk ? '#FEF2F2' : '#F0FDF4',
            color: isHighRisk ? '#DC2626' : '#16A34A',
            border: isHighRisk ? '1px solid #FECACA' : '1px solid #BBF7D0'
          }}
        >
          {isHighRisk ? 'Delay Risk: HIGH' : 'On Track'}
        </span>
      </div>

      {/* SVG Gauge */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyCenter: 'center', margin: '12px 0', position: 'relative' }}>
        <svg className="w-48 h-32 transform -rotate-90 overflow-visible" viewBox="0 0 160 160" style={{ width: 180, height: 120 }}>
          <circle
            cx="80"
            cy="80"
            r={radius}
            stroke="#E2E8F0"
            strokeWidth="14"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * 0.25}
            strokeLinecap="round"
          />
          <circle
            cx="80"
            cy="80"
            r={radius}
            stroke={isHighRisk ? '#DC2626' : '#16A34A'}
            strokeWidth="14"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{ transition: 'all 1s ease-out' }}
          />
        </svg>

        <div style={{ position: 'absolute', top: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <span style={{ fontSize: '28px', fontWeight: 800, color: isHighRisk ? '#DC2626' : '#16A34A', lineHeight: 1 }}>
            {delayProbability}%
          </span>
          <span style={{ fontSize: '10px', fontWeight: 600, color: 'var(--color-text-secondary)', textTransform: 'uppercase', marginTop: 4 }}>
            Delay Probability
          </span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', paddingTop: '12px', borderTop: '1px solid var(--color-border)', textCenter: 'center' }}>
        <div style={{ backgroundColor: 'var(--color-surface-2)', padding: '8px', borderRadius: '8px', textAlign: 'center' }}>
          <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)', display: 'block' }}>Statutory SLA</span>
          <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-text-primary)' }}>{statutorySLA} Days</span>
        </div>
        <div style={{ backgroundColor: 'var(--color-surface-2)', padding: '8px', borderRadius: '8px', textAlign: 'center' }}>
          <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)', display: 'block' }}>Elapsed</span>
          <span style={{ fontSize: '12px', fontWeight: 700, color: '#D97706' }}>{elapsedDays} Days</span>
        </div>
        <div style={{ backgroundColor: 'var(--color-surface-2)', padding: '8px', borderRadius: '8px', textAlign: 'center' }}>
          <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)', display: 'block' }}>Predicted Delay</span>
          <span style={{ fontSize: '12px', fontWeight: 700, color: '#DC2626' }}>+{predictedDelayDays} Days</span>
        </div>
      </div>

      {isHighRisk && (
        <div style={{ marginTop: '12px', display: 'flex', alignItems: 'flex-start', gap: '8px', backgroundColor: '#FEF2F2', border: '1px solid #FECACA', padding: '10px', borderRadius: '8px', fontSize: '11px', color: '#991B1B' }}>
          <AlertTriangle size={14} style={{ marginTop: 2, flexShrink: 0 }} />
          <span>
            RTS Act 2015 Tier-1 Escalation will trigger automatically in {statutorySLA - elapsedDays} days if unaddressed.
          </span>
        </div>
      )}
    </div>
  );
}
