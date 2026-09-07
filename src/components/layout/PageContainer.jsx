import React from 'react';

export default function PageContainer({ children, style }) {
  return (
    <div
      style={{
        maxWidth: '1440px',
        width: '100%',
        minWidth: 0,
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        boxSizing: 'border-box',
        ...style
      }}
    >
      {children}
    </div>
  );
}
