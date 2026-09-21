import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Settings,
  Users,
  ShieldCheck,
  Building2,
  Layers,
  GitBranch,
  BookOpen,
  Award,
  Clock,
  Bell,
  FileText,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  Download,
  Plus,
  Search,
  Filter,
  Check,
  X,
  Lock,
  Cpu,
  Server,
  Zap,
  Flame,
  Droplet
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHero from '../../components/layout/PageHero';
import StatusChip from '../../components/ui/StatusChip';
import Modal from '../../components/ui/Modal';
import RightContextDrawer from '../../components/ui/RightContextDrawer';

/* ============================================================
   ADMIN DATA MODELS
   ============================================================ */

const SYSTEM_USERS = [
  {
    id: 'USR-MH-001',
    name: 'Shri Rajendra Joshi',
    role: 'Officer',
    dept: 'Directorate of Industrial Safety & Health (DISH)',
    district: 'Nagpur & Vidarbha Zone',
    status: 'Active',
    lastLogin: 'Today at 09:14 AM',
    permissions: ['Scrutiny', 'Form 4 Sanction', 'Query Dispatch']
  },
  {
    id: 'USR-MH-002',
    name: 'Er. Rajesh Shinde',
    role: 'Inspector',
    dept: 'DISH / MPCB Joint Taskforce',
    district: 'Nagpur Zone',
    status: 'Active',
    lastLogin: 'Today at 08:30 AM',
    permissions: ['On-Site Audit', 'GPS Evidence Upload', 'Report Signature']
  },
  {
    id: 'USR-MH-003',
    name: 'Dr. Anita Kulkarni',
    role: 'Department Head',
    dept: 'Maharashtra Pollution Control Board (MPCB)',
    district: 'Statewide / Vidarbha',
    status: 'Active',
    lastLogin: 'Yesterday at 05:45 PM',
    permissions: ['Appellate Review', 'Policy Oversight', 'Officer Reallocation']
  },
  {
    id: 'USR-MH-004',
    name: 'Vikram Joshi (Director)',
    role: 'Entrepreneur',
    dept: 'GreenChem Industries Pvt Ltd',
    district: 'Nagpur MIDC',
    status: 'Active',
    lastLogin: 'Today at 10:20 AM',
    permissions: ['Dossier Submission', 'Vault Access', 'RTS Appeal Filing']
  }
];

const APPROVAL_RULES = [
  {
    id: 'RUL-CPCB-RED',
    name: 'Red Category Specialty Chemical Rule',
    dept: 'MPCB & Environment',
    priority: 'Critical',
    conditions: [
      'Pollution Category: Red',
      'Effluent Discharge > 50 KLD',
      'Capital Outlay > ₹25 Cr'
    ],
    outputs: [
      'MPCB CTE Required (45d SLA)',
      'Zero Liquid Discharge (ZLD) Mass Balance Mandatory',
      'Continuous Online Telemetry (CEMS) Mandated',
      'Joint Field Inspection Required'
    ],
    status: 'Active',
    lastUpdated: '15 Aug 2026'
  },
  {
    id: 'RUL-DISH-HAZ',
    name: 'High Hazard Chemical Plant Safety Rule',
    dept: 'DISH (Safety)',
    priority: 'High',
    conditions: [
      'Hazardous Chemical Storage > 10 Metric Tons',
      'Worker Capacity > 50 Personnel'
    ],
    outputs: [
      'DISH Form 4 Factory Plan Sanction',
      '6m Peripheral Fire Setback Verification',
      'Occupational Health Center Mandate'
    ],
    status: 'Active',
    lastUpdated: '01 Aug 2026'
  },
  {
    id: 'RUL-PWR-33KV',
    name: 'High Tension Industrial Feeder Rule',
    dept: 'MSEDCL & Energy',
    priority: 'Medium',
    conditions: [
      'Contract Demand > 2,000 kVA',
      'Dedicated Substation Required'
    ],
    outputs: [
      '33kV Dedicated Express Feeder Technical Feasibility',
      'Chief Electrical Inspectorate Safety Permit'
    ],
    status: 'Active',
    lastUpdated: '10 Jul 2026'
  }
];

