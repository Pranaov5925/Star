import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Check,
  Filter,
  ShieldCheck,
  FileCheck
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import { MOCK_NOTIFICATIONS } from '../../data/mockData';

export default function NotificationsPage(props) {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [notifs, setNotifs] = useState(MOCK_NOTIFICATIONS);

  const markAllRead = () => {
    setNotifs((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const filteredNotifs = notifs.filter((n) => {
    if (activeFilter === 'UNREAD') return !n.read;
    if (activeFilter === 'URGENT') return n.type === 'urgent';
    return true;
  });

  const unreadCount = notifs.filter((n) => !n.read).length;

  return (
    <AppShell breadcrumbs={['Dashboard', 'Notification Center']} portal="entrepreneur" {...props}>
      <PageContainer>
        <PageHeader
          badge="REAL-TIME STATUTORY ALERTS"
          title="Notification & Audit Center"
          description="Real-time alerts for officer SLA countdowns, query escalations, and automated pre-scrutiny validations."
          primaryAction={{
            label: 'Mark All as Read',
            icon: Check,
            onClick: markAllRead
          }}
        />

        {/* NOTIFICATIONS LIST CONTAINER */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E2E8F0',
            borderRadius: '16px',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)',
            marginTop: '8px'
          }}
        >
          {/* FILTER TABS & COUNTER */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid #E2E8F0',
              paddingBottom: '14px',
              flexWrap: 'wrap',
              gap: '10px'
            }}
          >
            <div style={{ display: 'flex', gap: '8px' }}>
              {[
                { id: 'ALL', label: `All (${notifs.length})` },
                { id: 'UNREAD', label: `Unread (${unreadCount})` },
                { id: 'URGENT', label: 'Urgent Alerts' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '8px',
                    border: 'none',
                    backgroundColor: activeFilter === tab.id ? '#2563EB' : '#F1F5F9',
                    color: activeFilter === tab.id ? '#FFFFFF' : '#475569',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div style={{ fontSize: '12px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
              Gateway: RTS Maharashtra Automated Push
            </div>
          </div>

          {/* NOTIFICATION CARDS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {filteredNotifs.length === 0 ? (
              <div style={{ padding: '36px', textAlign: 'center', color: '#64748B', fontSize: '14px' }}>
                No notifications matching this filter.
              </div>
            ) : (
              filteredNotifs.map((n) => (
                <div
                  key={n.id}
                  style={{
                    padding: '16px 20px',
                    borderRadius: '12px',
                    backgroundColor: n.read ? '#FFFFFF' : '#F8FAFC',
                    border: '1px solid',
                    borderColor: n.read ? '#E2E8F0' : '#BFDBFE',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '14px',
                    transition: 'all 150ms ease'
                  }}
                >
                  <div
                    style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      backgroundColor: n.type === 'urgent' ? '#DC2626' : n.read ? '#94A3B8' : '#2563EB',
                      marginTop: '6px',
                      flexShrink: 0
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                      <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
                        {n.title}
                      </h4>
                      <span style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
                        {n.time}
                      </span>
                    </div>
                    <p style={{ fontSize: '13px', color: '#475569', marginTop: '4px', margin: '4px 0 0 0', lineHeight: 1.5 }}>
                      {n.description}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </PageContainer>
    </AppShell>
  );
}
