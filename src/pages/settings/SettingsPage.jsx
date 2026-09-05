import React, { useState } from 'react';
import {
  User, Bell, Shield, Key, Building2, Globe, Save, Check
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';

const s = {
  card: { background: '#fff', border: '1px solid #E2E8F0', borderRadius: 12, padding: 24, marginBottom: 20 },
  label: { fontSize: 12, fontWeight: 600, color: '#64748B', marginBottom: 6, display: 'block' },
  input: { width: '100%', padding: '9px 12px', border: '1px solid #E2E8F0', borderRadius: 8, fontSize: 14, color: '#0F172A', background: '#fff', boxSizing: 'border-box', outline: 'none' },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 },
  h3: { fontSize: 16, fontWeight: 700, color: '#0F172A', marginBottom: 4 },
  sub: { fontSize: 13, color: '#64748B', marginBottom: 20 },
};

const tabs = ['Profile', 'Notifications', 'Security'];

export default function SettingsPage(props) {
  const [activeTab, setActiveTab] = useState('Profile');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <AppShell breadcrumbs={['Settings']} portal={props.portal || 'entrepreneur'} {...props}>
      <PageContainer>
        {/* Header */}
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#0F172A', letterSpacing: '-0.02em', margin: 0 }}>Settings</h1>
          <p style={{ fontSize: 14, color: '#64748B', marginTop: 4 }}>Manage your account preferences and notifications.</p>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 24, background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: 10, padding: 4, width: 'fit-content' }}>
          {tabs.map(t => (
            <button key={t} onClick={() => setActiveTab(t)}
              style={{ padding: '7px 18px', borderRadius: 7, border: 'none', fontSize: 13, fontWeight: 600, cursor: 'pointer', background: activeTab === t ? '#fff' : 'transparent', color: activeTab === t ? '#0F172A' : '#64748B', boxShadow: activeTab === t ? '0 1px 4px rgba(0,0,0,0.08)' : 'none', transition: 'all 150ms' }}>
              {t}
            </button>
          ))}
        </div>

        {/* Profile Tab */}
        {activeTab === 'Profile' && (
          <div>
            <div style={s.card}>
              <h3 style={s.h3}>Personal Information</h3>
              <p style={s.sub}>Update your name, email, and organization details.</p>
              <div style={s.row}>
                <div><label style={s.label}>Full Name</label><input style={s.input} defaultValue="Vikram Joshi" /></div>
                <div><label style={s.label}>Designation</label><input style={s.input} defaultValue="Director" /></div>
              </div>
              <div style={s.row}>
                <div><label style={s.label}>Email</label><input style={s.input} defaultValue="vikram.joshi@greenchem.in" /></div>
                <div><label style={s.label}>Mobile</label><input style={s.input} defaultValue="+91 98765 43210" /></div>
              </div>
            </div>

            <div style={s.card}>
              <h3 style={s.h3}>Organization</h3>
              <p style={s.sub}>Your registered organization and CIN details.</p>
              <div style={s.row}>
                <div><label style={s.label}>Organization Name</label><input style={s.input} defaultValue="GreenChem Industries Pvt Ltd" /></div>
                <div><label style={s.label}>CIN</label><input style={s.input} defaultValue="U24100MH2019PTC329871" /></div>
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={s.label}>Registered Address</label>
                <input style={s.input} defaultValue="Plot C-14, Butibori Industrial Zone, Nagpur MIDC - 441108" />
              </div>
            </div>
          </div>
        )}

        {/* Notifications Tab */}
        {activeTab === 'Notifications' && (
          <div style={s.card}>
            <h3 style={s.h3}>Notification Preferences</h3>
            <p style={s.sub}>Choose when and how you receive alerts.</p>
            {[
              { label: 'SLA deadline alerts', sub: 'Get notified 7 days before an approval SLA expires', on: true },
              { label: 'Application status changes', sub: 'When your application moves to a new stage', on: true },
              { label: 'Compliance deadlines', sub: 'Reminders for statutory filings and renewals', on: true },
              { label: 'Inspection scheduling', sub: 'When an inspection is confirmed or rescheduled', on: true },
              { label: 'Scheme eligibility alerts', sub: 'New government schemes matching your project', on: false },
              { label: 'Document expiry alerts', sub: 'When uploaded documents approach expiry', on: true },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid #F1F5F9' }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#0F172A' }}>{item.label}</div>
                  <div style={{ fontSize: 12, color: '#94A3B8', marginTop: 2 }}>{item.sub}</div>
                </div>
                <div style={{ width: 42, height: 24, borderRadius: 12, background: item.on ? '#2563EB' : '#E2E8F0', position: 'relative', cursor: 'pointer', flexShrink: 0 }}>
                  <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#fff', position: 'absolute', top: 3, left: item.on ? 21 : 3, transition: 'left 200ms', boxShadow: '0 1px 4px rgba(0,0,0,0.15)' }} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Security Tab */}
        {activeTab === 'Security' && (
          <div>
            <div style={s.card}>
              <h3 style={s.h3}>Change Password</h3>
              <p style={s.sub}>Use a strong password with at least 8 characters.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div><label style={s.label}>Current Password</label><input type="password" style={s.input} placeholder="••••••••" /></div>
                <div><label style={s.label}>New Password</label><input type="password" style={s.input} placeholder="••••••••" /></div>
                <div><label style={s.label}>Confirm New Password</label><input type="password" style={s.input} placeholder="••••••••" /></div>
              </div>
            </div>
            <div style={s.card}>
              <h3 style={s.h3}>Two-Factor Authentication</h3>
              <p style={s.sub}>Add an extra layer of security to your account via OTP.</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Shield size={18} color="#2563EB" />
                  <span style={{ fontSize: 14, fontWeight: 600, color: '#0F172A' }}>OTP via registered mobile</span>
                </div>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#16A34A', background: '#F0FDF4', padding: '3px 10px', borderRadius: 20 }}>Enabled</span>
              </div>
            </div>
          </div>
        )}

        {/* Save Button */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: 8 }}>
          <button onClick={handleSave}
            style={{ padding: '10px 24px', fontSize: 14, fontWeight: 700, background: saved ? '#16A34A' : '#2563EB', color: '#fff', border: 'none', borderRadius: 9, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, transition: 'background 200ms' }}>
            {saved ? <><Check size={15} /> Saved</> : <><Save size={15} /> Save Changes</>}
          </button>
        </div>
      </PageContainer>
    </AppShell>
  );
}
