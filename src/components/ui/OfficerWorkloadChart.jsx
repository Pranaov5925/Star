import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { Users, RefreshCw } from 'lucide-react';
import { MOCK_DEPT_METRICS } from '../../data/mockData';

export default function OfficerWorkloadChart({ onRebalance }) {
  const data = MOCK_DEPT_METRICS?.officerWorkload || [
    { name: 'P. Wadekar', assigned: 18, completed: 12, overdue: 1 },
    { name: 'M. Kulkarni', assigned: 24, completed: 8, overdue: 5 },
    { name: 'S. Desai', assigned: 15, completed: 14, overdue: 0 },
    { name: 'R. Joshi', assigned: 21, completed: 16, overdue: 2 },
    { name: 'A. Thorat', assigned: 19, completed: 11, overdue: 3 }
  ];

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
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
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
            <Users size={18} />
          </div>
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-text-primary)', margin: 0 }}>
              Department Officer Workload Stack
            </h3>
            <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)', margin: '2px 0 0' }}>
              Stacked Workload Distribution & Re-Allocation Desk
            </p>
          </div>
        </div>

        {onRebalance && (
          <button
            onClick={onRebalance}
            className="btn btn-secondary btn-sm"
            style={{ fontSize: '11px', padding: '5px 10px', display: 'flex', alignItems: 'center', gap: '4px', marginLeft: 'auto' }}
          >
            <RefreshCw size={12} />
            <span>Rebalance Task Load</span>
          </button>
        )}
      </div>

      <div style={{ height: '230px', width: '100%' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 10, right: 20, left: 20, bottom: 0 }}>
            <XAxis type="number" tick={{ fill: '#64748B', fontSize: 10 }} />
            <YAxis dataKey="name" type="category" tick={{ fill: '#475569', fontSize: 11, fontWeight: 500 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                borderColor: '#CBD5E1',
                borderRadius: '8px',
                color: '#0F172A',
                fontSize: '12px'
              }}
            />
            <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '6px' }} />
            <Bar dataKey="completed" stackId="a" name="Cleared Files" fill="#16A34A" radius={[0, 0, 0, 0]} />
            <Bar dataKey="assigned" stackId="a" name="In-Process Files" fill="#4F46E5" radius={[0, 0, 0, 0]} />
            <Bar dataKey="overdue" stackId="a" name="Overdue (RTS Risk)" fill="#DC2626" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '11px', color: 'var(--color-text-secondary)' }}>
        <span>M. Kulkarni has 5 overdue files. Department Head can reallocate files to S. Desai.</span>
        <span style={{ color: 'var(--color-danger)', fontWeight: 600 }}>1 Imbalance Flagged</span>
      </div>
    </div>
  );
}
