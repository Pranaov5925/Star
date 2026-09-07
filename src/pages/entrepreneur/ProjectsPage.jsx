import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  Plus,
  ArrowRight,
  Sparkles,
  MapPin,
  Clock,
  CheckCircle2,
  Layers,
  LayoutGrid,
  List,
  Search,
  Filter,
  Check,
  ChevronRight,
  TrendingUp,
  FileCheck,
  ShieldCheck
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import StatusChip from '../../components/ui/StatusChip';
import Modal from '../../components/ui/Modal';
import { useProject } from '../../context/ProjectContext';

const ALL_PROJECTS = [
  {
    id: 'proj-1',
    name: 'GreenChem Chemical Manufacturing Plant',
    org: 'GreenChem Industries Pvt Ltd',
    location: 'Plot C-14, Butibori Industrial Zone, Nagpur MIDC',
    district: 'Nagpur',
    sector: 'Specialty Chemicals (Red Category)',
    investment: '₹85.00 Cr',
    landSize: '12.5 Acres',
    stage: 'Stage 4: Environment & Fire',
    health: 92,
    approvalsCompleted: 9,
    totalApprovals: 14,
    complianceScore: 88,
    status: 'in-progress'
  },
  {
    id: 'proj-2',
    name: 'Sahyadri Advanced Battery Gigafactory',
    org: 'Sahyadri Energy Solutions Ltd',
    location: 'Plot E-22, MIDC Chakan Phase II, Pune',
    district: 'Pune',
    sector: 'Electric Vehicles & Batteries (Mega Project)',
    investment: '₹1,250.00 Cr',
    landSize: '50.0 Acres',
    stage: 'Stage 5: Factory Sanction',
    health: 96,
    approvalsCompleted: 11,
    totalApprovals: 16,
    complianceScore: 94,
    status: 'completed'
  },
  {
    id: 'proj-3',
    name: 'Marathwada Agro-Biotech Processing Hub',
    org: 'Marathwada Bio-Refineries Corp',
    location: 'Sector 8, Shendra DMIC Smart City, Sambhajinagar',
    district: 'Chhatrapati Sambhajinagar',
    sector: 'Agro & Food Processing (Orange Category)',
    investment: '₹34.50 Cr',
    landSize: '8.0 Acres',
    stage: 'Stage 2: Land Allotment',
    health: 84,
    approvalsCompleted: 4,
    totalApprovals: 10,
    complianceScore: 80,
    status: 'review'
  }
];

