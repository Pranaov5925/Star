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

  const filteredSchemes = selectedCategory === 'ALL'
    ? SCHEMES
    : SCHEMES.filter(s => s.category === selectedCategory);

  return (
    <AppShell breadcrumbs={['Dashboard', 'Government Schemes & PSI 2024']} portal="entrepreneur" {...props}>
      <PageContainer>
        {/* STREAMLINED HEADER */}
        <PageHeader
          badge="PACKAGE SCHEME OF INCENTIVES (PSI 2024)"
          title="Subsidies & Financial Incentives"
          description="Automated pre-qualification for capital grants, stamp duty waivers, and green subsidies tailored to your project location."
          primaryAction={{
            label: 'Claim All Eligible Subsidies',
            icon: Award,
            onClick: () => alert('Initiating bulk subsidy claim via DBT gateway...')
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
                border: 'none',
                backgroundColor: selectedCategory === cat ? '#2563EB' : '#FFFFFF',
                color: selectedCategory === cat ? '#FFFFFF' : '#475569',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                border: '1px solid',
                borderColor: selectedCategory === cat ? '#2563EB' : '#E2E8F0'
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
                e.currentTarget.style.borderColor = '#2563EB';
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(37, 99, 235, 0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#E2E8F0';
                e.currentTarget.style.boxShadow = '0 1px 3px rgba(15, 23, 42, 0.04)';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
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
                <span style={{ fontSize: '11px', color: '#2563EB', fontWeight: 600, backgroundColor: '#EFF6FF', padding: '4px 8px', borderRadius: '6px' }}>
                  {scheme.category}
                </span>
              </div>

              <div style={{ marginTop: 'auto', paddingTop: '12px', borderTop: '1px solid #F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '11px', color: '#16A34A', fontWeight: 600 }}>
                  ✓ {scheme.eligibility}
                </span>
                <button
                  onClick={() => alert(`Direct Benefit Claim initiated for ${scheme.name}`)}
                  className="btn btn-primary btn-sm"
                  style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  <span>Apply Now</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </PageContainer>
    </AppShell>
  );
}
