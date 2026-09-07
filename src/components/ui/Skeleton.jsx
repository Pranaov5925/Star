import React from 'react';

export default function Skeleton({
  variant = 'text',
  width,
  height,
  borderRadius,
  className = '',
  style = {}
}) {
  const getStyles = () => {
    const base = {
      display: 'block',
      ...style
    };

    if (width) base.width = width;
    if (height) base.height = height;
    if (borderRadius) base.borderRadius = borderRadius;

    switch (variant) {
      case 'circle':
        return {
          ...base,
          width: width || '40px',
          height: height || '40px',
          borderRadius: '50%'
        };
      case 'card':
        return {
          ...base,
          width: width || '100%',
          height: height || '120px',
          borderRadius: '12px'
        };
      case 'rect':
        return {
          ...base,
          width: width || '100%',
          height: height || '20px',
          borderRadius: borderRadius || '6px'
        };
      case 'text':
      default:
        return {
          ...base,
          width: width || '100%',
          height: height || '14px',
          borderRadius: '4px'
        };
    }
  };

  return <div className={`skeleton ${className}`} style={getStyles()} />;
}

export function TableRowSkeleton({ columns = 5 }) {
  return (
    <div style={{ display: 'flex', gap: '16px', padding: '16px 20px', borderBottom: '1px solid #E2E8F0', alignItems: 'center' }}>
      {Array.from({ length: columns }).map((_, i) => (
        <Skeleton
          key={i}
          height="16px"
          width={i === 0 ? '120px' : i === 1 ? '180px' : '90px'}
          style={{ flex: i === 1 ? 1 : 'none' }}
        />
      ))}
    </div>
  );
}
