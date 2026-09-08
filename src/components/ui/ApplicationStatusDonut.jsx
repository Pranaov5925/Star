import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { PieChart as PieIcon } from 'lucide-react';

const STATUS_DATA = [
  { name: 'Approved & Issued', value: 8, color: '#16A34A' },
  { name: 'Under Scrutiny', value: 3, color: '#2563EB' },
  { name: 'Query Raised (Action Required)', value: 2, color: '#EA580C' },
  { name: 'Pending Prerequisite', value: 1, color: '#94A3B8' }
];

export default function ApplicationStatusDonut() {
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
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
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
            <PieIcon size={18} />
          </div>
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-text-primary)', margin: 0 }}>
              Statutory Approval Portfolio Breakdown
            </h3>
            <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)', margin: '2px 0 0' }}>
              Real-time Portfolio Status (14 Total Approvals)
            </p>
          </div>
        </div>
      </div>

      <div style={{ position: 'relative', height: '210px', width: '100%' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={STATUS_DATA}
              cx="50%"
              cy="50%"
              innerRadius={58}
              outerRadius={82}
              paddingAngle={5}
              dataKey="value"
            >
              {STATUS_DATA.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="#FFFFFF" strokeWidth={2} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                borderColor: '#CBD5E1',
                borderRadius: '8px',
                color: '#0F172A',
                fontSize: '12px',
                boxShadow: 'var(--shadow-md)'
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Center Total Callout */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
            pointerEvents: 'none'
          }}
        >
          <span style={{ fontSize: '24px', fontWeight: 800, color: 'var(--color-text-primary)', lineHeight: 1, display: 'block' }}>
            14
          </span>
          <span style={{ fontSize: '9px', fontWeight: 600, color: 'var(--color-text-secondary)', textTransform: 'uppercase' }}>
            Approvals
          </span>
        </div>
      </div>

      {/* Custom Legend Pills */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginTop: '6px', paddingTop: '10px', borderTop: '1px solid var(--color-border)' }}>
        {STATUS_DATA.map((item) => (
          <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--color-text-secondary)' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: item.color, flexShrink: 0 }} />
            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name} ({item.value})</span>
          </div>
        ))}
      </div>
    </div>
  );
}
