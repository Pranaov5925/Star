import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderOpen,
  GitBranch,
  FileText,
  Vault,
  Eye,
  Award,
  AlertCircle,
  Bell,
  Bot,
  Settings,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Building2,
  Users,
  ShieldCheck,
  BarChart3,
  Wrench,
  ClipboardList,
  RefreshCw,
  Zap,
  Search,
  X,
  Command,
  Plus,
  LogOut,
  UserCheck,
  UploadCloud,
  Calendar,
  Sparkles,
  Layers,
  FileCheck,
  Building,
  Check
} from 'lucide-react';
import { MOCK_NOTIFICATIONS } from '../../data/mockData';
import FloatingAIAssistant from '../ui/FloatingAIAssistant';
import WhatIfSimulatorModal from '../ui/WhatIfSimulatorModal';
import Modal from '../ui/Modal';

/* ============================================================
   ORGANIZATIONS & PROJECTS DATA
   ============================================================ */
const ORGANIZATIONS = [
  { id: 'org-1', name: 'GreenChem Industries Pvt Ltd', division: 'Nagpur Manufacturing Division' },
  { id: 'org-2', name: 'Sahyadri Energy Solutions Ltd', division: 'Pune Clean Mobility Division' },
  { id: 'org-3', name: 'Marathwada Bio-Refineries Corp', division: 'Chhatrapati Sambhajinagar Unit' }
];

const PROJECTS = [
  { id: 'proj-1', name: 'GreenChem Chemical Plant', location: 'Nagpur MIDC', health: 92, status: 'On-Track' },
  { id: 'proj-2', name: 'Sahyadri Battery Gigafactory', location: 'MIDC Chakan Phase II, Pune', health: 96, status: 'On-Track' },
  { id: 'proj-3', name: 'Marathwada Agro-Biotech Hub', location: 'Shendra DMIC Smart City', health: 84, status: 'Review' }
];

const PORTAL_ROLES = [
  { role: 'entrepreneur', label: 'Entrepreneur / Unit Owner', title: 'Vikram Joshi (Director)', sub: 'GreenChem Industries • Nagpur MIDC', avatar: 'VJ', path: '/dashboard', defaultPath: '/dashboard' },
  { role: 'officer', label: 'Government Scrutiny Officer', title: 'Rajendra Joshi (Joint Director DISH)', sub: 'DISH & MPCB Taskforce • Vidarbha', avatar: 'RJ', path: '/officer', defaultPath: '/officer' },
  { role: 'inspector', label: 'Field Safety Inspector', title: 'Er. Rajesh Shinde (Field Inspector)', sub: 'Directorate of Industrial Safety & Health', avatar: 'RS', path: '/inspector', defaultPath: '/inspector' },
  { role: 'department', label: 'Department Head (MPCB / DISH)', title: 'Dr. Anita Kulkarni (Regional Officer)', sub: 'Maharashtra Pollution Control Board', avatar: 'AK', path: '/department', defaultPath: '/department' },
  { role: 'policy', label: 'State Policy Maker / Principal Sec.', title: 'Shri A. K. Mehta (Principal Secretary)', sub: 'Industries Department • Govt. of Maharashtra', avatar: 'AM', path: '/policy', defaultPath: '/policy' },
  { role: 'admin', label: 'Platform Administrator', title: 'State Admin (MAITRI 2.0+ OS)', sub: 'Information Technology Directorate', avatar: 'AD', path: '/admin', defaultPath: '/admin' }
];

/* ============================================================
   PORTAL CONFIGURATIONS & NAVIGATION GROUPS
   ============================================================ */
