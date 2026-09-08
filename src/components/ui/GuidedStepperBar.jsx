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

  const handleStepClick = (step) => {
    if (onPortalChange && step.role) {
      onPortalChange(step.role);
    }
    navigate(step.path);
  };

  return (
    <div
      style={{
        backgroundColor: '#0F172A',
        color: '#FFFFFF',
        borderBottom: '1px solid #1E293B',
        padding: '10px 20px',
        position: 'relative',
        zIndex: 200,
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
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
              backgroundColor: '#F59E0B',
              color: '#0F172A',
              fontWeight: 800,
              fontSize: '11px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              padding: '4px 10px',
              borderRadius: '6px',
              boxShadow: '0 2px 6px rgba(245, 158, 11, 0.3)'
            }}
          >
            <Sparkles size={13} fill="#0F172A" />
            <span>Guided Tour Mode</span>
          </div>
          <span style={{ fontSize: '12px', color: '#94A3B8', fontWeight: 500 }} className="hidden lg:inline">
            7-Stage End-to-End Workflow:
          </span>
        </div>

        {/* Stepper Buttons Row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', overflowX: 'auto', paddingBottom: '2px' }}>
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
                    padding: '5px 10px',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                    transition: 'all 150ms ease',
                    backgroundColor: isActive ? '#2563EB' : '#1E293B',
                    color: isActive ? '#FFFFFF' : '#CBD5E1',
                    border: isActive ? '1px solid #3B82F6' : '1px solid #334155',
                    boxShadow: isActive ? '0 2px 8px rgba(37, 99, 235, 0.4)' : 'none'
                  }}
                >
                  <span
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10px',
                      fontWeight: 700,
                      backgroundColor: isActive ? '#FFFFFF' : '#334155',
                      color: isActive ? '#2563EB' : '#94A3B8'
                    }}
                  >
                    {step.id}
                  </span>
                  <Icon size={13} />
                  <span>{step.title}</span>
                </button>

                {idx < MOCK_GUIDED_STEPS.length - 1 && (
                  <ChevronRight size={13} color="#475569" style={{ flexShrink: 0 }} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}
