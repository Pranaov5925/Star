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
  Check,
  ExternalLink,
  Minimize2,
  Maximize2,
  Menu,
  Sun,
  Moon,
  SlidersHorizontal
} from 'lucide-react';
import { MOCK_NOTIFICATIONS } from '../../data/mockData';
import FloatingAIAssistant from '../ui/FloatingAIAssistant';
import WhatIfSimulatorModal from '../ui/WhatIfSimulatorModal';
import Modal from '../ui/Modal';
import { useProject } from '../../context/ProjectContext';
import GuidedStepperBar from '../ui/GuidedStepperBar';

/* ============================================================
   PORTAL ROLES CONFIGURATION
   ============================================================ */
const PORTAL_ROLES = [
  { role: 'entrepreneur', label: 'Entrepreneur', fullLabel: 'Entrepreneur / Unit Owner', title: 'Vikram Joshi', roleTitle: 'Director, GreenChem', sub: 'Nagpur MIDC • Red Category Unit', avatar: 'VJ', defaultPath: '/dashboard' },
  { role: 'officer', label: 'Scrutiny Officer', fullLabel: 'Government Scrutiny Officer', title: 'Rajendra Joshi', roleTitle: 'Joint Director DISH', sub: 'DISH & MPCB Scrutiny Taskforce', avatar: 'RJ', defaultPath: '/officer' },
  { role: 'inspector', label: 'Field Inspector', fullLabel: 'Field Safety Inspector', title: 'Er. Rajesh Shinde', roleTitle: 'Joint Field Inspector', sub: 'DISH / MPCB Industrial Safety', avatar: 'RS', defaultPath: '/inspector' },
  { role: 'department', label: 'Department Head', fullLabel: 'Department Head (MPCB / DISH)', title: 'Dr. Anita Kulkarni', roleTitle: 'Regional Officer MPCB', sub: 'Vidarbha Division Oversight', avatar: 'AK', defaultPath: '/department' },
  { role: 'policy', label: 'Policy Maker', fullLabel: 'State Policy Maker / Sec.', title: 'Shri A. K. Mehta', roleTitle: 'Principal Secretary Industries', sub: 'Govt. of Maharashtra', avatar: 'AM', defaultPath: '/policy' },
  { role: 'admin', label: 'System Admin', fullLabel: 'Platform Administrator', title: 'State IT Director', roleTitle: 'System Administrator', sub: 'MAITRI 2.0+ OS Infrastructure', avatar: 'AD', defaultPath: '/admin' }
];

/* ============================================================
   PORTAL CONFIGURATIONS & STREAMLINED NAVIGATION HIERARCHY
   ============================================================ */
