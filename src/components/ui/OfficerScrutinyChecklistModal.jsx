import React, { useState } from 'react';
import {
  ClipboardCheck,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  FileText,
  ShieldCheck,
  Award,
  Sparkles,
  X,
  Check,
  Send,
  Building2,
  Scale
} from 'lucide-react';

const DEFAULT_CHECKLISTS = {
  'MPCB': [
    {
      id: 'mpcb-1',
      rule: 'Water (Prevention & Control of Pollution) Act 1974 — Section 25',
      criterion: 'Zero Liquid Discharge (ZLD) RO permeate & MEE mass balance verification',
      threshold: 'Zero discharge into inland water; RO recovery rate ≥ 85%',
      aiFlag: 'Deficit detected in RO permeate mass balance schematic (draft uploaded)',
      aiConfidence: '92.4%',
      status: 'query', // 'compliant' | 'query' | 'exempt'
      docRef: 'Doc #P&ID-8491 (Uploaded 2h ago)'
    },
    {
      id: 'mpcb-2',
      rule: 'Air (Prevention & Control of Pollution) Act 1981 — Section 21',
      criterion: 'Minimum stack chimney height & Air Pollution Control (APC) system',
      threshold: 'H = 14 × (SO₂ Q)^0.3 (Minimum 30m) with high-efficiency multi-cyclone',
      aiFlag: 'Stack height verified at 32m; APC Bag Filter efficiency 99.2%',
      aiConfidence: '99.1%',
      status: 'compliant',
      docRef: 'Air Dispersion Model Report v2'
    },
    {
      id: 'mpcb-3',
      rule: 'Hazardous & Other Wastes Rules 2016 — Rule 6 & Schedule I',
      criterion: 'Secondary containment dyke wall & CHWTSDF Ranjangaon disposal membership',
      threshold: '110% storage vessel capacity containment; valid MEPL membership certificate',
      aiFlag: 'CHWTSDF registration #CHW-881 verified with MPCB database',
      aiConfidence: '98.7%',
      status: 'compliant',
      docRef: 'MEPL Ranjangaon Receipt #991'
    },
    {
      id: 'mpcb-4',
      rule: 'Maharashtra Industries Environmental Policy — Green Belt Mandate',
      criterion: '33% industrial plot area earmarked for native green belt tree plantation',
      threshold: 'Minimum 1,500 trees per hectare along peripheral boundary',
      aiFlag: 'Landscape layout plan specifies 34.2% dedicated green cover',
      aiConfidence: '96.8%',
      status: 'compliant',
      docRef: 'Site Layout Plan #SL-04'
    }
  ],
  'DISH': [
    {
      id: 'dish-1',
      rule: 'Maharashtra Factories Rules 1963 — Rule 4(1)',
      criterion: 'Peripheral boundary fire tender driveway setback',
      threshold: 'Minimum 6.00 meters continuous peripheral clear width for 50-tonne ladder tenders',
      aiFlag: 'East boundary setback is 6.2m; North boundary is 7.1m. Fully compliant.',
      aiConfidence: '99.4%',
      status: 'compliant',
      docRef: 'Architectural Blueprint #DISH-A01'
    },
    {
      id: 'dish-2',
      rule: 'Factories Act 1948 — Section 6 & Rule 3',
      criterion: 'Structural stability & seismic load resistance certificate',
      threshold: 'Seismic Zone III compliance verified by Empanelled Structural Engineer',
      aiFlag: 'Chartered Structural Engineer stability certificate #SE-491 validated',
      aiConfidence: '99.0%',
      status: 'compliant',
      docRef: 'Stability Certificate #SE-491'
    },
    {
      id: 'dish-3',
      rule: 'Maharashtra Fire Prevention & Life Safety Act 2006',
      criterion: 'Emergency egress width & travel distance to fire exit',
      threshold: 'Maximum 30m travel distance to exit; minimum 2 independent staircases (2.0m wide)',
      aiFlag: 'Travel distance verified at 24.5m; 2 fire exits with pressurized stairwells',
      aiConfidence: '98.2%',
      status: 'compliant',
      docRef: 'MFES Provisional NOC #P-849'
    }
  ]
};

