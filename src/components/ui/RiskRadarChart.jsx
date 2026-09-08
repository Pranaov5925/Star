import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import { ShieldAlert, Zap } from 'lucide-react';
import { MOCK_RISK_RADAR } from '../../data/mockData';

export default function RiskRadarChart({ data = MOCK_RISK_RADAR, overallScore = 74 }) {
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
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              padding: '8px',
              borderRadius: '10px',
              backgroundColor: '#FEF3C7',
              border: '1px solid #FCD34D',
              color: '#D97706',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <ShieldAlert size={18} />
          </div>
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-text-primary)', margin: 0 }}>
              Industrial Risk Matrix
            </h3>
            <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)', margin: '2px 0 0' }}>
              6-Axis Regulatory & Environmental Risk Profile
            </p>
          </div>
        </div>

        <div
          style={{
            fontSize: '11px',
            fontWeight: 700,
            color: '#B45309',
            backgroundColor: '#FEF3C7',
            border: '1px solid #FCD34D',
            padding: '4px 10px',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          <Zap size={12} />
          <span>Risk Index: {overallScore}/100</span>
        </div>
      </div>

      <div style={{ height: '240px', width: '100%' }}>
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="75%" data={data}>
            <PolarGrid stroke="#CBD5E1" strokeDasharray="3 3" />
            <PolarAngleAxis
              dataKey="subject"
              tick={{ fill: '#475569', fontSize: 11, fontWeight: 500 }}
            />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#94A3B8', fontSize: 9 }} />
            <Radar
              name="Risk Score"
              dataKey="score"
              stroke="#D97706"
              fill="#F59E0B"
              fillOpacity={0.4}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                borderColor: '#CBD5E1',
                borderRadius: '8px',
                color: '#0F172A',
                fontSize: '12px',
                boxShadow: 'var(--shadow-lg)'
              }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--color-border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyBetween: 'space-between', backgroundColor: 'var(--color-surface-2)', padding: '8px 10px', borderRadius: '8px', fontSize: '11px' }}>
          <span style={{ color: 'var(--color-text-secondary)' }}>Scrutiny Regime:</span>
          <span style={{ fontWeight: 700, color: '#D97706', marginLeft: 'auto' }}>Enhanced Scrutiny</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyBetween: 'space-between', backgroundColor: 'var(--color-surface-2)', padding: '8px 10px', borderRadius: '8px', fontSize: '11px' }}>
          <span style={{ color: 'var(--color-text-secondary)' }}>Auto-Clearance:</span>
          <span style={{ fontWeight: 700, color: '#DC2626', marginLeft: 'auto' }}>Not Eligible (Red)</span>
        </div>
      </div>
    </div>
  );
}
