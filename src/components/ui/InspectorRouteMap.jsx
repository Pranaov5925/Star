import React from 'react';
import { MapPin, Navigation, Zap } from 'lucide-react';
import { MOCK_INSPECTOR_ROUTE } from '../../data/mockData';

export default function InspectorRouteMap({ routeData = MOCK_INSPECTOR_ROUTE }) {
  return (
    <div
      style={{
        backgroundColor: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-card)',
        padding: '20px',
        boxShadow: 'var(--shadow-sm)',
        position: 'relative',
        overflow: 'hidden'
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
            <Navigation size={18} />
          </div>
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-text-primary)', margin: 0 }}>
              Joint Inspector Route Optimization
            </h3>
            <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)', margin: '2px 0 0' }}>
              VRP Algorithm Route for {routeData.inspectorName} • {routeData.date}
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
            padding: '4px 10px',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          <Zap size={12} />
          <span>Saved {routeData.mileageSavedPct}% Travel Distance</span>
        </span>
      </div>

      {/* Metrics Banner */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '16px', textAlign: 'center' }}>
        <div style={{ backgroundColor: 'var(--color-surface-2)', border: '1px solid var(--color-border)', padding: '10px', borderRadius: '10px' }}>
          <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)', display: 'block', textTransform: 'uppercase' }}>Scheduled Visits</span>
          <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-text-primary)' }}>{routeData.totalUnits} Units</span>
        </div>
        <div style={{ backgroundColor: 'var(--color-surface-2)', border: '1px solid var(--color-border)', padding: '10px', borderRadius: '10px' }}>
          <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)', display: 'block', textTransform: 'uppercase' }}>Route Distance</span>
          <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-accent)' }}>{routeData.totalDistanceKm} km</span>
        </div>
        <div style={{ backgroundColor: 'var(--color-surface-2)', border: '1px solid var(--color-border)', padding: '10px', borderRadius: '10px' }}>
          <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)', display: 'block', textTransform: 'uppercase' }}>Optimized Time</span>
          <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-success)' }}>{routeData.optimizedTimeHours} Hours</span>
        </div>
      </div>

      {/* Timeline Steps */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {routeData.stops.map((stop) => (
          <div
            key={stop.seq}
            style={{
              backgroundColor: 'var(--color-surface-2)',
              padding: '12px 14px',
              borderRadius: '10px',
              border: '1px solid var(--color-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-accent)',
                  color: '#FFFFFF',
                  fontSize: '11px',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {stop.seq}
              </div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span>{stop.name}</span>
                  {stop.type && (
                    <span style={{ fontSize: '10px', backgroundColor: 'var(--color-accent-light)', color: 'var(--color-accent)', border: '1px solid var(--color-accent-mid)', padding: '1px 6px', borderRadius: '4px', fontWeight: 600 }}>
                      {stop.type}
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '4px', marginTop: 2 }}>
                  <MapPin size={12} color="var(--color-text-tertiary)" />
                  <span>{stop.location}</span>
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-accent)', display: 'block' }}>{stop.arrival}</span>
              {stop.duration && <span style={{ fontSize: '10px', color: 'var(--color-text-tertiary)', display: 'block' }}>{stop.duration}</span>}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '11px', color: 'var(--color-text-secondary)' }}>
        <span>Combined Visits: DISH Safety + MPCB Pollution + Fire Officer</span>
        <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>1 Visit replaces 3 separate trips</span>
      </div>
    </div>
  );
}