export default function OfficerScrutinyChecklistModal({
  isOpen,
  onClose,
  application,
  onApprove,
  onRaiseQuery
}) {
  if (!isOpen || !application) return null;

  const deptKey = application.dept?.includes('DISH') ? 'DISH' : 'MPCB';
  const initialItems = DEFAULT_CHECKLISTS[deptKey] || DEFAULT_CHECKLISTS.MPCB;

  const [items, setItems] = useState(initialItems);
  const [officerRemarks, setOfficerRemarks] = useState(
    application.status === 'query'
      ? 'Applicant has submitted revised P&ID for RO permeate mass balance. Under final technical verification.'
      : 'All statutory provisions verified as per Maharashtra Right to Public Services Act 2015. Application in order.'
  );
  const [submitting, setSubmitting] = useState(false);

  const handleToggleStatus = (id, newStatus) => {
    setItems(prev =>
      prev.map(item => (item.id === id ? { ...item, status: newStatus } : item))
    );
  };

  const hasQueries = items.some(i => i.status === 'query');
  const allCompliant = items.every(i => i.status === 'compliant' || i.status === 'exempt');

  const handleApproveAction = () => {
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      if (onApprove) onApprove(application.id, officerRemarks);
      onClose();
    }, 450);
  };

  const handleQueryAction = () => {
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      if (onRaiseQuery) onRaiseQuery(application.id, officerRemarks);
      onClose();
    }, 450);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(10, 25, 47, 0.7)',
        backdropFilter: 'blur(3px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
    >
      <div
        className="gov-card"
        style={{
          width: '100%',
          maxWidth: '860px',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: '0 25px 50px -12px rgba(10, 37, 64, 0.4)',
          borderTop: '4px solid #0F2E5C'
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '16px 20px',
            backgroundColor: '#0F2E5C',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '8px',
                backgroundColor: 'rgba(217, 119, 6, 0.25)',
                border: '1px solid #D97706',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <ClipboardCheck size={20} color="#F59E0B" />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h3 style={{ fontSize: '15px', fontWeight: 700, margin: 0, color: '#FFFFFF' }}>
                  Statutory Scrutiny Checklist — {application.approvalType}
                </h3>
                <span className="maitri-version-tag" style={{ backgroundColor: '#D97706', fontSize: '10px' }}>
                  {application.dept}
                </span>
              </div>
              <span style={{ fontSize: '11px', color: '#CBD5E1' }}>
                App ID: {application.id} • Unit: {application.project} • SLA: {application.slaDaysRemaining} Days
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#CBD5E1',
              cursor: 'pointer',
              padding: '4px'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Legal Context Strip */}
        <div
          style={{
            padding: '10px 20px',
            backgroundColor: '#F8F9FA',
            borderBottom: '1px solid #CBD5E1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '12px',
            color: '#334155'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Scale size={15} color="#0F2E5C" />
            <span>
              <strong>Statutory Scrutiny Mandate: </strong>
              Maharashtra Right to Public Services Act 2015 & Rules 2016
            </span>
          </div>
          <span
            style={{
              fontSize: '11px',
              padding: '2px 8px',
              borderRadius: '4px',
              backgroundColor: hasQueries ? '#FFFBEB' : '#ECFDF5',
              color: hasQueries ? '#B45309' : '#047857',
              fontWeight: 700,
              border: hasQueries ? '1px solid #FCD34D' : '1px solid #A7F3D0'
            }}
          >
            {hasQueries ? 'ACTION REQUIRED: 1 QUERY PENDING' : 'ALL PARAMETERS COMPLIANT'}
          </span>
        </div>

        {/* Body: Scrutiny Items List */}
        <div
          style={{
            padding: '20px',
            overflowY: 'auto',
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            backgroundColor: '#FFFFFF'
          }}
        >
          {items.map((item, idx) => {
            const isCompliant = item.status === 'compliant';
            const isQuery = item.status === 'query';

            return (
              <div
                key={item.id}
                style={{
                  border: `1px solid ${isQuery ? '#FCD34D' : '#CBD5E1'}`,
                  backgroundColor: isQuery ? '#FFFDF8' : '#FFFFFF',
                  borderRadius: '8px',
                  padding: '14px',
                  borderLeft: `4px solid ${isCompliant ? '#059669' : isQuery ? '#D97706' : '#64748B'}`
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 700,
                          backgroundColor: '#0F2E5C',
                          color: '#FFFFFF',
                          padding: '1px 6px',
                          borderRadius: '3px',
                          fontFamily: 'var(--font-mono)'
                        }}
                      >
                        Item #{idx + 1}
                      </span>
                      <strong style={{ fontSize: '13px', color: '#0F2E5C' }}>
                        {item.criterion}
                      </strong>
                    </div>

                    <div style={{ fontSize: '11px', color: '#64748B', marginBottom: '6px' }}>
                      <strong>Rule: </strong>{item.rule}
                    </div>

                    <div
                      style={{
                        backgroundColor: '#F8FAFC',
                        border: '1px solid #E2E8F0',
                        padding: '8px 10px',
                        borderRadius: '6px',
                        fontSize: '11px',
                        color: '#334155'
                      }}
                    >
                      <span style={{ color: '#64748B' }}>Statutory Threshold: </span>
                      <strong>{item.threshold}</strong>
                    </div>

                    {/* AI OCR Pre-Check Tag */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        marginTop: '6px',
                        fontSize: '11px',
                        color: isQuery ? '#B45309' : '#047857'
                      }}
                    >
                      <Sparkles size={13} />
                      <span>
                        <strong>AI Pre-Check ({item.aiConfidence}): </strong>
                        {item.aiFlag}
                      </span>
                    </div>
                  </div>

                  {/* Officer Verification Toggle Buttons */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flexShrink: 0 }}>
                    <button
                      onClick={() => handleToggleStatus(item.id, 'compliant')}
                      style={{
                        padding: '4px 10px',
                        borderRadius: '5px',
                        border: isCompliant ? '1px solid #059669' : '1px solid #CBD5E1',
                        backgroundColor: isCompliant ? '#ECFDF5' : '#FFFFFF',
                        color: isCompliant ? '#047857' : '#64748B',
                        fontSize: '11px',
                        fontWeight: isCompliant ? 700 : 500,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <Check size={13} color={isCompliant ? '#059669' : '#94A3B8'} />
                      <span>Compliant</span>
                    </button>

                    <button
                      onClick={() => handleToggleStatus(item.id, 'query')}
                      style={{
                        padding: '4px 10px',
                        borderRadius: '5px',
                        border: isQuery ? '1px solid #D97706' : '1px solid #CBD5E1',
                        backgroundColor: isQuery ? '#FFFBEB' : '#FFFFFF',
                        color: isQuery ? '#B45309' : '#64748B',
                        fontSize: '11px',
                        fontWeight: isQuery ? 700 : 500,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <AlertTriangle size={13} color={isQuery ? '#D97706' : '#94A3B8'} />
                      <span>Query Flag</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Official Officer Remarks */}
          <div style={{ marginTop: '8px' }}>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#0F2E5C', marginBottom: '6px' }}>
              Statutory Officer Scrutiny Remarks (Gazette Official Record)
            </label>
            <textarea
              rows={3}
              value={officerRemarks}
              onChange={e => setOfficerRemarks(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '6px',
                border: '1px solid #CBD5E1',
                fontSize: '12px',
                color: '#0F172A',
                fontFamily: 'inherit',
                resize: 'vertical'
              }}
              placeholder="Enter official remarks, conditions of sanction, or clarification requisitions..."
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div
          style={{
            padding: '14px 20px',
            backgroundColor: '#F8F9FA',
            borderTop: '1px solid #CBD5E1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ fontSize: '11px', color: '#64748B' }}>
            Officer: <strong>Rajendra Joshi (Joint Director)</strong> • UdyamSetu Digital Scrutiny Desk
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={onClose}
              className="btn btn-secondary btn-sm"
              style={{ padding: '6px 14px', fontSize: '12px' }}
            >
              Cancel
            </button>

            {hasQueries && (
              <button
                onClick={handleQueryAction}
                disabled={submitting}
                className="btn btn-sm"
                style={{
                  backgroundColor: '#D97706',
                  color: '#FFFFFF',
                  padding: '6px 16px',
                  fontSize: '12px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <AlertTriangle size={14} />
                <span>Issue Official Scrutiny Query (14-Day Notice)</span>
              </button>
            )}

            <button
              onClick={handleApproveAction}
              disabled={submitting}
              className="btn btn-sm"
              style={{
                backgroundColor: '#059669',
                color: '#FFFFFF',
                padding: '6px 16px',
                fontSize: '12px',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <CheckCircle2 size={15} />
              <span>Approve & Issue Statutory Sanction (DSC)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
