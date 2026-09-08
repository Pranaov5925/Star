import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { MapPin } from 'lucide-react';
import { MOCK_ANALYTICS } from '../../data/mockData';

export default function DistrictHeatmapChart({ data = MOCK_ANALYTICS.districtPerformance }) {
  return (
    <div
      style={{
        backgroundColor: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-card)',
        padding: '20px',
        boxShadow: 'var(--shadow-sm)'
      }}
    >
      <div style={{ display: 'flex', itemsCenter: 'center', justifyBetween: 'space-between', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              padding: '8px',
              borderRadius: '10px',
              backgroundColor: 'var(--color-accent-light)',
              border: '1px solid var(--color-accent-mid)',
              color: 'var(--color-accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <MapPin size={18} />
          </div>
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-text-primary)', margin: 0 }}>
              District Approval Velocity & Bottleneck Heatmap
            </h3>
            <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)', margin: '2px 0 0' }}>
              Average Approval Days Across Top Maharashtra Industrial Hubs
            </p>
          </div>
        </div>
      </div>

      <div style={{ height: '220px', width: '100%' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: 40, bottom: 5 }}>
            <XAxis type="number" tick={{ fill: '#64748B', fontSize: 10 }} unit=" days" />
            <YAxis dataKey="district" type="category" tick={{ fill: '#475569', fontSize: 11, fontWeight: 500 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                borderColor: '#CBD5E1',
                borderRadius: '8px',
                color: '#0F172A',
                fontSize: '12px'
              }}
              formatter={(value, name, props) => [`${value} Days Avg`, `Primary Bottleneck: ${props.payload.bottleneckDept}`]}
            />
            <Bar dataKey="avgDays" radius={[0, 6, 6, 0]}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.avgDays > 30 ? '#DC2626' : entry.avgDays > 25 ? '#F59E0B' : '#16A34A'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyBetween: 'space-between', fontSize: '11px', color: 'var(--color-text-secondary)' }}>
        <span>Pune & Chhatrapati Sambhajinagar lead in speed. Solapur flagged for MSEDCL delay.</span>
        <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>State Avg: 26.4 Days</span>
      </div>
    </div>
  );
}
