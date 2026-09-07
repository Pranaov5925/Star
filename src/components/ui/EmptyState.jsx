import React from 'react';
import { Search, Inbox, FileText, ArrowRight } from 'lucide-react';

export default function EmptyState({
  icon: Icon = Search,
  title = 'No records found',
  description = 'No items match your active search filters or parameters.',
  actionLabel,
  onAction,
  style = {}
}) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px 24px',
        textAlign: 'center',
        borderRadius: '12px',
        backgroundColor: '#FAFAFC',
        border: '1px dashed #CBD5E1',
        margin: '12px 0',
        ...style
      }}
    >
      <div
        style={{
          width: '52px',
          height: '52px',
          borderRadius: '50%',
          backgroundColor: '#EEF2FF',
          color: '#4F46E5',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '16px',
          boxShadow: '0 4px 12px rgba(79, 70, 229, 0.12)'
        }}
      >
        <Icon size={24} />
      </div>

      <h4 style={{ fontSize: '15px', fontWeight: 600, color: '#0F172A', marginBottom: '6px' }}>
        {title}
      </h4>

      <p style={{ fontSize: '13px', color: '#64748B', maxWidth: '360px', lineHeight: 1.5, marginBottom: actionLabel ? '16px' : '0' }}>
        {description}
      </p>

      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="btn btn-secondary btn-sm"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', marginTop: '4px' }}
        >
          <span>{actionLabel}</span>
          <ArrowRight size={13} />
        </button>
      )}
    </div>
  );
}
