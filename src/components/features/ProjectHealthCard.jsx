import React, { useState, useEffect } from 'react';
import { Activity, CheckCircle2, Clock, AlertTriangle, TrendingUp, MapPin, Calendar, Layers } from 'lucide-react';
import StatusChip from '../ui/StatusChip';

export default function ProjectHealthCard({ project }) {
  const [animatedHealth, setAnimatedHealth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedHealth(project.health);
    }, 200);
    return () => clearTimeout(timer);
  }, [project.health]);

  const healthColor = project.health >= 80 ? 'var(--color-success)' : project.health >= 60 ? 'var(--color-warning)' : 'var(--color-danger)';

  return (
    <div className="card-hero" style={{ background: 'var(--color-surface)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-6)', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)' }}>{project.id}</span>
            <StatusChip status="review" label="In Progress" />
          </div>
          <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 'var(--font-semibold)', color: 'var(--color-text-primary)', lineHeight: 'var(--leading-snug)', letterSpacing: '-0.01em', marginBottom: 'var(--space-2)' }}>
            {project.name}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
              <MapPin size={14} strokeWidth={1.75} /> {project.district}, Maharashtra
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
              <Layers size={14} strokeWidth={1.75} /> {project.type} | {project.category}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
              <Calendar size={14} strokeWidth={1.75} /> Est. completion: {project.estCompletion}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-2)', flexShrink: 0 }}>
          <div style={{ position: 'relative', width: 96, height: 96 }}>
            <svg viewBox="0 0 96 96" width={96} height={96} style={{ transform: 'rotate(-90deg)' }}>
              <circle cx={48} cy={48} r={40} fill="none" stroke="var(--color-border)" strokeWidth={7} />
              <circle
                cx={48} cy={48} r={40} fill="none"
                stroke={healthColor} strokeWidth={7}
                strokeDasharray={`${2 * Math.PI * 40}`}
                strokeDashoffset={`${2 * Math.PI * 40 * (1 - animatedHealth / 100)}`}
                strokeLinecap="round"
                style={{ transition: 'stroke-dashoffset 1s var(--ease-decelerate)' }}
              />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: 22, fontWeight: 'var(--font-semibold)', color: healthColor, lineHeight: 1 }}>{animatedHealth}</span>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)' }}>health</span>
            </div>
          </div>
          <span style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--font-medium)', color: healthColor }}>
            {project.health >= 80 ? 'On Track' : project.health >= 60 ? 'Needs Attention' : 'At Risk'}
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ marginBottom: 'var(--space-6)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>Approval progress</span>
          <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--font-semibold)', color: 'var(--color-text-primary)' }}>{project.completedApprovals}/{project.totalApprovals} completed</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill progress-fill-accent"
            style={{ width: `${(project.completedApprovals / project.totalApprovals) * 100}%` }}
          />
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)' }}>
        {[
          { label: 'Investment', value: `₹${project.investment.toLocaleString('en-IN')} Cr`, icon: TrendingUp, color: 'var(--color-accent)' },
          { label: 'Employment', value: `${project.employment} jobs`, icon: Activity, color: 'var(--color-success)' },
          { label: 'Days elapsed', value: project.daysElapsed, icon: Clock, color: 'var(--color-warning)' },
          { label: 'Pending actions', value: project.pendingActions, icon: AlertTriangle, color: 'var(--color-danger)' },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} style={{ padding: 'var(--space-4)', background: 'var(--color-surface-2)', borderRadius: 'var(--radius-button)', border: '1px solid var(--color-border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)' }}>
                <Icon size={14} strokeWidth={1.75} color={stat.color} />
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>{stat.label}</span>
              </div>
              <div style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--font-semibold)', color: 'var(--color-text-primary)' }}>{stat.value}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
