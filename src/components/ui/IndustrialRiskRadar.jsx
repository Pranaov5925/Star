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
import { ShieldCheck, Info } from 'lucide-react';

const DEFAULT_RISK_DATA = [
  { subject: 'Doc Quality', score: 78, fullMark: 100 },
  { subject: 'Statutory Risk', score: 65, fullMark: 100 },
  { subject: 'Effluent / ZLD', score: 84, fullMark: 100 },
  { subject: 'Fire Safety', score: 45, fullMark: 100 },
  { subject: 'Zoning & Title', score: 20, fullMark: 100 }
];

export default function IndustrialRiskRadar({ data = DEFAULT_RISK_DATA, overallRisk = 'Red Category ZLD' }) {
  // Calculate average compliance risk score
  const avgScore = Math.round(data.reduce((acc, curr) => acc + curr.score, 0) / data.length);

  return (
    <div className="gov-card" style={{ borderTop: '3px solid #D97706', height: '100%' }}>
      <div className="gov-card-header">
        <div className="gov-card-title">
          <ShieldCheck size={16} color="#D97706" />
          <span>Industrial Risk Matrix</span>
        </div>
        <span
          style={{
            fontSize: '11px',
            fontWeight: 700,
            padding: '2px 8px',
            borderRadius: '4px',
            backgroundColor: '#FFFBEB',
            color: '#B45309',
            border: '1px solid #FDE68A'
          }}
        >
          INDEX: {avgScore}/100
        </span>
      </div>

      <div className="gov-card-body" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ width: '100%', height: '180px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="75%" data={data}>
              <PolarGrid stroke="#E2E8F0" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: '#475569', fontSize: 10, fontWeight: 500 }}
              />
              <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#CBD5E1" tick={{ fontSize: 9 }} />
              <Radar
                name="Risk Index"
                dataKey="score"
                stroke="#D97706"
                fill="#F59E0B"
                fillOpacity={0.4}
              />
              <Tooltip
                formatter={(val) => [`${val} / 100`, 'Risk Index']}
                contentStyle={{ backgroundColor: '#0A2540', color: '#FFF', borderRadius: '6px', fontSize: '11px', border: 'none' }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '8px',
            width: '100%',
            marginTop: '8px'
          }}
        >
          <div style={{ backgroundColor: '#F8FAFC', padding: '6px 10px', borderRadius: '6px', border: '1px solid #E2E8F0' }}>
            <span style={{ fontSize: '10px', color: '#64748B', display: 'block' }}>Primary Vulnerability</span>
            <strong style={{ fontSize: '11px', color: '#DC2626' }}>Effluent / ZLD Mass (84%)</strong>
          </div>
          <div style={{ backgroundColor: '#F8FAFC', padding: '6px 10px', borderRadius: '6px', border: '1px solid #E2E8F0' }}>
            <span style={{ fontSize: '10px', color: '#64748B', display: 'block' }}>Least Vulnerable</span>
            <strong style={{ fontSize: '11px', color: '#059669' }}>Zoning & Title (20%)</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
