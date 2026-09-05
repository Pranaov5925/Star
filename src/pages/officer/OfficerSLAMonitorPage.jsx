import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Clock,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Building,
  ArrowRight,
  TrendingUp,
  Download,
  AlertCircle
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import StatusChip from '../../components/ui/StatusChip';

const SLA_BREACH_ITEMS = [
  {
    id: 'APP-MPCB-08491',
    applicant: 'GreenChem Industries Pvt Ltd',
    dept: 'MPCB (Pollution)',
    approval: 'Consent to Establish (CTE - Red Category)',
    officer: 'S. Patil (Sub-Regional Officer)',
    daysRemaining: 4,
    statutorySla: 45,
    escalationStage: 'Collector Early Warning Alert Dispatched',
    priority: 'Critical',
    risk: 'High'
  },
  {
    id: 'APP-DISH-09204',
    applicant: 'GreenChem Industries Pvt Ltd',
    dept: 'DISH (Safety)',
    approval: 'Factory Building Plan Approval',
    officer: 'R. K. Shinde (Joint Director)',
    daysRemaining: 9,
    statutorySla: 30,
    escalationStage: 'Normal Scrutiny Horizon',
    priority: 'High',
    risk: 'Low'
  },
  {
    id: 'APP-PWR-04910',
    applicant: 'Sahyadri Energy Solutions',
    dept: 'MSEDCL (Power)',
    approval: '33kV Substation Feeder Line',
    officer: 'P. V. Kulkarni (Executive Engineer)',
    daysRemaining: 18,
    statutorySla: 30,
    escalationStage: 'Feasibility Stage',
    priority: 'Medium',
    risk: 'Low'
  }
];

export default function OfficerSLAMonitorPage(props) {
  const navigate = useNavigate();

  return (
    <AppShell breadcrumbs={['Officer Portal', 'SLA Monitor']} portal="officer" {...props}>
      <PageContainer>
        
                {/* STREAMLINED HEADER */}
        <PageHeader
          badge="MAHARASHTRA RTS ACT 2015"
          title="Statutory SLA Monitor & Escalation Radar"
          description="Real-time compliance monitoring tracking individual scrutiny officer velocity, average turnaround days, and automated escalation triggers."
          primaryAction={{
            label: 'Export RTS Compliance Report',
            icon: ShieldCheck,
            onClick: () => alert('Exporting departmental RTS report...')
          }}
        />

        {/* SLA BREACH RADAR TABLE */}
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#0F172A' }}>
              Statutory Countdown & Officer Escalation Tracker
            </h3>
            <button onClick={() => alert('Exporting departmental RTS report.')} className="btn btn-secondary btn-sm">
              Export RTS Compliance Report
            </button>
          </div>

          <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0', textAlign: 'left', fontSize: '12px', color: '#64748B' }}>
                <th style={{ padding: '12px 14px' }}>Application</th>
                <th style={{ padding: '12px 14px' }}>Department</th>
                <th style={{ padding: '12px 14px' }}>Desk Officer</th>
                <th style={{ padding: '12px 14px' }}>SLA Days Left</th>
                <th style={{ padding: '12px 14px' }}>RTS Escalation Status</th>
                <th style={{ padding: '12px 14px' }}>Priority</th>
                <th style={{ padding: '12px 14px' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {SLA_BREACH_ITEMS.map((item) => (
                <tr key={item.id} style={{ borderBottom: '1px solid #F1F5F9', fontSize: '13px' }}>
                  <td style={{ padding: '12px 14px' }}>
                    <div style={{ fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>{item.id}</div>
                    <div style={{ fontSize: '11px', color: '#64748B' }}>{item.applicant}</div>
                  </td>
                  <td style={{ padding: '12px 14px', color: '#64748B' }}>{item.dept}</td>
                  <td style={{ padding: '12px 14px', color: '#0F172A' }}>{item.officer}</td>
                  <td style={{ padding: '12px 14px' }}>
                    <div style={{ fontWeight: 700, color: item.daysRemaining <= 5 ? '#DC2626' : '#16A34A', fontFamily: 'var(--font-mono)' }}>
                      {item.daysRemaining} Days
                    </div>
                    <div style={{ fontSize: '10px', color: '#64748B' }}>Statutory: {item.statutorySla}d</div>
                  </td>
                  <td style={{ padding: '12px 14px', color: item.daysRemaining <= 5 ? '#DC2626' : '#475569', fontWeight: 500 }}>
                    {item.escalationStage}
                  </td>
                  <td style={{ padding: '12px 14px' }}>
                    <span
                      style={{
                        fontSize: '10px',
                        fontWeight: 700,
                        padding: '1px 6px',
                        borderRadius: '4px',
                        fontFamily: 'var(--font-mono)',
                        backgroundColor: item.priority === 'Critical' ? '#FEF2F2' : '#EFF6FF',
                        color: item.priority === 'Critical' ? '#DC2626' : '#2563EB'
                      }}
                    >
                      {item.priority}
                    </span>
                  </td>
                  <td style={{ padding: '12px 14px' }}>
                    <button
                      onClick={() => navigate('/officer')}
                      className="btn btn-primary btn-sm"
                      style={{ fontSize: '11px', padding: '4px 10px' }}
                    >
                      Fast-Track Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </PageContainer>
    </AppShell>
  );
}
