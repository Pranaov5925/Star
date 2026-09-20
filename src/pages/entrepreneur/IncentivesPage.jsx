import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award,
  Zap,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Building2,
  DollarSign,
  ArrowRight,
  TrendingUp,
  FileCheck,
  Search,
  Filter
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import StatusChip from '../../components/ui/StatusChip';
import SchemeApplicationModal from '../../components/ui/SchemeApplicationModal';

const SCHEMES = [
  {
    id: 'PSI-2024-STAMP',
    name: '100% Industrial Stamp Duty Exemption',
    dept: 'Revenue & Industries Department',
    category: 'Stamp Duty',
    benefit: '100% Waiver on Land Lease & Hypothecation Deeds',
    unlockedAmount: '₹1,25,00,000',
    eligibility: 'Eligible (Group C/D Zone - Nagpur MIDC)',
    status: 'eligible',
    description: 'Complete exemption on stamp duty paid for MIDC plot 95-year lease deed registration and bank loan security hypothecation under PSI 2024.'
  },
  {
    id: 'PSI-2024-SGST',
    name: 'Industrial SGST Investment Refund (60% of Gross SGST)',
    dept: 'State GST Directorate',
    category: 'Fiscal Incentive',
    benefit: '60% Net SGST Refund for 7 Years',
    unlockedAmount: '₹3,50,00,000',
    eligibility: 'Eligible (Fixed Capital Outlay > ₹50 Cr)',
    status: 'eligible',
    description: 'Fiscal subsidy refunding 60% of state goods & services tax paid on commercial sales of specialty chemicals produced in Maharashtra.'
  },
  {
    id: 'PSI-2024-GREEN',
    name: 'Zero Liquid Discharge (ZLD) Capital Subsidy',
    dept: 'Environment & Climate Change Dept',
    category: 'Green Grant',
    benefit: '₹1.00 Cr Direct Capital Grant',
    unlockedAmount: '₹1,00,00,000',
    eligibility: 'Eligible (ZLD Installation with 90%+ Water Recovery)',
    status: 'eligible',
    description: 'Non-repayable capital assistance for installing Multi-Effect Evaporators and Reverse Osmosis zero-discharge effluent systems.'
  },
  {
    id: 'PSI-2024-PWR',
    name: 'Industrial Power Tariff Concession',
    dept: 'MSEDCL & Energy Department',
    category: 'Power Tariff',
    benefit: '₹2.00 / Unit Electricity Tariff Rebate for 5 Years',
    unlockedAmount: '₹50,00,000 / Yr',
    eligibility: 'Eligible (33kV Dedicated Feeder in Vidarbha Region)',
    status: 'eligible',
    description: 'Special electricity tariff discount for manufacturing units operating in Vidarbha and Marathwada industrial development corridors.'
  }
];

