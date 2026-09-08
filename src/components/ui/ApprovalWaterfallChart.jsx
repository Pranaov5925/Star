import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { Clock, Zap } from 'lucide-react';

const WATERFALL_DATA = [
  { stage: 'Land Allotment', traditionalDays: 30, udyamSetuDays: 24, savedDays: 6 },
  { stage: 'Env Clearance', traditionalDays: 60, udyamSetuDays: 55, savedDays: 5 },
  { stage: 'Consent Establish', traditionalDays: 45, udyamSetuDays: 30, savedDays: 15 },
  { stage: 'Factory Sanction', traditionalDays: 30, udyamSetuDays: 18, savedDays: 12 },
  { stage: 'Power / Water NOC', traditionalDays: 30, udyamSetuDays: 12, savedDays: 18 },
  { stage: 'Consent Operate', traditionalDays: 30, udyamSetuDays: 18, savedDays: 12 }
];

export default function ApprovalWaterfallChart() {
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
            <Clock size={18} />
          </div>
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-text-primary)', margin: 0 }}>
              Approval Timeline & Days Saved Curve
            </h3>
            <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)', margin: '2px 0 0' }}>
              Traditional Sequential vs. Udyam Setu Parallel DAG Orchestration
            </p>
          </div>
        </div>

        <span
          style={{
            fontSize: '11px',
            fontWeight: 700,
            color: 'var(--color-success)',
            backgroundColor: 'var(--color-success-light)',
            border: '1px solid var(--color-success-mid)',
            padding: '4px 12px',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            marginLeft: 'auto'
          }}
        >
          <Zap size={12} />
          <span>42 Days Saved Total</span>
        </span>
      </div>

      <div style={{ height: '240px', width: '100%' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={WATERFALL_DATA} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
            <defs>
              <linearGradient id="tradGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#94A3B8" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#94A3B8" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="udyamGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563EB" stopOpacity={0.5} />
                <stop offset="95%" stopColor="#2563EB" stopOpacity={0.05} />
              </linearGradient>
            </defs>

            <XAxis dataKey="stage" tick={{ fill: '#64748B', fontSize: 10 }} />
            <YAxis tick={{ fill: '#64748B', fontSize: 10 }} unit=" days" />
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
            <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />

            <Area
              type="monotone"
              dataKey="traditionalDays"
              name="Traditional Portal (Days)"
              stroke="#94A3B8"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#tradGrad)"
            />
            <Area
              type="monotone"
              dataKey="udyamSetuDays"
              name="Udyam Setu Orchestrated (Days)"
              stroke="#2563EB"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#udyamGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyBetween: 'space-between', fontSize: '11px', color: 'var(--color-text-secondary)' }}>
        <span>Parallel DAG routing processes DISH, Fire, and Power clearances simultaneously during MPCB review.</span>
        <span style={{ color: 'var(--color-accent)', fontWeight: 600 }}>38% Faster Commissioning</span>
      </div>
    </div>
  );
}
