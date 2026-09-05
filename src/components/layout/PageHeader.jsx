import React from 'react';

export default function PageHeader({
  badge,
  title,
  description,
  primaryAction,
  secondaryActions = []
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px',
        paddingBottom: '4px'
      }}
    >
      <div>
        {badge && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                color: '#2563EB',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                fontFamily: 'var(--font-mono)'
              }}
            >
              {badge}
            </span>
          </div>
        )}
        <h1
          style={{
            fontSize: '32px',
            fontWeight: 700,
            color: '#0F172A',
            letterSpacing: '-0.025em',
            lineHeight: 1.2
          }}
        >
          {title}
        </h1>
        {description && (
          <p style={{ fontSize: '14px', color: '#475569', marginTop: '4px', maxWidth: '720px' }}>
            {description}
          </p>
        )}
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {secondaryActions.map((action, idx) => (
          <button
            key={idx}
            onClick={action.onClick}
            className="btn btn-secondary btn-sm"
            style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            {action.icon && <action.icon size={14} />}
            <span>{action.label}</span>
          </button>
        ))}

        {primaryAction && (
          <button
            onClick={primaryAction.onClick}
            className="btn btn-primary btn-sm"
            style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            {primaryAction.icon && <primaryAction.icon size={14} />}
            <span>{primaryAction.label}</span>
          </button>
        )}
      </div>
    </div>
  );
}