export default function IncentivesPage(props) {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [feedbackToast, setFeedbackToast] = useState(null);
  const [applyingScheme, setApplyingScheme] = useState(null);

  const showToast = (msg) => {
    setFeedbackToast(msg);
    setTimeout(() => setFeedbackToast(null), 3500);
  };

  const filteredSchemes = selectedCategory === 'ALL'
    ? SCHEMES
    : SCHEMES.filter(s => s.category === selectedCategory);

  return (
    <AppShell breadcrumbs={['Dashboard', 'Government Schemes & PSI 2024']} portal="entrepreneur" {...props}>
      <PageContainer>
        {/* TOAST */}
        {feedbackToast && (
          <div style={{
            position: 'fixed', top: '80px', right: '24px', zIndex: 9999,
            backgroundColor: '#0F172A', color: '#FFFFFF', padding: '12px 20px',
            borderRadius: '10px', boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
            display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px',
            border: '1px solid #334155'
          }}>
            <CheckCircle2 size={16} color="#10B981" />
            <span>{feedbackToast}</span>
          </div>
        )}

        {/* SUMMARY STRIP */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>TOTAL ELIGIBLE SCHEMES</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#0F2E5C', fontFamily: 'var(--font-mono)', marginTop: 4 }}>4 Schemes</div>
            <div style={{ fontSize: '11px', color: '#64748B', marginTop: 2 }}>PSI 2024 Pre-Qualified</div>
          </div>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>TOTAL ESTIMATED BENEFIT</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)', marginTop: 4 }}>₹6.25 Cr</div>
            <div style={{ fontSize: '11px', color: '#16A34A', marginTop: 2 }}>Across All Eligible Schemes</div>
          </div>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>DBT READINESS</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#D97706', fontFamily: 'var(--font-mono)', marginTop: 4 }}>Aadhaar Linked</div>
            <div style={{ fontSize: '11px', color: '#D97706', marginTop: 2 }}>Bank Account: SBI ••••4821</div>
          </div>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>DISBURSEMENTS RECEIVED</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)', marginTop: 4 }}>₹1.25 Cr</div>
            <div style={{ fontSize: '11px', color: '#64748B', marginTop: 2 }}>Stamp Duty Waiver — Sep 2026</div>
          </div>
        </div>

        {/* STREAMLINED HEADER */}
        <PageHeader
          badge="PACKAGE SCHEME OF INCENTIVES (PSI 2024)"
          title="Subsidies & Financial Incentives"
          description="Automated pre-qualification for capital grants, stamp duty waivers, and green subsidies tailored to your project location."
          primaryAction={{
            label: 'Claim All Eligible Subsidies',
            icon: Award,
            onClick: () => showToast('DBT bulk claim initiated! Processing 4 schemes via Aadhaar-linked gateway. Track status below.')
          }}
        />

        {/* CATEGORY FILTERS */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', margin: '14px 0 20px 0' }}>
          {['ALL', 'Stamp Duty', 'Fiscal Incentive', 'Green Grant', 'Power Tariff'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '6px 14px',
                borderRadius: '8px',
                backgroundColor: selectedCategory === cat ? '#0F2E5C' : '#FFFFFF',
                color: selectedCategory === cat ? '#FFFFFF' : '#475569',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                border: `1px solid ${selectedCategory === cat ? '#0F2E5C' : '#E2E8F0'}`,
                transition: 'all 150ms ease'
              }}
            >
              {cat === 'ALL' ? 'All Schemes (4)' : cat}
            </button>
          ))}
        </div>

        {/* SCHEMES GRID */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
          {filteredSchemes.map((scheme) => (
            <div
              key={scheme.id}
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '16px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)',
                transition: 'border-color 150ms ease, box-shadow 150ms ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#0F2E5C';
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(15, 46, 92, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#E2E8F0';
                e.currentTarget.style.boxShadow = '0 1px 3px rgba(15, 23, 42, 0.04)';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#0F2E5C', fontFamily: 'var(--font-mono)' }}>
                  {scheme.id}
                </span>
                <StatusChip status="completed" label="Pre-Qualified" size="sm" />
              </div>

              <div>
                <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#0F172A', lineHeight: 1.35, margin: 0 }}>
                  {scheme.name}
                </h3>
                <div style={{ fontSize: '12px', color: '#64748B', marginTop: '4px' }}>
                  {scheme.dept}
                </div>
              </div>

              <p style={{ fontSize: '13px', color: '#475569', margin: 0, lineHeight: 1.5 }}>
                {scheme.description}
              </p>

              <div style={{ padding: '12px', borderRadius: '10px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>ESTIMATED BENEFIT</div>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)', marginTop: '2px' }}>
                    {scheme.unlockedAmount}
                  </div>
                </div>
                <span style={{ fontSize: '11px', color: '#0F2E5C', fontWeight: 600, backgroundColor: 'rgba(15,46,92,0.08)', padding: '4px 8px', borderRadius: '6px' }}>
                  {scheme.category}
                </span>
              </div>

              <div style={{ marginTop: 'auto', paddingTop: '12px', borderTop: '1px solid #F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '11px', color: '#16A34A', fontWeight: 600 }}>
                  ✓ {scheme.eligibility}
                </span>
                <button
                  onClick={() => {
                    setApplyingScheme(scheme);
                    showToast(`Application started for ${scheme.name}. Complete the form below.`);
                  }}
                  className="btn btn-primary btn-sm"
                  style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px', backgroundColor: '#0F2E5C', border: 'none' }}
                >
                  <span>Apply Now</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </PageContainer>

      {/* SCHEME APPLICATION MODAL */}
      {applyingScheme && (
        <SchemeApplicationModal
          scheme={applyingScheme}
          onClose={() => setApplyingScheme(null)}
        />
      )}
    </AppShell>
  );
}
