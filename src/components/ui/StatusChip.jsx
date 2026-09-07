import React from 'react';
import { CheckCircle2, Clock, AlertCircle, XCircle, Ban, Calendar, RotateCcw, Zap, Timer, Check, FileX, FileCheck, AlertTriangle } from 'lucide-react';

const STATUS_CONFIG = {
  completed: { label: 'Completed', class: 'chip-completed', icon: Check },
  approved: { label: 'Approved', class: 'chip-completed', icon: Check },
  pending: { label: 'Pending', class: 'chip-pending', icon: Clock },
  review: { label: 'In Review', class: 'chip-review', icon: Timer },
  query: { label: 'Query Raised', class: 'chip-query', icon: AlertCircle },
  query_raised: { label: 'Query Raised', class: 'chip-query', icon: AlertCircle },
  rejected: { label: 'Rejected', class: 'chip-rejected', icon: XCircle },
  blocked: { label: 'Blocked', class: 'chip-blocked', icon: Ban },
  inspection: { label: 'Inspection Scheduled', class: 'chip-inspection', icon: Calendar },
  renewal: { label: 'Renewal Due', class: 'chip-renewal', icon: RotateCcw },
  eligible: { label: 'Eligible', class: 'chip-eligible', icon: Zap },
  expired: { label: 'Expired', class: 'chip-expired', icon: XCircle },
  verified: { label: 'Verified', class: 'chip-verified', icon: FileCheck },
  missing: { label: 'Missing', class: 'chip-missing', icon: FileX },
  draft: { label: 'Draft', class: 'chip-draft', icon: Clock },
  'in-progress': { label: 'In Progress', class: 'chip-review', icon: Timer },
  sla_breached: { label: 'SLA Breached', class: 'chip-sla-breach', icon: AlertTriangle },
  deemed_approved: { label: 'Deemed Approved', class: 'chip-completed', icon: Check },
};

export default function StatusChip({ status, label: customLabel, size = 'default' }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
  const Icon = config.icon;
  const label = customLabel || config.label;

  return (
    <span className={`chip ${config.class}`} style={size === 'sm' ? { padding: '2px 7px', fontSize: 'var(--text-xs)' } : {}}>
      <span className="chip-dot" />
      {label}
    </span>
  );
}