const WORKFLOW_STEPS = [
  { id: 'step1', name: '1. Single-Window Dossier Filing', actor: 'Entrepreneur', sla: 'Day 0', ai: 'AI Laser OCR Pre-Scrutiny' },
  { id: 'step2', name: '2. Multi-Department Parallel Routing', actor: 'UdyamSetu Orchestration Engine', sla: 'Instant (~0.4s)', ai: 'Automated DAG Dependency Engine' },
  { id: 'step3', name: '3. Technical Officer Scrutiny', actor: 'Scrutiny Desk Officer', sla: '15 Days Target', ai: 'Vector Anomaly Verification' },
  { id: 'step4', name: '4. Joint Field Safety & Pollution Audit', actor: 'Inspector Taskforce', sla: '7 Days Window', ai: 'GPS Geofenced Evidence Logging' },
  { id: 'step5', name: '5. Digital NOC & Form 4 Grant', actor: 'Regional Director / Competent Authority', sla: '3 Days SLA', ai: 'HSM Cryptographic SHA-256 Seal' }
];

export default function AdminDashboard(props) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'users' | 'rules' | 'workflows' | 'sla' | 'ai'
  const [selectedUser, setSelectedUser] = useState(null);
  const [newRuleModalOpen, setNewRuleModalOpen] = useState(false);

  return (
    <AppShell breadcrumbs={['Admin Operating System', 'Master Configuration']} portal="admin" {...props}>
      <PageContainer>
        
        {/* ============================================================
            1. ADMIN COMMAND HERO
            ============================================================ */}
        <PageHero
          badge="UDYAMSETU • STATE ENTERPRISE ADMINISTRATION"
          title="Government Platform Administration & Rules Engine"
          subtitle="Configure multi-department regulatory catalogs, automated DAG workflow routing, statutory SLA escalation matrices, and AI scrutiny thresholds."
          status="completed"
          actions={[
            { label: 'Create Approval Rule', icon: Plus, onClick: () => setNewRuleModalOpen(true), primary: true },
            { label: 'System Health Check', icon: Server, onClick: () => alert('All 14 State Department microservices healthy (99.99% uptime).') }
          ]}
          metrics={[
            { label: 'REGISTERED ORGANIZATIONS', value: '1,240 Units', color: '#0F172A', sub: 'Across 36 Districts' },
            { label: 'GOVERNMENT OFFICERS', value: '142 Active Desks', color: '#2563EB', sub: 'DISH, MPCB, Fire, MSEDCL' },
            { label: 'CONFIGURED APPROVALS', value: '48 Clearances', color: '#16A34A', sub: '100% Digitalized' },
            { label: 'SYSTEM HEALTH & UPTIME', value: '100% Operational', color: '#16A34A', sub: '99.99% Cloud Uptime' }
          ]}
        />

        {/* ============================================================
            2. CONFIGURATION TABS NAVIGATION
            ============================================================ */}
        <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '6px', display: 'flex', gap: '4px', overflowX: 'auto' }}>
          {[
            { id: 'overview', label: 'Master Operations', icon: Layers },
            { id: 'users', label: 'Users & Roles (142)', icon: Users },
            { id: 'rules', label: 'Approval Rules Engine', icon: Sliders },
            { id: 'workflows', label: 'Workflow DAG Builder', icon: GitBranch },
            { id: 'sla', label: 'Statutory SLA Matrix', icon: Clock },
            { id: 'ai', label: 'AI OCR & Intelligence Settings', icon: Cpu }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  backgroundColor: isActive ? '#2563EB' : 'transparent',
                  color: isActive ? '#FFFFFF' : '#475569',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  whiteSpace: 'nowrap',
                  transition: 'all 150ms ease'
                }}
              >
                <Icon size={15} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ============================================================
            3. TAB CONTENT: OVERVIEW
            ============================================================ */}
        {activeTab === 'overview' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* System Status Matrix */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
              <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '18px' }}>
                <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>DATABASE CLUSTER</div>
                <div style={{ fontSize: '20px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)', marginTop: 4 }}>Healthy (2.1ms)</div>
                <div style={{ fontSize: '12px', color: '#64748B', marginTop: 2 }}>PostgreSQL + TimescaleDB</div>
              </div>
              <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '18px' }}>
                <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>AI LASER OCR ENGINE</div>
                <div style={{ fontSize: '20px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)', marginTop: 4 }}>99.4% Accuracy</div>
                <div style={{ fontSize: '12px', color: '#64748B', marginTop: 2 }}>GPU Cluster Active</div>
              </div>
              <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '18px' }}>
                <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>MAHARASHTRA RTS API</div>
                <div style={{ fontSize: '20px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)', marginTop: 4 }}>Synchronized</div>
                <div style={{ fontSize: '12px', color: '#64748B', marginTop: 2 }}>State Portal Gateway</div>
              </div>
              <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '18px' }}>
                <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>DIGITAL SIGNATURE (HSM)</div>
                <div style={{ fontSize: '20px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)', marginTop: 4 }}>Active SHA-256</div>
                <div style={{ fontSize: '12px', color: '#64748B', marginTop: 2 }}>FIPS 140-2 Level 3</div>
              </div>
            </div>

            {/* Quick Rules & Catalog Summary */}
            <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
              <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#0F172A', marginBottom: '16px' }}>
                Active Regulatory Approval Catalog
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
                <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>POLLUTION CONTROL (MPCB)</div>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: '#0F172A', marginTop: 4 }}>Consent to Establish & Operate</div>
                  <div style={{ fontSize: '12px', color: '#64748B', marginTop: 2 }}>Red, Orange, Green categorizations with ZLD recovery validation.</div>
                </div>
                <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>INDUSTRIAL SAFETY (DISH)</div>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: '#0F172A', marginTop: 4 }}>Factory Building Plan & Form 4 License</div>
                  <div style={{ fontSize: '12px', color: '#64748B', marginTop: 2 }}>Chartered structural stability and hazardous material containment.</div>
                </div>
                <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>POWER DISTRIBUTION (MSEDCL)</div>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: '#0F172A', marginTop: 4 }}>33kV / 132kV Dedicated Express Feeder</div>
                  <div style={{ fontSize: '12px', color: '#64748B', marginTop: 2 }}>Substation feasibility and MERC industrial tariff concession.</div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ============================================================
            4. TAB CONTENT: USERS & ROLES
            ============================================================ */}
        {activeTab === 'users' && (
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div>
                <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#0F172A' }}>Platform User Directory & Role-Based Access</h3>
                <p style={{ fontSize: '12px', color: '#64748B' }}>Manage permissions across Entrepreneurs, Officers, Inspectors, and State Policy Leadership.</p>
              </div>
              <button onClick={() => alert('Add User dialog...')} className="btn btn-primary btn-sm" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Plus size={14} />
                <span>Invite New Officer</span>
              </button>
            </div>

            <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0', textAlign: 'left', fontSize: '12px', color: '#64748B' }}>
                  <th style={{ padding: '12px 14px' }}>Name & ID</th>
                  <th style={{ padding: '12px 14px' }}>Role</th>
                  <th style={{ padding: '12px 14px' }}>Department</th>
                  <th style={{ padding: '12px 14px' }}>Jurisdiction</th>
                  <th style={{ padding: '12px 14px' }}>Status</th>
                  <th style={{ padding: '12px 14px' }}>Last Login</th>
                  <th style={{ padding: '12px 14px' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {SYSTEM_USERS.map((usr) => (
                  <tr key={usr.id} style={{ borderBottom: '1px solid #F1F5F9', fontSize: '13px' }}>
                    <td style={{ padding: '12px 14px' }}>
                      <div style={{ fontWeight: 600, color: '#0F172A' }}>{usr.name}</div>
                      <div style={{ fontSize: '11px', color: '#2563EB', fontFamily: 'var(--font-mono)' }}>{usr.id}</div>
                    </td>
                    <td style={{ padding: '12px 14px' }}>
                      <span style={{ fontSize: '11px', fontWeight: 600, padding: '2px 8px', borderRadius: 4, backgroundColor: '#EFF6FF', color: '#2563EB' }}>
                        {usr.role}
                      </span>
                    </td>
                    <td style={{ padding: '12px 14px', color: '#64748B' }}>{usr.dept}</td>
                    <td style={{ padding: '12px 14px', color: '#0F172A' }}>{usr.district}</td>
                    <td style={{ padding: '12px 14px' }}>
                      <span style={{ fontSize: '11px', color: '#16A34A', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
                        <CheckCircle2 size={13} />
                        <span>{usr.status}</span>
                      </span>
                    </td>
                    <td style={{ padding: '12px 14px', color: '#64748B', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>{usr.lastLogin}</td>
                    <td style={{ padding: '12px 14px' }}>
                      <button onClick={() => setSelectedUser(usr)} className="btn btn-secondary btn-sm" style={{ fontSize: '11px', padding: '4px 8px' }}>
                        Permissions
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ============================================================
            5. TAB CONTENT: APPROVAL RULES ENGINE
            ============================================================ */}
        {activeTab === 'rules' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div>
                  <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#0F172A' }}>
                    Automated Regulatory Rules Engine
                  </h3>
                  <p style={{ fontSize: '12px', color: '#64748B' }}>
                    Configures which state clearances, inspections, and documents are automatically triggered based on industry parameters.
                  </p>
                </div>
                <button onClick={() => setNewRuleModalOpen(true)} className="btn btn-primary btn-sm" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Plus size={14} />
                  <span>Add New Statutory Rule</span>
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {APPROVAL_RULES.map((rule) => (
                  <div
                    key={rule.id}
                    style={{
                      backgroundColor: '#F8FAFC',
                      border: '1px solid #E2E8F0',
                      borderRadius: '12px',
                      padding: '20px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                          {rule.id}
                        </span>
                        <span style={{ fontSize: '11px', fontWeight: 600, color: rule.priority === 'Critical' ? '#DC2626' : '#2563EB', backgroundColor: rule.priority === 'Critical' ? '#FEF2F2' : '#EFF6FF', padding: '2px 8px', borderRadius: 4 }}>
                          {rule.priority} Priority
                        </span>
                      </div>
                      <span style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
                        Last Updated: {rule.lastUpdated}
                      </span>
                    </div>

                    <h4 style={{ fontSize: '16px', fontWeight: 600, color: '#0F172A' }}>
                      {rule.name}
                    </h4>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                      <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0' }}>
                        <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', marginBottom: 6 }}>
                          IF CONDITIONS MET (TRIGGER)
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          {rule.conditions.map((c, i) => (
                            <div key={i} style={{ fontSize: '12px', color: '#0F172A', display: 'flex', alignItems: 'center', gap: 6 }}>
                              <span style={{ color: '#2563EB', fontWeight: 700 }}>●</span>
                              <span>{c}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0' }}>
                        <div style={{ fontSize: '11px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)', marginBottom: 6 }}>
                          THEN AUTOMATICALLY MANDATE (OUTPUT)
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          {rule.outputs.map((o, i) => (
                            <div key={i} style={{ fontSize: '12px', color: '#166534', display: 'flex', alignItems: 'center', gap: 6 }}>
                              <CheckCircle2 size={13} color="#16A34A" />
                              <span>{o}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================
            6. TAB CONTENT: WORKFLOW BUILDER
            ============================================================ */}
        {activeTab === 'workflows' && (
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div>
                <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#0F172A' }}>
                  Visual Workflow DAG & Orchestration Canvas
                </h3>
                <p style={{ fontSize: '12px', color: '#64748B' }}>
                  Multi-department parallel routing engine with automatic AI pre-validation gates.
                </p>
              </div>
              <button onClick={() => alert('Publishing updated state workflow DAG...')} className="btn btn-primary btn-sm">
                Publish Workflow Version 2.4
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {WORKFLOW_STEPS.map((st, idx) => (
                <div
                  key={st.id}
                  style={{
                    padding: '16px 20px',
                    borderRadius: '10px',
                    backgroundColor: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', backgroundColor: '#2563EB', color: '#fff', fontSize: '13px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {idx + 1}
                    </div>
                    <div>
                      <div style={{ fontSize: '15px', fontWeight: 600, color: '#0F172A' }}>{st.name}</div>
                      <div style={{ fontSize: '12px', color: '#64748B' }}>Actor: {st.actor} • SLA: {st.sla}</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '11px', color: '#4F46E5', backgroundColor: '#EEF2FF', padding: '4px 10px', borderRadius: 6, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Sparkles size={13} />
                      <span>{st.ai}</span>
                    </span>
                    <button onClick={() => alert(`Configuring properties for ${st.name}`)} className="btn btn-secondary btn-sm" style={{ fontSize: '11px', padding: '4px 8px' }}>
                      Configure Step
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================
            7. TAB CONTENT: SLA MATRIX
            ============================================================ */}
        {activeTab === 'sla' && (
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div>
                <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#0F172A' }}>
                  Statutory SLA Timelines & Multi-Tier Escalation Matrix
                </h3>
                <p style={{ fontSize: '12px', color: '#64748B' }}>
                  Guaranteed turnaround times enacted under the Maharashtra Right to Public Services Act 2015.
                </p>
              </div>
              <button onClick={() => alert('Save SLA configuration')} className="btn btn-primary btn-sm">
                Save SLA Matrix
              </button>
            </div>

            <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0', textAlign: 'left', fontSize: '12px', color: '#64748B' }}>
                  <th style={{ padding: '12px 14px' }}>Statutory Approval Service</th>
                  <th style={{ padding: '12px 14px' }}>Department</th>
                  <th style={{ padding: '12px 14px' }}>Statutory SLA</th>
                  <th style={{ padding: '12px 14px' }}>Level 1 Officer Alert</th>
                  <th style={{ padding: '12px 14px' }}>Level 2 Head Escalation</th>
                  <th style={{ padding: '12px 14px' }}>Level 3 Collector Penalty</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #F1F5F9', fontSize: '13px' }}>
                  <td style={{ padding: '12px 14px', fontWeight: 600, color: '#0F172A' }}>Consent to Establish (CTE - Red)</td>
                  <td style={{ padding: '12px 14px', color: '#64748B' }}>MPCB</td>
                  <td style={{ padding: '12px 14px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>45 Days</td>
                  <td style={{ padding: '12px 14px', color: '#D97706' }}>Day 35 (-10d)</td>
                  <td style={{ padding: '12px 14px', color: '#DC2626' }}>Day 40 (-5d)</td>
                  <td style={{ padding: '12px 14px', color: '#7C3AED', fontWeight: 600 }}>Day 46 (+1d)</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #F1F5F9', fontSize: '13px' }}>
                  <td style={{ padding: '12px 14px', fontWeight: 600, color: '#0F172A' }}>Factory Building Plan Sanction</td>
                  <td style={{ padding: '12px 14px', color: '#64748B' }}>DISH</td>
                  <td style={{ padding: '12px 14px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>30 Days</td>
                  <td style={{ padding: '12px 14px', color: '#D97706' }}>Day 22 (-8d)</td>
                  <td style={{ padding: '12px 14px', color: '#DC2626' }}>Day 26 (-4d)</td>
                  <td style={{ padding: '12px 14px', color: '#7C3AED', fontWeight: 600 }}>Day 31 (+1d)</td>
                </tr>
                <tr style={{ borderBottom: '1px solid #F1F5F9', fontSize: '13px' }}>
                  <td style={{ padding: '12px 14px', fontWeight: 600, color: '#0F172A' }}>33kV Substation Feeder Line Sanction</td>
                  <td style={{ padding: '12px 14px', color: '#64748B' }}>MSEDCL</td>
                  <td style={{ padding: '12px 14px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>30 Days</td>
                  <td style={{ padding: '12px 14px', color: '#D97706' }}>Day 22 (-8d)</td>
                  <td style={{ padding: '12px 14px', color: '#DC2626' }}>Day 26 (-4d)</td>
                  <td style={{ padding: '12px 14px', color: '#7C3AED', fontWeight: 600 }}>Day 31 (+1d)</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* ============================================================
            8. TAB CONTENT: AI SETTINGS
            ============================================================ */}
        {activeTab === 'ai' && (
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#0F172A' }}>
              AI Intelligence, OCR & Grounding Controls
            </h3>
            <p style={{ fontSize: '12px', color: '#64748B' }}>
              Configure confidence gates and automated extraction policies across the platform.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
              <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A' }}>AI Laser OCR Document Pre-Scrutiny</span>
                  <input type="checkbox" defaultChecked style={{ width: 18, height: 18, accentColor: '#2563EB' }} />
                </div>
                <p style={{ fontSize: '12px', color: '#64748B' }}>Automatically extracts 7/12 land parcel numbers, ZLD flowsheets, and fire setbacks upon upload.</p>
                <div style={{ fontSize: '11px', color: '#2563EB', fontWeight: 600 }}>Confidence Threshold: 98.0%</div>
              </div>

              <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A' }}>Parallel DAG Routing Optimizer</span>
                  <input type="checkbox" defaultChecked style={{ width: 18, height: 18, accentColor: '#2563EB' }} />
                </div>
                <p style={{ fontSize: '12px', color: '#64748B' }}>Enables simultaneous processing across non-dependent approvals (e.g. DISH building plan + 33kV power line).</p>
                <div style={{ fontSize: '11px', color: '#16A34A', fontWeight: 600 }}>Saves average 18 days per project</div>
              </div>
            </div>
          </div>
        )}

        {/* USER PERMISSIONS DRAWER */}
        <RightContextDrawer
          isOpen={!!selectedUser}
          onClose={() => setSelectedUser(null)}
          title={selectedUser?.name}
          subtitle={`${selectedUser?.role} • ${selectedUser?.dept}`}
          tabs={[
            { id: 'perms', label: 'Role Permissions' },
            { id: 'audit', label: 'Access Audit Log' }
          ]}
          activeTab="perms"
          footer={
            <button onClick={() => setSelectedUser(null)} className="btn btn-secondary btn-sm" style={{ width: '100%' }}>
              Close User Profile
            </button>
          }
        >
          {selectedUser && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ padding: '16px', borderRadius: '10px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>JURISDICTION</div>
                <div style={{ fontSize: '15px', fontWeight: 600, color: '#0F172A', marginTop: 2 }}>{selectedUser.district}</div>
              </div>

              <div>
                <h4 style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A', marginBottom: 8 }}>Granted Statutory Capabilities</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {selectedUser.permissions.map((p, i) => (
                    <div key={i} style={{ padding: '8px 12px', borderRadius: 6, backgroundColor: '#EFF6FF', color: '#2563EB', fontSize: '12px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
                      <ShieldCheck size={14} />
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </RightContextDrawer>

        {/* NEW RULE MODAL */}
        <Modal
          isOpen={newRuleModalOpen}
          onClose={() => setNewRuleModalOpen(false)}
          title="Create Statutory Approval Rule (Rules Engine)"
          subtitle="Define condition triggers to automatically attach state approvals, inspections, and documents."
          footer={
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => setNewRuleModalOpen(false)} className="btn btn-secondary btn-sm">
                Cancel
              </button>
              <button
                onClick={() => {
                  alert('Statutory Rule compiled and deployed to UdyamSetu engine!');
                  setNewRuleModalOpen(false);
                }}
                className="btn btn-primary btn-sm"
              >
                Compile & Save Rule
              </button>
            </div>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="form-group">
              <label className="form-label">Rule Name</label>
              <input type="text" className="form-input" placeholder="e.g. Hazardous Battery Manufacturing Safety Mandate" defaultValue="Battery Gigafactory Safety & Environmental Rule" />
            </div>
            <div className="form-group">
              <label className="form-label">Target Department</label>
              <select className="form-select" defaultValue="MPCB">
                <option value="MPCB">Maharashtra Pollution Control Board (MPCB)</option>
                <option value="DISH">Directorate of Industrial Safety & Health (DISH)</option>
                <option value="MSEDCL">Maharashtra State Electricity Distribution (MSEDCL)</option>
                <option value="FIRE">Directorate of Fire Services</option>
              </select>
            </div>
          </div>
        </Modal>

      </PageContainer>
    </AppShell>
  );
}