export default function ProjectsPage(props) {
  const navigate = useNavigate();
  const {
    selectedOrg,
    projects,
    availableProjects,
    activeProject,
    setActiveProject,
    addProject
  } = useProject();

  const [filterByOrg, setFilterByOrg] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [wizardOpen, setWizardOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    sector: 'Electric Vehicles & Clean Mobility',
    district: 'Pune',
    midc: 'MIDC Chakan Phase II',
    investment: '₹120.00 Cr',
    landSize: '15.0 Acres'
  });

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4500);
  };

  const handleCreateProject = () => {
    const created = addProject({
      name: formData.name || 'New Industrial Unit',
      orgId: selectedOrg?.id || 'org-1',
      location: `${formData.midc}, ${formData.district}`,
      district: formData.district,
      sector: formData.sector,
      investment: formData.investment,
      landSize: formData.landSize,
      stage: 'Stage 1: Pre-Establishment Clearances',
      health: 100,
      approvalsCompleted: 0,
      totalApprovals: 12,
      complianceScore: 100,
      status: 'in-progress'
    });
    setWizardOpen(false);
    showToast(`Project "${created.name}" created under ${selectedOrg?.name}!`);
  };

  const baseList = filterByOrg ? availableProjects : projects;
  const filteredProjects = baseList.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (p.location && p.location.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (p.sector && p.sector.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <AppShell breadcrumbs={['Dashboard', 'Projects']} portal="entrepreneur" {...props}>
      <PageContainer>
        {/* TOAST NOTIFICATION */}
        {toastMessage && (
          <div
            style={{
              position: 'fixed',
              top: '20px',
              right: '20px',
              zIndex: 2000,
              backgroundColor: '#0F172A',
              color: '#FFFFFF',
              padding: '12px 18px',
              borderRadius: '10px',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.25)',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '13px',
              border: '1px solid #334155',
              animation: 'slideInRight 200ms ease'
            }}
          >
            <CheckCircle2 size={18} color="#10B981" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* STREAMLINED HEADER */}
        <PageHeader
          badge="PORTFOLIO MANAGEMENT"
          title="Industrial Projects Cockpit"
          description="Manage manufacturing units, track statutory lifecycle stages across MIDC clusters, and generate regulatory roadmaps."
          primaryAction={{
            label: 'Create New Project',
            icon: Plus,
            onClick: () => setWizardOpen(true)
          }}
        />

        {/* SEARCH & VIEW TOGGLE BAR */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginTop: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', width: '320px' }}>
              <Search size={15} color="#64748B" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                placeholder="Search by project name, MIDC, or sector..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 12px 8px 36px',
                  fontSize: '13px',
                  borderRadius: '8px',
                  border: '1px solid #CBD5E1',
                  backgroundColor: '#FFFFFF',
                  outline: 'none'
                }}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', backgroundColor: '#F1F5F9', padding: '3px', borderRadius: '8px' }}>
              <button
                onClick={() => setFilterByOrg(true)}
                style={{
                  padding: '5px 10px',
                  fontSize: '12px',
                  fontWeight: filterByOrg ? 600 : 500,
                  border: 'none',
                  borderRadius: '6px',
                  backgroundColor: filterByOrg ? '#FFFFFF' : 'transparent',
                  color: filterByOrg ? '#2563EB' : '#64748B',
                  boxShadow: filterByOrg ? '0 1px 2px rgba(0,0,0,0.05)' : 'none',
                  cursor: 'pointer'
                }}
              >
                {selectedOrg?.name?.split(' ')[0] || 'Current Org'} ({availableProjects.length})
              </button>
              <button
                onClick={() => setFilterByOrg(false)}
                style={{
                  padding: '5px 10px',
                  fontSize: '12px',
                  fontWeight: !filterByOrg ? 600 : 500,
                  border: 'none',
                  borderRadius: '6px',
                  backgroundColor: !filterByOrg ? '#FFFFFF' : 'transparent',
                  color: !filterByOrg ? '#2563EB' : '#64748B',
                  boxShadow: !filterByOrg ? '0 1px 2px rgba(0,0,0,0.05)' : 'none',
                  cursor: 'pointer'
                }}
              >
                All Organizations ({projects.length})
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              onClick={() => setViewMode('grid')}
              style={{
                padding: '6px 12px',
                borderRadius: '6px',
                border: '1px solid #CBD5E1',
                backgroundColor: viewMode === 'grid' ? '#EFF6FF' : '#FFFFFF',
                color: viewMode === 'grid' ? '#2563EB' : '#64748B',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                fontWeight: 500
              }}
            >
              <LayoutGrid size={14} />
              <span>Grid View</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              style={{
                padding: '6px 12px',
                borderRadius: '6px',
                border: '1px solid #CBD5E1',
                backgroundColor: viewMode === 'list' ? '#EFF6FF' : '#FFFFFF',
                color: viewMode === 'list' ? '#2563EB' : '#64748B',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '13px',
                fontWeight: 500
              }}
            >
              <List size={14} />
              <span>Table View</span>
            </button>
          </div>
        </div>

        {/* 1. GRID VIEW */}
        {viewMode === 'grid' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', marginTop: '14px' }}>
            {filteredProjects.map((p) => {
              const isActive = activeProject?.id === p.id;
              return (
                <div
                  key={p.id}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: isActive ? '2px solid #2563EB' : '1px solid #E2E8F0',
                    borderRadius: '16px',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                    boxShadow: isActive ? '0 4px 14px rgba(37, 99, 235, 0.12)' : '0 1px 3px rgba(15, 23, 42, 0.04)',
                    transition: 'border-color 150ms ease, box-shadow 150ms ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.borderColor = '#2563EB';
                      e.currentTarget.style.boxShadow = '0 6px 16px rgba(37, 99, 235, 0.08)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.borderColor = '#E2E8F0';
                      e.currentTarget.style.boxShadow = '0 1px 3px rgba(15, 23, 42, 0.04)';
                    }
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                        {p.id.toUpperCase()}
                      </span>
                      {isActive && (
                        <span
                          style={{
                            fontSize: '10px',
                            fontWeight: 700,
                            padding: '2px 8px',
                            borderRadius: 9999,
                            backgroundColor: '#EFF6FF',
                            color: '#2563EB',
                            border: '1px solid #BFDBFE'
                          }}
                        >
                          ✓ ACTIVE PROJECT
                        </span>
                      )}
                    </div>
                    <StatusChip status={p.status} size="sm" />
                  </div>

                  <div>
                    <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#0F172A', lineHeight: 1.3, margin: 0 }}>
                      {p.name}
                    </h3>
                    <div style={{ fontSize: '12px', color: '#64748B', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '6px' }}>
                      <MapPin size={13} color="#94A3B8" />
                      <span>{p.location}</span>
                    </div>
                  </div>

                  <div style={{ padding: '12px', borderRadius: '10px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))', gap: '8px', fontSize: '11px' }}>
                    <div>
                      <div style={{ color: '#64748B' }}>CAPEX</div>
                      <div style={{ fontWeight: 700, color: '#0F172A', marginTop: '2px' }}>{p.investment}</div>
                    </div>
                    <div>
                      <div style={{ color: '#64748B' }}>CLEARANCES</div>
                      <div style={{ fontWeight: 700, color: '#2563EB', marginTop: '2px' }}>{p.approvalsCompleted}/{p.totalApprovals}</div>
                    </div>
                    <div>
                      <div style={{ color: '#64748B' }}>HEALTH</div>
                      <div style={{ fontWeight: 700, color: '#16A34A', marginTop: '2px' }}>{p.complianceScore || p.health || 90}/100</div>
                    </div>
                  </div>

                  <div style={{ marginTop: 'auto', paddingTop: '12px', borderTop: '1px solid #F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '11px', color: '#2563EB', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
                      {p.stage}
                    </span>
                    <button
                      onClick={() => {
                        setActiveProject(p);
                        navigate('/dashboard');
                      }}
                      className={isActive ? "btn btn-primary btn-sm" : "btn btn-secondary btn-sm"}
                      style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}
                    >
                      <span>{isActive ? 'View Dashboard' : 'Switch & Open'}</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 2. TABLE VIEW */}
        {viewMode === 'list' && (
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', overflow: 'hidden', marginTop: '14px' }}>
            <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0', textAlign: 'left', fontSize: '12px', color: '#64748B' }}>
                  <th style={{ padding: '12px 16px' }}>Project Name</th>
                  <th style={{ padding: '12px 16px' }}>Location</th>
                  <th style={{ padding: '12px 16px' }}>Capex</th>
                  <th style={{ padding: '12px 16px' }}>Stage</th>
                  <th style={{ padding: '12px 16px' }}>Clearances</th>
                  <th style={{ padding: '12px 16px' }}>Status</th>
                  <th style={{ padding: '12px 16px' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredProjects.map((p) => {
                  const isActive = activeProject?.id === p.id;
                  return (
                    <tr key={p.id} style={{ borderBottom: '1px solid #F1F5F9', fontSize: '13px', backgroundColor: isActive ? '#F8FAFC' : 'transparent' }}>
                      <td style={{ padding: '12px 16px', fontWeight: 600, color: '#0F172A' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span>{p.name}</span>
                          {isActive && (
                            <span style={{ fontSize: '10px', color: '#2563EB', fontWeight: 700, backgroundColor: '#EFF6FF', padding: '1px 6px', borderRadius: 9999 }}>
                              Active
                            </span>
                          )}
                        </div>
                      </td>
                      <td style={{ padding: '12px 16px', color: '#64748B' }}>{p.location}</td>
                      <td style={{ padding: '12px 16px', fontWeight: 700, color: '#0F172A', fontFamily: 'var(--font-mono)' }}>{p.investment}</td>
                      <td style={{ padding: '12px 16px', color: '#2563EB', fontWeight: 500 }}>{p.stage}</td>
                      <td style={{ padding: '12px 16px', fontWeight: 600, color: '#0F172A', fontFamily: 'var(--font-mono)' }}>{p.approvalsCompleted}/{p.totalApprovals}</td>
                      <td style={{ padding: '12px 16px' }}><StatusChip status={p.status} size="sm" /></td>
                      <td style={{ padding: '12px 16px' }}>
                        <button
                          onClick={() => {
                            setActiveProject(p);
                            navigate('/dashboard');
                          }}
                          className={isActive ? "btn btn-primary btn-sm" : "btn btn-secondary btn-sm"}
                          style={{ fontSize: '11px', padding: '4px 10px' }}
                        >
                          {isActive ? 'View' : 'Switch'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* MODAL: CREATE PROJECT */}
        <Modal
          isOpen={wizardOpen}
          onClose={() => setWizardOpen(false)}
          title="Create New Industrial Project"
          subtitle="Generate a deterministic statutory approval DAG tailored to your industry parameters."
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 600, color: '#64748B', display: 'block', marginBottom: '4px' }}>Project Name</label>
              <input
                type="text"
                placeholder="e.g. Vidarbha Solar Cell Fabrication"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px' }}
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, color: '#64748B', display: 'block', marginBottom: '4px' }}>District</label>
                <input
                  type="text"
                  value={formData.district}
                  onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, color: '#64748B', display: 'block', marginBottom: '4px' }}>Planned Capex</label>
                <input
                  type="text"
                  value={formData.investment}
                  onChange={(e) => setFormData({ ...formData, investment: e.target.value })}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px' }}
                />
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '12px' }}>
              <button onClick={() => setWizardOpen(false)} className="btn btn-secondary btn-sm">Cancel</button>
              <button onClick={handleCreateProject} className="btn btn-primary btn-sm">Create Project</button>
            </div>
          </div>
        </Modal>
      </PageContainer>
    </AppShell>
  );
}
