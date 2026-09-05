import React from 'react';
import { Check, Clock, AlertCircle } from 'lucide-react';
import StatusChip from '../ui/StatusChip';

export default function ApprovalTimeline({ approvals }) {
  const displayApprovals = approvals.slice(0, 8);

  return (
    <div className="timeline">
      {displayApprovals.map((apr, i) => {
        const isCompleted = apr.status === 'completed';
        const isActive = apr.status === 'review';
        const isPending = apr.status === 'pending';

        return (
          <div key={apr.id} className="timeline-item" style={{ animationDelay: `${i * 0.06}s` }}>
            <div className={`timeline-dot ${isCompleted ? 'completed' : isActive ? 'active' : 'pending'}`}>
              {isCompleted ? <Check size={14} strokeWidth={2.5} /> : isActive ? <Clock size={12} strokeWidth={1.75} /> : <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-border-strong)', display: 'block' }} />}
            </div>
            <div className="timeline-content">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
                <div>
                  <div className="timeline-title">{apr.name}</div>
                  <div className="timeline-sub">{apr.department}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flexShrink: 0 }}>
                  <StatusChip status={apr.status} />
                  {apr.completedDate && (
                    <span className="timeline-time">{apr.completedDate}</span>
                  )}
                  {apr.daysInProcess && (
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-warning)' }}>
                      Day {apr.daysInProcess}/{apr.daysRequired}
                    </span>
                  )}
                  {isPending && apr.dependsOn && (
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)' }}>
                      blocked by {apr.dependsOn.length}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
