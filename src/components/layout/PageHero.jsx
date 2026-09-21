import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import StatusChip from '../ui/StatusChip';

export default function PageHero({
  badge,
  title,
  subtitle,
  status,
  metrics = [],
  aiSummary,
  actions = [],
  children
}) {
  return (
    <div
      className="card"
      style={{
        background: '#FFFFFF',
        border: '1px solid var(--color-border)',
        borderTop: '3px solid #C2410C',
        borderRadius: '6px',
        padding: '24px 28px',
        boxShadow: '0 1px 3px rgba(15, 23, 42, 0.07), 0 1px 2px rgba(15, 23, 42, 0.04)',
        display: 'flex',
        flexDirection: 'column',
        gap: '18px',
        position: 'relative'
      }}
    >
      {/* Top Bar: Badge & Status */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {badge && (
            <span
              style={{
                fontSize: '11px',
                fontWeight: 800,
                color: '#C2410C',
                backgroundColor: '#FFF7ED',
                border: '1px solid #FDBA74',
                padding: '3px 8px',
                borderRadius: '4px',
                fontFamily: 'var(--font-mono)',
                textTransform: 'uppercase',
                letterSpacing: '0.06em'
              }}
            >
              {badge}
            </span>
          )}
          {status && <StatusChip status={status} size="sm" />}
        </div>

        {actions.length > 0 && (
          <div className="page-hero-actions" style={{ display: 'flex', gap: '8px' }}>
            {actions.map((act, i) => (
              <button
                key={i}
                onClick={act.onClick}
                className={`btn ${act.primary ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', borderRadius: '5px' }}
              >
                {act.icon && <act.icon size={13} />}
                <span>{act.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main Title & Subtitle */}
      <div>
        <h2 style={{ fontSize: '24px', fontWeight: 700, color: '#0F172A', letterSpacing: '-0.02em', lineHeight: 1.25 }}>
          {title}
        </h2>
        {subtitle && (
          <p style={{ fontSize: '14px', color: '#475569', marginTop: '6px', lineHeight: 1.5, maxWidth: '840px' }}>
            {subtitle}
          </p>
        )}
      </div>

      {/* Context-Specific Metrics Strip */}
      {metrics.length > 0 && (
        <div
          className="page-hero-metrics"
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(auto-fit, minmax(180px, 1fr))`,
            gap: '16px',
            paddingTop: '16px',
            borderTop: '1px solid var(--color-border)'
          }}
        >
          {metrics.map((m, idx) => (
            <div key={idx}>
              <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
                {m.label}
              </div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: m.color || '#0F172A', fontFamily: 'var(--font-mono)', marginTop: '2px' }}>
                {m.value}
              </div>
              {m.sub && (
                <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>
                  {m.sub}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* AI Summary Pill */}
      {aiSummary && (
        <div
          style={{
            padding: '12px 16px',
            borderRadius: '5px',
            backgroundColor: '#EEF2FF',
            border: '1px solid #C7D2FE',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}
        >
          <Sparkles size={16} color="#4F46E5" style={{ flexShrink: 0 }} />
          <div style={{ fontSize: '13px', color: '#3730A3', lineHeight: 1.45 }}>
            {aiSummary}
          </div>
        </div>
      )}

      {children}
    </div>
  );
}