const NAV_GROUPS = {
  entrepreneur: [
    {
      label: 'PROJECT',
      items: [
        { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/projects', icon: FolderOpen, label: 'Projects' },
        { path: '/approval-navigator', icon: GitBranch, label: 'Approval Navigator' },
      ]
    },
    {
      label: 'OPERATIONS',
      items: [
        { path: '/applications', icon: FileText, label: 'Applications', badge: 2 },
        { path: '/document-vault', icon: Vault, label: 'Document Vault' },
        { path: '/compliance', icon: ShieldCheck, label: 'Compliance & Licences' },
      ]
    },
    {
      label: 'SUPPORT',
      items: [
        { path: '/incentives', icon: Zap, label: 'Government Schemes' },
        { path: '/grievances', icon: AlertCircle, label: 'Grievances' },
        { path: '/notifications', icon: Bell, label: 'Notifications', badge: 3 },
        { path: '/ai-assistant', icon: Bot, label: 'AI Assistant' },
        { path: '/help', icon: HelpCircle, label: 'Help & RTS Services' },
      ]
    },
    {
      label: 'SYSTEM',
      items: [
        { path: '/settings', icon: Settings, label: 'Settings' },
      ]
    }
  ],
  officer: [
    {
      label: 'OVERVIEW',
      items: [
        { path: '/officer', icon: LayoutDashboard, label: 'Scrutiny Desk & Queue', badge: 5 },
        { path: '/officer/sla', icon: BarChart3, label: 'Statutory SLA Monitor' },
      ]
    },
    {
      label: 'VERIFICATION',
      items: [
        { path: '/document-vault', icon: Vault, label: 'Document Verification' },
        { path: '/inspector/workspace', icon: ClipboardList, label: 'Field Inspections' },
      ]
    },
    {
      label: 'INTELLIGENCE',
      items: [
        { path: '/department', icon: ShieldCheck, label: 'Department Analytics' },
        { path: '/policy', icon: Building2, label: 'State Industrial Radar' },
      ]
    }
  ],
  inspector: [
    {
      label: 'FIELD INSPECTIONS',
      items: [
        { path: '/inspector', icon: LayoutDashboard, label: 'Inspector Dashboard' },
        { path: '/inspector/workspace', icon: ClipboardList, label: 'Inspection Workspace', badge: 3 },
        { path: '/inspector/report', icon: FileText, label: 'Submit Inspection Report' },
      ]
    },
    {
      label: 'SYSTEM',
      items: [
        { path: '/settings', icon: Settings, label: 'Settings' },
        { path: '/help', icon: HelpCircle, label: 'Inspector SOPs & Help' },
      ]
    }
  ],
  department: [
    {
      label: 'OBSERVATORY',
      items: [
        { path: '/department', icon: LayoutDashboard, label: 'Department Command Center' },
        { path: '/officer/sla', icon: BarChart3, label: 'SLA Compliance Monitor' },
      ]
    },
    {
      label: 'OPERATIONS',
      items: [
        { path: '/officer', icon: ClipboardList, label: 'Officer Scrutiny Desk' },
        { path: '/inspector/workspace', icon: ShieldCheck, label: 'Field Audits' },
      ]
    },
    {
      label: 'POLICY & GROWTH',
      items: [
        { path: '/policy', icon: Building2, label: 'State Industrial Analytics' },
        { path: '/incentives', icon: Zap, label: 'PSI 2024 Scheme Oversight' },
      ]
    }
  ],
  policy: [
    {
      label: 'STATE COMMAND',
      items: [
        { path: '/policy', icon: LayoutDashboard, label: 'Macro Industrial Dashboard' },
        { path: '/department', icon: Building2, label: 'Regional Department Radar' },
      ]
    },
    {
      label: 'STATUTORY & REVENUE',
      items: [
        { path: '/incentives', icon: Zap, label: 'PSI 2024 Subsidies' },
        { path: '/officer/sla', icon: BarChart3, label: 'RTS Statutory Compliance' },
      ]
    }
  ],
  admin: [
    {
      label: 'ADMINISTRATION',
      items: [
        { path: '/admin', icon: LayoutDashboard, label: 'Admin Command Center' },
        { path: '/officer/sla', icon: BarChart3, label: 'SLA Escalation Engine' },
        { path: '/notifications', icon: Bell, label: 'System Audit Logs' },
      ]
    },
    {
      label: 'SYSTEM',
      items: [
        { path: '/settings', icon: Settings, label: 'System Settings' },
        { path: '/help', icon: HelpCircle, label: 'Help & Knowledge Base' },
      ]
    }
  ]
};

/* ============================================================
   LEFT SIDEBAR COMPONENT
   ============================================================ */
export function Sidebar({ portal = 'entrepreneur', collapsed, onToggle }) {
  const location = useLocation();
  const navigate = useNavigate();

  const [selectedOrg, setSelectedOrg] = useState(ORGANIZATIONS[0]);
  const [selectedProj, setSelectedProj] = useState(PROJECTS[0]);
  const [orgDropdownOpen, setOrgDropdownOpen] = useState(false);
  const [projDropdownOpen, setProjDropdownOpen] = useState(false);

  const navGroups = NAV_GROUPS[portal] || NAV_GROUPS.entrepreneur;

  return (
    <aside className={`app-sidebar ${collapsed ? 'collapsed' : ''}`}>
      {/* 1. Header: Maharashtra Platform Logo */}
      <div className="sidebar-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', overflow: 'hidden' }}>
          <div
            className="sidebar-logo"
            onClick={collapsed ? onToggle : undefined}
            title={collapsed ? 'Click to expand sidebar' : 'MAITRI 2.0+ OS'}
            style={{ cursor: collapsed ? 'pointer' : 'default' }}
          >
            <span style={{ color: '#FFFFFF', fontWeight: 700, fontSize: '13px', fontFamily: 'var(--font-mono)' }}>MH</span>
          </div>
          {!collapsed && (
            <div>
              <div className="sidebar-logo-text">MAITRI 2.0+ OS</div>
              <div className="sidebar-logo-sub">Govt. of Maharashtra</div>
            </div>
          )}
        </div>

        <button
          onClick={onToggle}
          className="btn btn-ghost btn-icon btn-sm"
          style={collapsed ? { width: '28px', height: '28px', borderRadius: '6px' } : { marginLeft: 'auto', borderRadius: '6px' }}
          title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* 2. Organization Switcher */}
      {!collapsed && (
        <div style={{ padding: '10px 16px', borderBottom: '1px solid var(--color-border)', position: 'relative' }}>
          <div
            onClick={() => { setOrgDropdownOpen(!orgDropdownOpen); setProjDropdownOpen(false); }}
            style={{
              padding: '8px 12px',
              borderRadius: '8px',
              backgroundColor: 'var(--color-surface-2)',
              border: '1px solid var(--color-border)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px'
            }}
          >
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontSize: '10px', fontWeight: 700, color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                ORGANIZATION
              </div>
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-text-primary)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                {selectedOrg.name}
              </div>
            </div>
            <ChevronDown size={14} color="var(--color-text-secondary)" style={{ flexShrink: 0 }} />
          </div>

          {orgDropdownOpen && (
            <div
              style={{
                position: 'absolute',
                top: '100%',
                left: '16px',
                right: '16px',
                marginTop: '4px',
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--color-border-strong)',
                borderRadius: '10px',
                boxShadow: 'var(--shadow-lg)',
                zIndex: 200,
                padding: '6px'
              }}
            >
              <div style={{ padding: '6px 8px', fontSize: '10px', fontWeight: 700, color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-mono)' }}>
                SWITCH ORGANIZATION
              </div>
              {ORGANIZATIONS.map((org) => (
                <div
                  key={org.id}
                  onClick={() => { setSelectedOrg(org); setOrgDropdownOpen(false); }}
                  style={{
                    padding: '8px 10px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    backgroundColor: selectedOrg.id === org.id ? 'var(--color-accent-light)' : 'transparent',
                    color: selectedOrg.id === org.id ? 'var(--color-accent)' : 'var(--color-text-primary)',
                    fontSize: '12px',
                    fontWeight: 500,
                    marginBottom: '2px'
                  }}
                >
                  <div style={{ fontWeight: 600 }}>{org.name}</div>
                  <div style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>{org.division}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 3. Project Switcher */}
      {!collapsed && (
        <div style={{ padding: '10px 16px', borderBottom: '1px solid var(--color-border)', position: 'relative' }}>
          <div
            onClick={() => { setProjDropdownOpen(!projDropdownOpen); setOrgDropdownOpen(false); }}
            style={{
              padding: '8px 12px',
              borderRadius: '8px',
              backgroundColor: '#FFFFFF',
              border: '1px solid var(--color-border)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px'
            }}
          >
            <div style={{ overflow: 'hidden' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--color-accent)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                  ACTIVE PROJECT
                </span>
                <span style={{ fontSize: '10px', fontWeight: 600, color: '#16A34A', backgroundColor: '#F0FDF4', padding: '1px 6px', borderRadius: '4px' }}>
                  {selectedProj.health}% Health
                </span>
              </div>
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-text-primary)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden', marginTop: '2px' }}>
                {selectedProj.name}
              </div>
              <div style={{ fontSize: '10px', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-mono)' }}>
                {selectedProj.location}
              </div>
            </div>
            <ChevronDown size={14} color="var(--color-text-secondary)" style={{ flexShrink: 0 }} />
          </div>

          {projDropdownOpen && (
            <div
              style={{
                position: 'absolute',
                top: '100%',
                left: '16px',
                right: '16px',
                marginTop: '4px',
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--color-border-strong)',
                borderRadius: '10px',
                boxShadow: 'var(--shadow-lg)',
                zIndex: 200,
                padding: '6px'
              }}
            >
              <div style={{ padding: '6px 8px', fontSize: '10px', fontWeight: 700, color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-mono)' }}>
                SWITCH ACTIVE PROJECT
              </div>
              {PROJECTS.map((proj) => (
                <div
                  key={proj.id}
                  onClick={() => { setSelectedProj(proj); setProjDropdownOpen(false); }}
                  style={{
                    padding: '8px 10px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    backgroundColor: selectedProj.id === proj.id ? 'var(--color-accent-light)' : 'transparent',
                    color: selectedProj.id === proj.id ? 'var(--color-accent)' : 'var(--color-text-primary)',
                    fontSize: '12px',
                    fontWeight: 500,
                    marginBottom: '2px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 600 }}>{proj.name}</span>
                    <span style={{ fontSize: '10px', color: '#16A34A', fontWeight: 600 }}>{proj.health}%</span>
                  </div>
                  <div style={{ fontSize: '10px', color: 'var(--color-text-secondary)' }}>{proj.location}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 4. Navigation Groups */}
      <nav className="sidebar-nav">
        {navGroups.map((group) => (
          <div key={group.label} className="sidebar-group">
            {!collapsed && <div className="sidebar-group-label">{group.label}</div>}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;

                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className={`sidebar-item ${isActive ? 'active' : ''}`}
                    title={collapsed ? item.label : undefined}
                  >
                    <Icon size={18} strokeWidth={1.75} style={{ flexShrink: 0 }} />
                    {!collapsed && (
                      <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {item.label}
                      </span>
                    )}
                    {!collapsed && item.badge && (
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 700,
                          fontFamily: 'var(--font-mono)',
                          padding: '1px 6px',
                          borderRadius: '4px',
                          backgroundColor: isActive ? 'var(--color-accent)' : 'var(--color-surface-2)',
                          color: isActive ? '#FFFFFF' : 'var(--color-text-secondary)'
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* 5. Footer: RTS Compliance Status */}
      {!collapsed && (
        <div style={{ padding: '14px 20px', borderTop: '1px solid var(--color-border)', backgroundColor: '#FFFFFF' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--color-success)', display: 'inline-block' }} />
              <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-text-secondary)', fontFamily: 'var(--font-mono)' }}>
                RTS SYNC ACTIVE
              </span>
            </div>
            <span style={{ fontSize: '10px', color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-mono)' }}>
              v2.4.0
            </span>
          </div>
        </div>
      )}
    </aside>
  );
}

/* ============================================================
   COMMAND PALETTE MODAL (Ctrl/Cmd + K)
   ============================================================ */
export function CommandPalette({ open, onClose, onSelect }) {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);

  const COMMAND_ITEMS = [
    { section: 'Projects', label: 'GreenChem Chemical Manufacturing Plant', sub: 'Nagpur MIDC • 92/100 Health', icon: Building2, path: '/dashboard' },
    { section: 'Projects', label: 'Sahyadri Battery Gigafactory', sub: 'MIDC Chakan Phase II, Pune • Active', icon: Building2, path: '/dashboard' },
    { section: 'Approvals', label: 'Approval Navigator (Dependency DAG)', sub: '14 statutory clearances • Critical path solver', icon: GitBranch, path: '/approval-navigator' },
    { section: 'Approvals', label: 'MPCB Consent to Establish (CTE)', sub: 'Air & Water Act Sec 25 • Statutory 45d SLA', icon: FileCheck, path: '/approval-navigator' },
    { section: 'Approvals', label: 'DISH Factory Building Plan Approval', sub: 'Structural stability & fire setbacks', icon: ShieldCheck, path: '/approval-navigator' },
    { section: 'Documents', label: 'Document Intelligence & Vector OCR Vault', sub: 'Single dossier upload & discrepancy scan', icon: Vault, path: '/document-vault' },
    { section: 'Operations', label: 'Applications Workspace', sub: 'Active scrutiny queue and officer notes', icon: FileText, path: '/applications' },
    { section: 'Operations', label: 'Field Safety Inspections', sub: 'GPS geotagged checklist & evidence', icon: Eye, path: '/inspections' },
    { section: 'Operations', label: 'Compliance & Renewals Center', sub: 'RTS Act timelines & annual filings', icon: ShieldCheck, path: '/compliance' },
    { section: 'Support', label: 'Maharashtra Package Scheme of Incentives (PSI 2024)', sub: '100% stamp duty waiver & power rebate', icon: Zap, path: '/incentives' },
    { section: 'AI Assistant', label: 'Ask AI Regulatory Copilot', sub: 'Grounded Maharashtra Act & Gazette citations', icon: Bot, path: '/ai-assistant' },
    { section: 'Settings', label: 'System Configuration & SLA Rules', sub: 'Workflow builder & notification rules', icon: Settings, path: '/settings' },
  ];

  const filtered = COMMAND_ITEMS.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase()) ||
    item.sub.toLowerCase().includes(query.toLowerCase()) ||
    item.section.toLowerCase().includes(query.toLowerCase())
  );

  const grouped = filtered.reduce((acc, item) => {
    if (!acc[item.section]) acc[item.section] = [];
    acc[item.section].push(item);
    return acc;
  }, {});

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  const handleSelect = (item) => {
    navigate(item.path);
    onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelected((s) => Math.min(s + 1, filtered.length - 1));
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelected((s) => Math.max(s - 1, 0));
    }
    if (e.key === 'Enter' && filtered[selected]) {
      handleSelect(filtered[selected]);
    }
    if (e.key === 'Escape') onClose();
  };

  if (!open) return null;

  let idx = 0;

  return (
    <div className="command-overlay" onClick={onClose}>
      <div className="command-palette" onClick={(e) => e.stopPropagation()}>
        <div className="command-input-wrap">
          <Search size={18} color="var(--color-text-tertiary)" strokeWidth={1.75} />
          <input
            ref={inputRef}
            className="command-input"
            placeholder="Search projects, approvals, documents, regulations, or quick actions..."
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelected(0); }}
            onKeyDown={handleKeyDown}
          />
          {query && (
            <button className="btn btn-ghost btn-icon btn-sm" onClick={() => setQuery('')}>
              <X size={14} />
            </button>
          )}
        </div>

        <div className="command-list">
          {Object.entries(grouped).map(([section, items]) => (
            <div key={section}>
              <div className="command-section-label">{section}</div>
              {items.map((cmd) => {
                const Icon = cmd.icon;
                const currentIdx = idx++;
                return (
                  <div
                    key={cmd.label}
                    className={`command-item ${currentIdx === selected ? 'selected' : ''}`}
                    onClick={() => handleSelect(cmd)}
                    onMouseEnter={() => setSelected(currentIdx)}
                  >
                    <div className="card-icon card-icon-accent" style={{ width: 30, height: 30, borderRadius: 6 }}>
                      <Icon size={15} strokeWidth={1.75} />
                    </div>
                    <div>
                      <div className="command-item-label">{cmd.label}</div>
                      <div className="command-item-sub">{cmd.sub}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="empty-state" style={{ padding: 'var(--space-8)' }}>
              <div className="text-sm text-secondary">No matching results for "{query}"</div>
            </div>
          )}
        </div>

        <div className="command-footer">
          <span>↑↓ Navigate</span>
          <span>↵ Select</span>
          <span>Esc Close</span>
          <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 4 }}>
            <Command size={11} /> K
          </span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   NOTIFICATION CENTER DRAWER
   ============================================================ */
export function NotificationDrawer({ open, onClose }) {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  if (!open) return null;

  const typeColors = {
    urgent: 'var(--color-danger)',
    info: 'var(--color-accent)',
    success: 'var(--color-success)',
    warning: 'var(--color-warning)',
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const filteredNotifs = notifications.filter((n) => {
    if (activeFilter === 'UNREAD') return !n.read;
    if (activeFilter === 'URGENT') return n.type === 'urgent';
    return true;
  });

  return (
    <>
      <div className="drawer-overlay" onClick={onClose} />
      <div className="drawer" style={{ width: '420px' }}>
        <div className="drawer-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px' }}>
          <div>
            <div className="drawer-title" style={{ fontSize: '16px', fontWeight: 600 }}>Notification Center</div>
            <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-mono)' }}>
              {notifications.filter((n) => !n.read).length} unread statutory updates
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              onClick={markAllRead}
              className="btn btn-ghost btn-sm"
              style={{ fontSize: '11px', padding: '4px 8px' }}
            >
              Mark all read
            </button>
            <button className="btn btn-ghost btn-icon btn-sm" onClick={onClose}>
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Filter Pills */}
        <div style={{ padding: '8px 20px', borderBottom: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface-2)', display: 'flex', gap: '6px' }}>
          {['ALL', 'UNREAD', 'URGENT'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              style={{
                padding: '3px 10px',
                borderRadius: '6px',
                fontSize: '11px',
                fontWeight: activeFilter === filter ? 600 : 500,
                backgroundColor: activeFilter === filter ? 'var(--color-accent)' : 'transparent',
                color: activeFilter === filter ? '#FFFFFF' : 'var(--color-text-secondary)',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grouped Notification List */}
        <div className="drawer-body" style={{ padding: '12px 16px' }}>
          {filteredNotifs.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 16px', color: 'var(--color-text-secondary)', fontSize: '13px' }}>
              No notifications matching current filter.
            </div>
          ) : (
            filteredNotifs.map((n) => (
              <div
                key={n.id}
                className="notif-item"
                style={{
                  background: n.read ? '#FFFFFF' : 'var(--color-surface-2)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '10px',
                  padding: '12px 14px',
                  marginBottom: '8px',
                  display: 'flex',
                  gap: '12px'
                }}
              >
                <div className="notif-dot" style={{ background: typeColors[n.type] || 'var(--color-text-tertiary)', marginTop: '4px' }} />
                <div className="notif-content" style={{ flex: 1 }}>
                  <div className="notif-title" style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                    {n.title}
                  </div>
                  <div className="notif-desc" style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
                    {n.description}
                  </div>
                  <div className="notif-time" style={{ fontSize: '10px', color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-mono)', marginTop: '4px' }}>
                    {n.time}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

/* ============================================================
   TOP NAVIGATION BAR (72px, Fixed, Pure Enterprise Light)
   ============================================================ */
export function TopNav({
  breadcrumbs = [],
  onCommandOpen,
  onNotifOpen,
  onWhatIfOpen,
  portal = 'entrepreneur',
  onPortalChange,
  onQuickAction
}) {
  const navigate = useNavigate();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const activeRoleConfig = PORTAL_ROLES.find((r) => r.role === portal) || PORTAL_ROLES[0];
  const unreadCount = MOCK_NOTIFICATIONS.filter((n) => !n.read).length;

  return (
    <header className="app-topbar">
      {/* 1. Left Breadcrumb Trail */}
      <nav className="topbar-breadcrumb">
        <span style={{ color: 'var(--color-text-tertiary)' }}>Projects</span>
        <span className="topbar-breadcrumb-sep">/</span>
        <span style={{ color: 'var(--color-text-secondary)', fontWeight: 500 }}>GreenChem Plant</span>
        {breadcrumbs.map((crumb, i) => (
          <React.Fragment key={i}>
            <span className="topbar-breadcrumb-sep">/</span>
            <span className={i === breadcrumbs.length - 1 ? 'topbar-breadcrumb-current' : ''}>
              {crumb}
            </span>
          </React.Fragment>
        ))}
      </nav>

      {/* 2. Center: Command Palette Trigger */}
      <button className="topbar-search" onClick={onCommandOpen} style={{ width: '380px' }}>
        <Search size={15} strokeWidth={1.75} />
        <span>Search approvals, documents, departments, regulations...</span>
        <span className="topbar-kbd">Ctrl K</span>
      </button>

      {/* 3. Right: Quick Actions, Notifications & Profile Menu */}
      <div className="topbar-actions" style={{ position: 'relative' }}>
        {/* Notifications Bell Button */}
        <button className="topbar-icon-btn" onClick={onNotifOpen} title="Notifications">
          <Bell size={18} strokeWidth={1.75} />
          {unreadCount > 0 && <span className="topbar-notif-badge" />}
        </button>

        {/* AI What-If Simulator Trigger */}
        <button
          onClick={onWhatIfOpen}
          className="btn btn-secondary btn-sm"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            backgroundColor: '#EEF2FF',
            color: '#4F46E5',
            borderColor: '#C7D2FE',
            fontSize: '12px',
            fontWeight: 600,
            padding: '5px 12px'
          }}
          title="Launch AI What-If Regulatory Simulator"
        >
          <Sparkles size={14} color="#4F46E5" />
          <span>What-If Simulator</span>
        </button>

        {/* Persona Selector Badge & Role Switcher Menu */}
        <div style={{ position: 'relative' }}>
          <div
            onClick={() => setProfileMenuOpen(!profileMenuOpen)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              padding: '4px 10px',
              borderRadius: '8px',
              border: '1px solid #E2E8F0',
              backgroundColor: '#F8FAFC',
              transition: 'background-color 150ms ease'
            }}
            title="Click to switch persona or manage account"
          >
            <div className="sidebar-avatar" style={{ width: 32, height: 32, fontSize: 12, backgroundColor: '#2563EB', color: '#fff', fontWeight: 600 }}>
              {activeRoleConfig.avatar}
            </div>
            <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)', lineHeight: 1.1 }}>
                {activeRoleConfig.title.split(' ')[0]}
              </span>
              <span style={{ fontSize: '10px', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-mono)' }}>
                {activeRoleConfig.label.split('/')[0]}
              </span>
            </div>
            <ChevronDown size={13} color="var(--color-text-secondary)" />
          </div>

          {profileMenuOpen && (
            <div
              style={{
                position: 'absolute',
                top: '100%',
                right: 0,
                marginTop: '6px',
                width: '320px',
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--color-border-strong)',
                borderRadius: '12px',
                boxShadow: 'var(--shadow-xl)',
                zIndex: 300,
                padding: '6px'
              }}
            >
              <div style={{ padding: '8px 12px', borderBottom: '1px solid var(--color-border)' }}>
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                  {activeRoleConfig.title}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>
                  {activeRoleConfig.sub}
                </div>
              </div>

              <div style={{ padding: '8px 12px 4px', fontSize: '10px', fontWeight: 700, color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                SWITCH PORTAL ROLE (1-CLICK DEMO)
              </div>

              {PORTAL_ROLES.map((roleItem) => (
                <div
                  key={roleItem.role}
                  onClick={() => {
                    if (onPortalChange) onPortalChange(roleItem.role);
                    navigate(roleItem.defaultPath);
                    setProfileMenuOpen(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    backgroundColor: portal === roleItem.role ? 'var(--color-accent-light)' : 'transparent',
                    marginBottom: '2px'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: portal === roleItem.role ? 700 : 500, color: portal === roleItem.role ? 'var(--color-accent)' : 'var(--color-text-primary)' }}>
                      {roleItem.label}
                    </div>
                  </div>
                  {portal === roleItem.role && <Check size={14} color="var(--color-accent)" />}
                </div>
              ))}

              <div style={{ borderTop: '1px solid var(--color-border)', marginTop: '6px', paddingTop: '6px' }}>
                <div
                  onClick={() => { navigate('/settings'); setProfileMenuOpen(false); }}
                  style={{ padding: '8px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', color: 'var(--color-text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <Settings size={14} />
                  <span>Account & Notification Settings</span>
                </div>
                <div
                  onClick={() => { navigate('/'); setProfileMenuOpen(false); }}
                  style={{ padding: '8px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', color: 'var(--color-danger)', display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <LogOut size={14} />
                  <span>Sign Out of Platform</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

/* ============================================================
   MASTER AUTHENTICATED APPLICATION SHELL
   ============================================================ */
export function AppShell({ children, breadcrumbs = [], portal = 'entrepreneur', onPortalChange }) {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [whatIfOpen, setWhatIfOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null); // 'NEW_PROJECT' | 'UPLOAD_DOC' | 'SCHEDULE_INSP'

  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'S' || e.key === 's')) {
        e.preventDefault();
        setWhatIfOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <div className="app-shell blueprint-bg">
      {/* Persistent Left Sidebar */}
      <Sidebar portal={portal} collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />

      {/* Main Workspace */}
      <div className={`app-main ${collapsed ? 'sidebar-collapsed' : ''}`}>
        
        {/* Top Navigation */}
        <TopNav
          breadcrumbs={breadcrumbs}
          onCommandOpen={() => setCommandOpen(true)}
          onNotifOpen={() => setNotifOpen(true)}
          onWhatIfOpen={() => setWhatIfOpen(true)}
          portal={portal}
          onPortalChange={onPortalChange}
          onQuickAction={(action) => setActiveModal(action)}
        />


        {/* Content Workspace */}
        <main className="app-content page-enter">
          {children}
        </main>
      </div>

      {/* Global Command Palette Modal */}
      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />

      {/* Global Notification Center Drawer */}
      <NotificationDrawer open={notifOpen} onClose={() => setNotifOpen(false)} />

      {/* Global Floating AI Regulatory Assistant Button */}
      <FloatingAIAssistant />

      {/* AI What-If Regulatory Simulator Modal */}
      <WhatIfSimulatorModal isOpen={whatIfOpen} onClose={() => setWhatIfOpen(false)} />

      {/* Quick Action Modal Container */}
      <Modal
        isOpen={!!activeModal}
        onClose={() => setActiveModal(null)}
        title={
          activeModal === 'NEW_PROJECT'
            ? 'Create New Industrial Project'
            : activeModal === 'UPLOAD_DOC'
            ? 'Upload Document to Vault'
            : 'Schedule Joint Safety Inspection'
        }
        subtitle={
          activeModal === 'NEW_PROJECT'
            ? 'Define sector, plot size and investment to synthesize your statutory clearance path.'
            : activeModal === 'UPLOAD_DOC'
            ? 'Uploaded files run through automated AI OCR pre-scrutiny before officer review.'
            : 'Book on-site inspection with MPCB, DISH and Fire Services.'
        }
        footer={
          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={() => setActiveModal(null)} className="btn btn-secondary btn-sm">
              Cancel
            </button>
            <button
              onClick={() => {
                alert('Action executed successfully.');
                setActiveModal(null);
              }}
              className="btn btn-primary btn-sm"
            >
              Confirm & Submit
            </button>
          </div>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="form-group">
            <label className="form-label">Project / Action Title</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. GreenChem Phase 2 Expansion"
              defaultValue="GreenChem Phase 2 Expansion"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Industrial Area / MIDC Complex</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. Nagpur MIDC Butibori"
              defaultValue="Nagpur MIDC Butibori, Plot C-14"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default AppShell;
