import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Sparkles,
  ChevronRight,
  FolderPlus,
  GitBranch,
  FileSearch,
  UserCheck,
  MapPin,
  Gift,
  BarChart3
} from 'lucide-react';
import { MOCK_GUIDED_STEPS } from '../../data/mockData';

const STEP_ICONS = {
  1: FolderPlus,
  2: GitBranch,
  3: FileSearch,
  4: UserCheck,
  5: MapPin,
  6: Gift,
  7: BarChart3
};

export default function GuidedStepperBar({ onPortalChange }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = React.useState(false);

  const handleStepClick = (step) => {
    if (onPortalChange && step.role) {
      onPortalChange(step.role);
    }
    navigate(step.path);
  };

  if (collapsed) {
    return (
      <div
        style={{
          backgroundColor: '#0F2E5C',
          borderBottom: '1px solid #1E3A8A',
          padding: '4px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '11px',
          color: '#CBD5E1',
          zIndex: 80
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={12} color="#F59E0B" />
          <span style={{ fontWeight: 600, color: '#FFFFFF' }}>MAITRI 2.0 Guided SIH 2026 Evaluation Workflow</span>
          <span style={{ color: '#94A3B8' }}>• 7-Stage End-to-End Statutory Pipeline</span>
        </div>
        <button
          onClick={() => setCollapsed(false)}
          className="btn btn-ghost btn-sm"
          style={{ fontSize: '11px', padding: '2px 8px', color: '#F59E0B' }}
        >
          Expand Tour Bar ▼
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        backgroundColor: '#0A2540',
        color: '#FFFFFF',
        borderBottom: '1px solid #1E3A8A',
        padding: '8px 20px',
        position: 'relative',
        zIndex: 80,
        boxShadow: '0 4px 12px rgba(10, 37, 64, 0.2)'
      }}
    >
      <div style={{ maxWidth: '1440px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
        {/* Left Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: '#D97706',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: '11px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              padding: '3px 9px',
              borderRadius: '6px',
              boxShadow: '0 2px 6px rgba(217, 119, 6, 0.35)'
            }}
          >
            <Sparkles size={12} fill="#FFFFFF" />
            <span>SIH 2026 Guided Tour</span>
          </div>
          <span style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 500 }} className="hidden lg:inline">
            End-to-End Pipeline:
          </span>
        </div>

        {/* Stepper Buttons Row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', overflowX: 'auto', paddingBottom: '2px', flex: 1, justifyContent: 'center' }}>
          {MOCK_GUIDED_STEPS.map((step, idx) => {
            const Icon = STEP_ICONS[step.id] || Sparkles;
            const isActive = location.pathname === step.path;

            return (
              <React.Fragment key={step.id}>
                <button
                  onClick={() => handleStepClick(step)}
                  title={`${step.stage}: ${step.title} (${step.desc})`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '4px 9px',
                    borderRadius: '6px',
                    fontSize: '11px',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                    transition: 'all 150ms ease',
                    backgroundColor: isActive ? '#D97706' : '#0F2E5C',
                    color: isActive ? '#FFFFFF' : '#E2E8F0',
                    border: isActive ? '1px solid #F59E0B' : '1px solid #1E3A8A',
                    boxShadow: isActive ? '0 2px 8px rgba(217, 119, 6, 0.4)' : 'none'
                  }}
                >
                  <span
                    style={{
                      width: 16,
                      height: 16,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10px',
                      fontWeight: 700,
                      backgroundColor: isActive ? '#FFFFFF' : '#1E3A8A',
                      color: isActive ? '#D97706' : '#94A3B8'
                    }}
                  >
                    {step.id}
                  </span>
                  <Icon size={12} />
                  <span>{step.title}</span>
                </button>

                {idx < MOCK_GUIDED_STEPS.length - 1 && (
                  <ChevronRight size={11} color="#475569" style={{ flexShrink: 0 }} />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Minimize Button */}
        <button
          onClick={() => setCollapsed(true)}
          style={{
            background: 'none',
            border: 'none',
            color: '#94A3B8',
            fontSize: '11px',
            cursor: 'pointer',
            padding: '2px 6px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}
          title="Minimize Guided Tour Bar"
        >
          <span>Collapse ▲</span>
        </button>
      </div>
    </div>
  );
}