const NAV_GROUPS = {
  entrepreneur: [
    {
      label: 'PROJECT & ROADMAP',
      items: [
        { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/projects', icon: FolderOpen, label: 'Projects' },
        { path: '/approval-navigator', icon: GitBranch, label: 'Approval Navigator' },
        { path: '/dependency-graph', icon: Layers, label: 'Approval DAG (Parallel)' },
        { path: '/change-impact', icon: SlidersHorizontal, label: 'Change Impact (What-If)' },
      ]
    },
    {
      label: 'OPERATIONS',
      items: [
        { path: '/applications', icon: FileText, label: 'Applications', badge: 2 },
        { path: '/document-vault', icon: Vault, label: 'Document Vault' },
        { path: '/compliance', icon: ShieldCheck, label: 'Compliance & Licences' },
        { path: '/inspections', icon: ClipboardList, label: 'Joint Inspections' },
      ]
    },
    {
      label: 'FINANCIAL & STATUTORY',
      items: [
        { path: '/incentives', icon: Zap, label: 'Incentives & Schemes' },
        { path: '/grievances', icon: AlertCircle, label: 'Grievances & Appeals' },
      ]
    },
    {
      label: 'SUPPORT & SYSTEM',
      items: [
        { path: '/notifications', icon: Bell, label: 'Notifications', badge: 3 },
        { path: '/help', icon: HelpCircle, label: 'Help & RTS Services' },
        { path: '/settings', icon: Settings, label: 'Settings' },
      ]
    }
  ],
  officer: [
    {
      label: 'SCRUTINY DESK',
      items: [
        { path: '/officer', icon: LayoutDashboard, label: 'Scrutiny Desk & Queue', badge: 5 },
        { path: '/officer/sla', icon: BarChart3, label: 'Statutory SLA Monitor' },
      ]
    },
    {
      label: 'VERIFICATION',
      items: [
        { path: '/document-vault', icon: Vault, label: 'Document Verification' },
        { path: '/inspector/workspace', icon: ClipboardList, label: 'Joint Field Audits' },
      ]
    },
    {
      label: 'STATE OVERSIGHT',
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
        { path: '/inspector/report', icon: FileText, label: 'Statutory Inspection Report' },
      ]
    },
    {
      label: 'SUPPORT & SYSTEM',
      items: [
        { path: '/help', icon: HelpCircle, label: 'Inspector SOPs & Guidelines' },
        { path: '/settings', icon: Settings, label: 'Settings' },
      ]
    }
  ],
  department: [
    {
      label: 'COMMAND & CONTROL',
      items: [
        { path: '/department', icon: LayoutDashboard, label: 'Department Command Center' },
        { path: '/officer/sla', icon: BarChart3, label: 'SLA Escalation Radar' },
      ]
    },
    {
      label: 'OPERATIONS',
      items: [
        { path: '/officer', icon: ClipboardList, label: 'Officer Scrutiny Queue' },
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
      label: 'STATE INDUSTRIAL RADAR',
      items: [
        { path: '/policy', icon: LayoutDashboard, label: 'Macro Industrial Dashboard' },
        { path: '/department', icon: Building2, label: 'Regional Department Radar' },
      ]
    },
    {
      label: 'STATUTORY & FISCAL',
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
      label: 'CONFIGURATION',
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
export function Sidebar({ portal = 'entrepreneur', collapsed, onToggle, mobileOpen, onMobileClose }) {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    organizations,
    selectedOrg,
    setSelectedOrg,
    availableProjects,
    activeProject,
    setActiveProject
  } = useProject();

  const [orgDropdownOpen, setOrgDropdownOpen] = useState(false);
  const [projDropdownOpen, setProjDropdownOpen] = useState(false);

  const navGroups = NAV_GROUPS[portal] || NAV_GROUPS.entrepreneur;

  return (
    <aside className={`app-sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
      {/* 1. Header: Maharashtra MAITRI 2.0 Platform Logo */}
      <div className="sidebar-header" style={{ backgroundColor: '#0A2540', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', overflow: 'hidden' }}>
          <div
            className="maitri-crest-circle"
            onClick={collapsed ? onToggle : undefined}
            title={collapsed ? 'Click to expand sidebar' : 'MAITRI 2.0 • Govt. of Maharashtra'}
            style={{ cursor: collapsed ? 'pointer' : 'default', width: 34, height: 34 }}
          >
            <span style={{ color: '#D97706', fontWeight: 800, fontSize: '13px', fontFamily: 'var(--font-mono)' }}>M2</span>
          </div>
          {!collapsed && (
            <div>
              <div className="sidebar-logo-text" style={{ color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>MAITRI 2.0</span>
                <span className="maitri-version-tag">GOV</span>
              </div>
              <div className="sidebar-logo-sub" style={{ color: '#CBD5E1', fontSize: '10px' }}>मैत्री २.० • उद्योग संचालनालय</div>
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

      {/* 2. Navigation Groups */}
      <nav className="sidebar-nav" style={{ flex: 1, padding: '10px 0', overflowY: 'auto' }}>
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
                    onClick={() => {
                      navigate(item.path);
                      if (onMobileClose) onMobileClose();
                    }}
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
export function CommandPalette({ open, onClose }) {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);

  const COMMAND_ITEMS = [
    { section: 'Projects', label: 'GreenChem Chemical Plant (Phase 1)', sub: 'Nagpur MIDC • 92/100 Health', icon: Building2, path: '/dashboard' },
    { section: 'Projects', label: 'All Projects Hub', sub: 'Manage factory units and expansion phases', icon: FolderOpen, path: '/projects' },
    { section: 'Approvals', label: 'Approval Navigator (Dependency DAG)', sub: 'Sequential statutory roadmap & critical paths', icon: GitBranch, path: '/approval-navigator' },
    { section: 'Approvals', label: 'MPCB Consent to Establish (CTE)', sub: 'Zero Liquid Discharge Red Category unit', icon: FileCheck, path: '/approval-navigator' },
    { section: 'Approvals', label: 'DISH Factory Building Plan Approval', sub: 'Structural safety & fire setbacks', icon: ShieldCheck, path: '/approval-navigator' },
    { section: 'Operations', label: 'Applications Workspace Register', sub: 'Track all statutory filings and queries', icon: FileText, path: '/applications' },
    { section: 'Operations', label: 'Single-Window Document Vault', sub: 'Pre-verified dossiers & DigiLocker gateway', icon: Vault, path: '/document-vault' },
    { section: 'Operations', label: 'Compliance & Licences Hub', sub: 'Statutory returns & 90-day renewal radar', icon: ShieldCheck, path: '/compliance' },
    { section: 'Operations', label: 'Joint Field Safety Inspections', sub: 'Consolidated inspection schedule & audit records', icon: ClipboardList, path: '/inspections' },
    { section: 'Fiscal & Statutory', label: 'Incentives & Schemes (PSI 2024)', sub: 'Capital subsidies & stamp duty waivers', icon: Zap, path: '/incentives' },
    { section: 'Fiscal & Statutory', label: 'Grievances & RTS Appeals', sub: 'Maharashtra Right to Services statutory appeals', icon: AlertCircle, path: '/grievances' },
    { section: 'System', label: 'Notifications & Statutory Alerts', sub: 'Real-time countdowns & clearance notices', icon: Bell, path: '/notifications' },
    { section: 'System', label: 'Help & RTS Services Center', sub: 'Gazette citations & support concierge', icon: HelpCircle, path: '/help' },
    { section: 'System', label: 'Account & DSC Settings', sub: 'Digital Signature & security credentials', icon: Settings, path: '/settings' },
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
            placeholder="Search approvals, documents, regulations, or quick actions..."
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
   TOP NAVIGATION BAR
   ============================================================ */
export function TopNav({
  breadcrumbs = [],
  onCommandOpen,
  onNotifOpen,
  onWhatIfOpen,
  portal = 'entrepreneur',
  onPortalChange,
  onMobileMenuToggle,
  theme = 'light',
  onThemeToggle
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [projMenuOpen, setProjMenuOpen] = useState(false);
  const [orgMenuOpen, setOrgMenuOpen] = useState(false);

  const {
    organizations = [],
    selectedOrg,
    setSelectedOrg,
    availableProjects = [],
    activeProject,
    setActiveProject
  } = useProject();

  const activeRoleConfig = PORTAL_ROLES.find((r) => r.role === portal) || PORTAL_ROLES[0];
  const unreadCount = MOCK_NOTIFICATIONS.filter((n) => !n.read).length;

  // Derive dynamic breadcrumbs if none provided
  const displayCrumbs = breadcrumbs.length > 0 ? breadcrumbs : (() => {
    const path = location.pathname;
    if (path === '/dashboard') return ['Dashboard'];
    if (path === '/projects') return ['Projects Hub'];
    if (path === '/approval-navigator') return ['Approvals', 'Approval Navigator'];
    if (path === '/document-vault') return ['Operations', 'Document Vault'];
    if (path === '/applications') return ['Operations', 'Applications Register'];
    if (path === '/compliance') return ['Operations', 'Compliance & Licences'];
    if (path === '/inspections') return ['Operations', 'Joint Inspections'];
    if (path === '/incentives') return ['Schemes', 'Incentives & Subsidies'];
    if (path === '/grievances') return ['Support', 'Grievances & Appeals'];
    if (path === '/notifications') return ['System', 'Notifications'];
    if (path === '/settings') return ['System', 'Settings'];
    if (path === '/help') return ['Support', 'Help & RTS Services'];
    if (path.startsWith('/officer')) return ['Officer Desk', 'Scrutiny Queue'];
    if (path.startsWith('/inspector')) return ['Inspector Desk', 'Field Workspace'];
    if (path.startsWith('/department')) return ['State Oversight', 'Department Command'];
    if (path.startsWith('/policy')) return ['State Command', 'Policy Analytics'];
    if (path.startsWith('/admin')) return ['Administration', 'System Admin'];
    return ['Portal'];
  })();

  const [roleSwitcherOpen, setRoleSwitcherOpen] = useState(false);

  return (
    <header className="app-topbar">
      {/* Mobile Hamburger Menu Toggle */}
      <button
        className="btn btn-ghost btn-icon btn-sm mobile-menu-btn"
        onClick={onMobileMenuToggle}
        title="Toggle Navigation Menu"
        style={{ display: 'none', marginRight: '6px', flexShrink: 0 }}
      >
        <Menu size={18} />
      </button>

      {/* 1. Left: Portal Badge & Unit / Project Switcher (Clean, Modern, Uncluttered) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0, flex: 1 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            backgroundColor: '#0F2E5C',
            color: '#FFFFFF',
            padding: '4px 10px',
            borderRadius: '6px',
            fontWeight: 800,
            fontSize: '11px',
            letterSpacing: '0.04em',
            flexShrink: 0,
            boxShadow: '0 2px 6px rgba(15, 46, 92, 0.25)'
          }}
          title="MAITRI 2.0 (Maharashtra Single Window Portal)"
        >
          <Building2 size={13} color="#F59E0B" />
          <span>मैत्री २.०</span>
        </div>

        {/* TOPNAV UNIT & PROJECT SWITCHER */}
        {portal === 'entrepreneur' ? (
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => { setProjMenuOpen(!projMenuOpen); setOrgMenuOpen(false); }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#FFFFFF',
                border: '1px solid #CBD5E1',
                padding: '4px 10px',
                borderRadius: '8px',
                cursor: 'pointer',
                boxShadow: '0 1px 3px rgba(15, 46, 92, 0.06)',
                transition: 'all 150ms ease'
              }}
              title="Click to Switch Industrial Unit / Project"
            >
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: '5px',
                  backgroundColor: '#0F2E5C',
                  color: '#F59E0B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '11px',
                  fontWeight: 700
                }}
              >
                <Building2 size={12} />
              </div>
              <div style={{ textAlign: 'left', lineHeight: 1.15 }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#0F2E5C', maxWidth: '210px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {activeProject?.name || 'GreenChem Plant (Phase 1)'}
                </div>
                <div style={{ fontSize: '9px', color: '#64748B', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span>{activeProject?.district || 'Nagpur MIDC'}</span>
                  <span>•</span>
                  <span style={{ color: '#16A34A', fontWeight: 700 }}>{activeProject?.health || 92}% Health</span>
                </div>
              </div>
              <ChevronDown size={12} color="#64748B" />
            </button>

            {projMenuOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  marginTop: '6px',
                  width: '320px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #CBD5E1',
                  borderRadius: '10px',
                  boxShadow: '0 12px 30px rgba(15, 46, 92, 0.18)',
                  zIndex: 350,
                  padding: '8px'
                }}
              >
                {/* Organization subheader & switcher */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 8px', borderBottom: '1px solid #F1F5F9', marginBottom: '6px' }}>
                  <div>
                    <div style={{ fontSize: '9px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)' }}>ORGANIZATION</div>
                    <div style={{ fontSize: '12px', fontWeight: 700, color: '#0F2E5C' }}>{selectedOrg?.name || 'GreenChem Industries'}</div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); setOrgMenuOpen(!orgMenuOpen); }}
                    style={{ fontSize: '10px', color: '#D97706', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    Switch Org ▾
                  </button>
                </div>

                {orgMenuOpen && (
                  <div style={{ backgroundColor: '#F8FAFC', padding: '6px', borderRadius: '6px', marginBottom: '8px', border: '1px solid #E2E8F0' }}>
                    {organizations.map((org) => (
                      <div
                        key={org.id}
                        onClick={() => { setSelectedOrg(org); setOrgMenuOpen(false); }}
                        style={{
                          padding: '6px 8px',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '11px',
                          fontWeight: selectedOrg?.id === org.id ? 700 : 500,
                          backgroundColor: selectedOrg?.id === org.id ? '#EFF6FF' : 'transparent',
                          color: selectedOrg?.id === org.id ? '#0F2E5C' : '#334155'
                        }}
                      >
                        {org.name} ({org.division})
                      </div>
                    ))}
                  </div>
                )}

                <div style={{ padding: '4px 8px', fontSize: '10px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)' }}>
                  MANUFACTURING UNITS & SITES
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '4px' }}>
                  {availableProjects.map((proj) => {
                    const isSelected = activeProject?.id === proj.id;
                    return (
                      <div
                        key={proj.id}
                        onClick={() => { setActiveProject(proj); setProjMenuOpen(false); }}
                        style={{
                          padding: '8px 10px',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          backgroundColor: isSelected ? '#EFF6FF' : '#F8FAFC',
                          border: isSelected ? '1px solid #93C5FD' : '1px solid #E2E8F0',
                          transition: 'all 150ms ease'
                        }}
                        onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.backgroundColor = '#F1F5F9'; }}
                        onMouseLeave={(e) => { if (!isSelected) e.currentTarget.style.backgroundColor = '#F8FAFC'; }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '12px', fontWeight: 700, color: isSelected ? '#0F2E5C' : '#0F172A' }}>
                            {proj.name}
                          </span>
                          <span style={{ fontSize: '10px', fontWeight: 700, color: '#16A34A', backgroundColor: '#DCFCE7', padding: '1px 5px', borderRadius: '4px' }}>
                            {proj.health}% Health
                          </span>
                        </div>
                        <div style={{ fontSize: '10px', color: '#64748B', marginTop: '2px' }}>
                          {proj.location} • {proj.sector}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button
                  onClick={() => { setProjMenuOpen(false); navigate('/projects'); }}
                  style={{
                    width: '100%',
                    marginTop: '8px',
                    padding: '7px',
                    borderRadius: '6px',
                    backgroundColor: '#0F2E5C',
                    color: '#FFFFFF',
                    border: 'none',
                    fontSize: '11px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <Plus size={12} color="#F59E0B" />
                  <span>Register New Manufacturing Unit</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: '#FFFFFF',
              border: '1px solid #CBD5E1',
              padding: '4px 10px',
              borderRadius: '6px',
              fontSize: '11px',
              fontWeight: 600,
              color: '#0F2E5C'
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#D97706' }} />
            <span>Vidarbha Industrial Region (Nagpur MIDC)</span>
          </div>
        )}

        <nav className="topbar-breadcrumb" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginLeft: '4px' }}>
          {displayCrumbs.map((crumb, i) => (
            <React.Fragment key={i}>
              <span className="topbar-breadcrumb-sep">/</span>
              <span
                className={i === displayCrumbs.length - 1 ? 'topbar-breadcrumb-current' : ''}
                style={{
                  fontSize: '12px',
                  fontWeight: i === displayCrumbs.length - 1 ? 700 : 500,
                  color: i === displayCrumbs.length - 1 ? '#0F2E5C' : 'var(--color-text-secondary)'
                }}
              >
                {crumb}
              </span>
            </React.Fragment>
          ))}
        </nav>
      </div>

      {/* 2. Center: Command Palette Trigger */}
      <button
        className="topbar-search"
        onClick={onCommandOpen}
        style={{
          width: '380px',
          maxWidth: '420px',
          backgroundColor: '#F8FAFC',
          border: '1px solid #CBD5E1',
          borderRadius: '8px',
          padding: '6px 14px',
          boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.04)'
        }}
      >
        <Search size={14} color="#64748B" strokeWidth={2} />
        <span style={{ color: '#64748B', fontSize: '12px' }}>Search approvals, acts, regulations, RTS rules...</span>
        <span
          className="topbar-kbd"
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #CBD5E1',
            borderRadius: '4px',
            fontSize: '10px',
            fontWeight: 700,
            color: '#475569',
            padding: '1px 5px'
          }}
        >
          Ctrl K
        </span>
      </button>

      {/* 3. Right: RTS SLA Status, Fast Role Switcher, Simulator, Notifications & Profile */}
      <div className="topbar-actions" style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
        {/* Real-time RTS Act 2015 SLA Pulse Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            backgroundColor: '#F0FDF4',
            border: '1px solid #BBF7D0',
            padding: '4px 8px',
            borderRadius: '6px',
            fontSize: '11px',
            fontWeight: 600,
            color: '#15803D'
          }}
          className="hidden md:flex"
          title="Maharashtra Right to Public Services Act 2015 SLA Tracking Active"
        >
          <span style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: '#16A34A', display: 'inline-block', boxShadow: '0 0 0 2px rgba(22, 163, 74, 0.2)' }} />
          <span>RTS SLA Active</span>
        </div>

        {/* Quick Portal Persona Dropdown for Judges */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setRoleSwitcherOpen(!roleSwitcherOpen)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: '#0F2E5C',
              color: '#FFFFFF',
              border: '1px solid #1E3A8A',
              padding: '5px 10px',
              borderRadius: '6px',
              fontSize: '11px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 150ms ease'
            }}
            title="Switch Demo Role (Judge Convenience)"
          >
            <Users size={12} color="#F59E0B" />
            <span>Role: {activeRoleConfig.label}</span>
            <ChevronDown size={12} />
          </button>

          {roleSwitcherOpen && (
            <div
              style={{
                position: 'absolute',
                top: '100%',
                right: 0,
                marginTop: '6px',
                width: '260px',
                backgroundColor: '#FFFFFF',
                border: '1px solid #CBD5E1',
                borderRadius: '8px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
                zIndex: 300,
                padding: '6px'
              }}
            >
              <div style={{ padding: '4px 8px 6px', fontSize: '10px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', borderBottom: '1px solid #F1F5F9' }}>
                SWITCH DEMO PERSONA
              </div>
              {PORTAL_ROLES.map((r) => {
                const isCur = r.role === portal;
                return (
                  <div
                    key={r.role}
                    onClick={() => {
                      if (onPortalChange) onPortalChange(r.role);
                      navigate(r.defaultPath);
                      setRoleSwitcherOpen(false);
                    }}
                    style={{
                      padding: '7px 10px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '12px',
                      fontWeight: isCur ? 700 : 500,
                      backgroundColor: isCur ? '#EFF6FF' : 'transparent',
                      color: isCur ? '#0F2E5C' : '#334155',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                    onMouseEnter={(e) => { if (!isCur) e.currentTarget.style.backgroundColor = '#F8FAFC'; }}
                    onMouseLeave={(e) => { if (!isCur) e.currentTarget.style.backgroundColor = 'transparent'; }}
                  >
                    <span>{r.fullLabel}</span>
                    {isCur && <Check size={13} color="#0F2E5C" />}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* AI What-If Simulator Trigger */}
        <button
          onClick={onWhatIfOpen}
          className="btn btn-sm"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            backgroundColor: '#FFFBEB',
            color: '#B45309',
            border: '1px solid #FCD34D',
            fontSize: '11px',
            fontWeight: 700,
            padding: '5px 10px',
            borderRadius: '6px'
          }}
          title="Launch AI What-If Regulatory Simulator"
        >
          <Sparkles size={13} color="#D97706" />
          <span className="hidden lg:inline">What-If Simulator</span>
        </button>

        {/* Theme Toggle Button (Dark / Light Mode) */}
        <button
          className="topbar-icon-btn"
          onClick={onThemeToggle}
          title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px' }}
        >
          {theme === 'dark' ? <Sun size={15} color="#F59E0B" /> : <Moon size={15} strokeWidth={1.75} />}
        </button>

        {/* Notifications Bell */}
        <button
          className="topbar-icon-btn"
          onClick={onNotifOpen}
          title="Notifications"
          style={{ width: '32px', height: '32px' }}
        >
          <Bell size={15} strokeWidth={1.75} />
          {unreadCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: '-2px',
                right: '-2px',
                backgroundColor: '#DC2626',
                color: '#FFF',
                fontSize: '9px',
                fontWeight: 700,
                width: '15px',
                height: '15px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid #FFF'
              }}
            >
              {unreadCount}
            </span>
          )}
        </button>

        {/* User Profile Badge & Menu */}
        <div style={{ position: 'relative' }}>
          <div
            onClick={() => setProfileMenuOpen(!profileMenuOpen)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              padding: '3px 8px',
              borderRadius: '6px',
              border: '1px solid #CBD5E1',
              backgroundColor: '#FFFFFF',
              transition: 'background-color 150ms ease'
            }}
            title="User Account & Settings"
          >
            <div
              className="sidebar-avatar"
              style={{
                width: 26,
                height: 26,
                fontSize: 10,
                backgroundColor: '#0F2E5C',
                color: '#FFFFFF',
                fontWeight: 700,
                border: '1px solid #D97706'
              }}
            >
              {activeRoleConfig.avatar}
            </div>
            <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#0F2E5C', lineHeight: 1.1 }}>
                {activeRoleConfig.title}
              </span>
              <span style={{ fontSize: '9px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
                {activeRoleConfig.roleTitle}
              </span>
            </div>
            <ChevronDown size={11} color="#64748B" />
          </div>

          {profileMenuOpen && (
            <div
              style={{
                position: 'absolute',
                top: '100%',
                right: 0,
                marginTop: '6px',
                width: '280px',
                backgroundColor: '#FFFFFF',
                border: '1px solid #CBD5E1',
                borderRadius: '10px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                zIndex: 300,
                padding: '8px'
              }}
            >
              <div style={{ padding: '8px 10px', borderBottom: '1px solid #F1F5F9' }}>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#0F2E5C' }}>
                  {activeRoleConfig.title}
                </div>
                <div style={{ fontSize: '11px', color: '#475569', marginTop: 2 }}>
                  {activeRoleConfig.roleTitle}
                </div>
                <div style={{ fontSize: '10px', color: '#94A3B8', marginTop: 2, fontFamily: 'var(--font-mono)' }}>
                  {activeRoleConfig.sub}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    marginTop: '6px',
                    fontSize: '10px',
                    color: '#059669',
                    fontWeight: 600,
                    backgroundColor: '#ECFDF5',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    width: 'fit-content'
                  }}
                >
                  <ShieldCheck size={11} />
                  <span>Class 3 DSC Token Connected</span>
                </div>
              </div>

              <div style={{ padding: '6px 0' }}>
                <div
                  onClick={() => { navigate('/settings'); setProfileMenuOpen(false); }}
                  style={{
                    padding: '8px 10px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '12px',
                    color: 'var(--color-text-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'background-color 150ms ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#F8FAFC'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <Settings size={14} color="#64748B" />
                  <span>Account & DSC Credentials</span>
                </div>
                <div
                  onClick={() => { navigate('/help'); setProfileMenuOpen(false); }}
                  style={{
                    padding: '8px 10px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '12px',
                    color: 'var(--color-text-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'background-color 150ms ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-surface-2)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <HelpCircle size={14} color="#64748B" />
                  <span>RTS Act 2015 FAQ & Guidelines</span>
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '6px' }}>
                <div
                  onClick={() => { navigate('/'); setProfileMenuOpen(false); }}
                  style={{
                    padding: '8px 10px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '12px',
                    color: 'var(--color-danger)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FEF2F2'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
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
   SIH 2026 LIVE DEMO PERSONA DOCK
   Discrete bottom-docked switcher for judges & presentations
   ============================================================ */
export function SIHDemoDock({ currentPortal = 'entrepreneur', onPortalChange }) {
  const navigate = useNavigate();
  const [minimized, setMinimized] = useState(false);

  const handleRoleSwitch = (roleItem) => {
    if (onPortalChange) onPortalChange(roleItem.role);
    navigate(roleItem.defaultPath);
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '16px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 999,
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        backgroundColor: '#0F172A',
        color: '#FFFFFF',
        borderRadius: '12px',
        padding: minimized ? '6px 14px' : '6px 10px',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.35)',
        border: '1px solid #334155',
        transition: 'all 200ms ease'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span
          style={{
            fontSize: '10px',
            fontWeight: 700,
            fontFamily: 'var(--font-mono)',
            color: '#10B981',
            letterSpacing: '0.04em',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#10B981', display: 'inline-block' }} />
          SIH DEMO DOCK
        </span>

        {minimized && (
          <span style={{ fontSize: '11px', color: '#94A3B8' }}>
            Active: <strong style={{ color: '#FFFFFF' }}>{PORTAL_ROLES.find(r => r.role === currentPortal)?.label}</strong>
          </span>
        )}
      </div>

      {!minimized && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginLeft: '6px' }}>
          {PORTAL_ROLES.map((r) => {
            const isActive = currentPortal === r.role;
            return (
              <button
                key={r.role}
                onClick={() => handleRoleSwitch(r)}
                style={{
                  padding: '4px 9px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: isActive ? '#D97706' : 'transparent',
                  color: isActive ? '#FFFFFF' : '#94A3B8',
                  fontSize: '11px',
                  fontWeight: isActive ? 600 : 500,
                  cursor: 'pointer',
                  transition: 'all 150ms ease',
                  whiteSpace: 'nowrap'
                }}
                onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.color = '#FFFFFF'; }}
                onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.color = '#94A3B8'; }}
              >
                {r.label}
              </button>
            );
          })}
        </div>
      )}

      <button
        onClick={() => setMinimized(!minimized)}
        style={{
          background: 'none',
          border: 'none',
          color: '#94A3B8',
          cursor: 'pointer',
          padding: '2px 4px',
          display: 'flex',
          alignItems: 'center',
          marginLeft: '4px'
        }}
        title={minimized ? 'Expand SIH Demo Dock' : 'Minimize Demo Dock'}
      >
        {minimized ? <Maximize2 size={12} /> : <Minimize2 size={12} />}
      </button>
    </div>
  );
}

/* ============================================================
   MASTER AUTHENTICATED APPLICATION SHELL
   ============================================================ */
export function AppShell({ children, breadcrumbs = [], portal = 'entrepreneur', onPortalChange }) {
  const [collapsed, setCollapsed] = useState(() => typeof window !== 'undefined' ? window.innerWidth < 1024 : false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [whatIfOpen, setWhatIfOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('udyam-theme') || 'light';
    }
    return 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('udyam-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setCollapsed(true);
      }
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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
    <div className="app-shell blueprint-bg" style={{ display: 'flex', flexDirection: 'column' }}>
      {/* 1. Maharashtra MAITRI 2.0 Official Tricolor Line */}
      <div className="maitri-tricolor-bar">
        <div className="maitri-tricolor-saffron" />
        <div className="maitri-tricolor-white" />
        <div className="maitri-tricolor-green" />
      </div>

      {/* 2. Official Government Top Utility Strip */}
      <div className="gov-utility-strip">
        <div className="gov-utility-left">
          <span className="gov-utility-flag-label">
            <span>🇮🇳</span> भारत सरकार | Government of India
          </span>
          <span style={{ opacity: 0.3 }}>|</span>
          <span className="gov-utility-flag-label">
            <span>🚩</span> महाराष्ट्र शासन | Govt of Maharashtra
          </span>
          <span style={{ opacity: 0.3 }}>|</span>
          <span style={{ color: 'var(--color-saffron-mid)', fontWeight: 600 }}>
            उद्योग संचालनालय (Directorate of Industries)
          </span>
        </div>
        <div className="gov-utility-right">
          <span className="rts-guarantee-chip" style={{ padding: '1px 6px', fontSize: '10px' }}>
            RTS 2015 SLA Guaranteed
          </span>
          <button className="gov-utility-btn" title="Screen Reader Access">Screen Reader</button>
          <button className="gov-utility-btn" title="Language Switch">मराठी / ENG</button>
        </div>
      </div>

      <div style={{ display: 'flex', flex: 1, position: 'relative', width: '100%', overflow: 'hidden' }}>
        {/* Mobile Sidebar Backdrop Overlay */}
        {mobileOpen && (
          <div
            className="drawer-overlay"
            style={{ zIndex: 240, position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.5)' }}
            onClick={() => setMobileOpen(false)}
          />
        )}

      {/* Persistent Left Sidebar */}
      <Sidebar
        portal={portal}
        collapsed={collapsed}
        onToggle={() => setCollapsed((c) => !c)}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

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
          onMobileMenuToggle={() => setMobileOpen(prev => !prev)}
          theme={theme}
          onThemeToggle={toggleTheme}
        />

        {/* Guided Hackathon Stepper Bar */}
        <GuidedStepperBar onPortalChange={onPortalChange} />

        {/* Content Workspace */}
        <main className="app-content page-enter">
          {children}
        </main>
      </div>
    </div>

      {/* Global Command Palette Modal */}
      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />

      {/* Global Notification Center Drawer */}
      <NotificationDrawer open={notifOpen} onClose={() => setNotifOpen(false)} />

      {/* Global Floating AI Regulatory Assistant Button */}
      <FloatingAIAssistant />

      {/* AI What-If Regulatory Simulator Modal */}
      <WhatIfSimulatorModal isOpen={whatIfOpen} onClose={() => setWhatIfOpen(false)} />

      {/* Dedicated SIH 2026 Live Demo Persona Dock */}
      <SIHDemoDock currentPortal={portal} onPortalChange={onPortalChange} />
    </div>
  );
}

export default AppShell;
