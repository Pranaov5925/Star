import React from 'react';

export function SkeletonBox({ width = '100%', height = '20px', borderRadius = '6px', style }) {
  return (
    <div
      style={{
        width,
        height,
        borderRadius,
        backgroundColor: '#E2E8F0',
        backgroundImage: 'linear-gradient(90deg, #E2E8F0 0%, #F1F5F9 50%, #E2E8F0 100%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s infinite',
        ...style
      }}
    />
  );
}

export function SkeletonCard() {
  return (
    <div
      style={{
        padding: '24px',
        borderRadius: '16px',
        backgroundColor: '#FFFFFF',
        border: '1px solid #E2E8F0',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <SkeletonBox width="140px" height="18px" />
        <SkeletonBox width="60px" height="24px" borderRadius="12px" />
      </div>
      <SkeletonBox width="100%" height="40px" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
        <SkeletonBox height="32px" />
        <SkeletonBox height="32px" />
        <SkeletonBox height="32px" />
      </div>
    </div>
  );
}

export function SkeletonTable({ rows = 5 }) {
  return (
    <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '20px' }}>
      <SkeletonBox width="200px" height="20px" style={{ marginBottom: '16px' }} />
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} style={{ display: 'flex', gap: '16px', padding: '12px 0', borderBottom: i < rows - 1 ? '1px solid #F1F5F9' : 'none' }}>
          <SkeletonBox width="80px" height="16px" />
          <SkeletonBox width="40%" height="16px" />
          <SkeletonBox width="20%" height="16px" />
          <SkeletonBox width="15%" height="16px" />
        </div>
      ))}
    </div>
  );
}
