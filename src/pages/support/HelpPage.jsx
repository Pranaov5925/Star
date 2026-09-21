import React, { useState } from 'react';
import {
  HelpCircle,
  Phone,
  Mail,
  FileText,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  ShieldAlert,
  Clock,
  BookOpen,
  Search,
  CheckCircle2,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';

const FAQS = [
  {
    q: 'What is the statutory timeline under Maharashtra RTS Act 2015?',
    a: 'Under the Maharashtra Right to Public Services Act 2015, every statutory clearance has a legally binding timeline: Consent to Establish (CTE) is guaranteed within 45 working days, MIDC Plot Allotment within 15 days, and DISH Factory Plan Sanction within 30 days. If an officer exceeds this SLA without a valid query, the application is deemed automatically escalated to the First Appellate Authority.'
  },
  {
    q: 'How does deemed approval work if an SLA is breached?',
    a: 'Under Section 8 of the RTS Act and the UdyamSetu framework, if no formal query or decision is rendered within the statutory timeline, the system triggers an automated red flag to the Department Secretary and Appellate Commissioner. Deemed NOC certificates with cryptographic verification can be issued under notified gazette rules.'
  },
  {
    q: 'What documents are universally required in the Document Vault?',
    a: 'Four master documents unlock 80% of clearances: 7/12 Land Record / MIDC Lease Deed, Detailed Project Report (DPR) with capital investment breakdown, Chartered Engineer certified site plan, and Plant & Machinery list with electrical load requirement.'
  },
  {
    q: 'Can I simulate changes to my project parameters before submitting?',
    a: 'Yes! Use the AI What-If Regulatory Simulator (accessible from the top navigation bar or with Ctrl+Shift+S) to see how changing boiler capacity, fuel type, or ETP throughput alters your category (Red/Orange/Green) and required approvals in real time.'
  },
  {
    q: 'How are joint field inspections conducted?',
    a: 'Maharashtra mandates single joint inspections between MPCB, DISH, and Fire Services. Instead of 3 separate department visits, one synchronized audit is scheduled. Inspectors verify GPS coordinates on-site and upload geo-tagged checklists directly to your portal.'
  }
];

const RTS_OFFICERS = [
  {
    role: 'First Appellate Authority (RTS)',
    name: 'Shri S. V. Gaikwad, IAS',
    dept: 'Joint Director of Industries (HQ)',
    phone: '022-2202-8601',
    email: 'appellate-rts@udyamsetu.gov.in',
    slaEscalation: 'Level 1 (Day 46+)'
  },
  {
    role: 'State Pollution Control Helpdesk',
    name: 'Technical Cell (Water & Air)',
    dept: 'Maharashtra Pollution Control Board',
    phone: '022-2401-0706',
    email: 'industry-help@mpcb.gov.in',
    slaEscalation: 'CTE / CTO Desk'
  },
  {
    role: 'MIDC Single Window Land Desk',
    name: 'Industrial Allotment Cell',
    dept: 'MIDC Udyog Bhavan',
    phone: '1800-120-8040',
    email: 'landsupport@midcindia.org',
    slaEscalation: 'Plot Possession'
  }
];

export default function HelpPage(props) {
  const [search, setSearch] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const filteredFaqs = FAQS.filter(
    (f) =>
      f.q.toLowerCase().includes(search.toLowerCase()) ||
      f.a.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppShell breadcrumbs={['Support', 'Help Center & RTS Services']} {...props}>
      <PageContainer>
        <PageHeader
          title="Help Center & Statutory RTS Guidance"
          subtitle="Official guidance, Maharashtra Right to Services (RTS) Act 2015 statutory timelines, escalation protocols, and helpline contacts."
          actions={
            <div style={{ display: 'flex', gap: '8px' }}>
              <a
                href="tel:18001208040"
                className="btn btn-primary btn-sm"
                style={{ display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}
              >
                <Phone size={14} />
                <span>RTS Helpline: 1800-120-8040</span>
              </a>
            </div>
          }
        />

        {/* STATUTORY GUARANTEE HERO BANNER */}
        <div
          style={{
            backgroundColor: '#0F172A',
            color: '#FFFFFF',
            borderRadius: '16px',
            padding: '24px 28px',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px',
            backgroundImage: 'radial-gradient(ellipse at top right, rgba(59, 130, 246, 0.15), transparent 70%)'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  padding: '3px 8px',
                  borderRadius: '4px',
                  backgroundColor: 'rgba(34, 197, 94, 0.2)',
                  color: '#4ADE80',
                  border: '1px solid rgba(34, 197, 94, 0.3)',
                  fontFamily: 'var(--font-mono)'
                }}
              >
                MAHARASHTRA RTS ACT 2015 COMPLIANT
              </span>
              <span style={{ fontSize: '12px', color: '#94A3B8' }}>• Legal Right to Time-Bound Services</span>
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: 600, color: '#FFFFFF', margin: 0 }}>
              Guaranteed Industrial Clearances with Zero Physical Footfall
            </h3>
            <p style={{ fontSize: '13px', color: '#CBD5E1', marginTop: '6px', maxWidth: '650px', lineHeight: 1.5 }}>
              All 14 statutory clearances are bound by strict SLAs. If any department exceeds the statutory timeline, an automated escalation is dispatched to the Appellate Officer under Section 8.
            </p>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{ fontSize: '32px', fontWeight: 700, color: '#38BDF8', fontFamily: 'var(--font-mono)' }}>
              100%
            </div>
            <div style={{ fontSize: '11px', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Digital Audit Trail
            </div>
          </div>
        </div>

        {/* SEARCH BAR */}
        <div style={{ position: 'relative', marginBottom: '24px' }}>
          <Search
            size={18}
            color="#94A3B8"
            style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            type="text"
            placeholder="Search questions on CTE, DISH plans, MIDC lease, or RTS escalation..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%',
              padding: '14px 16px 14px 44px',
              borderRadius: '12px',
              border: '1px solid #E2E8F0',
              backgroundColor: '#FFFFFF',
              fontSize: '14px',
              boxShadow: '0 1px 2px rgba(15, 23, 42, 0.05)',
              outline: 'none'
            }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '24px' }}>
          {/* FAQS ACCORDION */}
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '18px' }}>
              <BookOpen size={18} color="#2563EB" />
              <h3 style={{ fontSize: '17px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
                Frequently Answered Questions
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {filteredFaqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    style={{
                      border: '1px solid',
                      borderColor: isOpen ? '#BFDBFE' : '#E2E8F0',
                      borderRadius: '10px',
                      overflow: 'hidden',
                      transition: 'border-color 150ms ease'
                    }}
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      style={{
                        width: '100%',
                        padding: '14px 16px',
                        backgroundColor: isOpen ? '#F8FAFC' : '#FFFFFF',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        textAlign: 'left',
                        gap: '12px'
                      }}
                    >
                      <span style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A' }}>
                        {faq.q}
                      </span>
                      {isOpen ? <ChevronUp size={16} color="#2563EB" /> : <ChevronDown size={16} color="#64748B" />}
                    </button>
                    {isOpen && (
                      <div
                        style={{
                          padding: '14px 16px',
                          backgroundColor: '#FFFFFF',
                          borderTop: '1px solid #F1F5F9',
                          fontSize: '13px',
                          color: '#475569',
                          lineHeight: 1.6
                        }}
                      >
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: CONTACTS & HELPLINES */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* ESCALATION MATRIX */}
            <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <ShieldAlert size={18} color="#EA580C" />
                <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
                  RTS Escalation Authorities
                </h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {RTS_OFFICERS.map((off, i) => (
                  <div
                    key={i}
                    style={{
                      padding: '12px 14px',
                      borderRadius: '8px',
                      backgroundColor: '#F8FAFC',
                      border: '1px solid #E2E8F0'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                        {off.slaEscalation}
                      </span>
                      <span style={{ fontSize: '11px', color: '#64748B' }}>{off.dept}</span>
                    </div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A', marginTop: '4px' }}>
                      {off.name}
                    </div>
                    <div style={{ fontSize: '12px', color: '#475569', marginTop: '2px' }}>
                      {off.role}
                    </div>
                    <div style={{ display: 'flex', gap: '14px', marginTop: '8px', fontSize: '11px', color: '#2563EB' }}>
                      <a href={`tel:${off.phone}`} style={{ color: '#2563EB', textDecoration: 'none' }}>
                        📞 {off.phone}
                      </a>
                      <a href={`mailto:${off.email}`} style={{ color: '#2563EB', textDecoration: 'none' }}>
                        ✉️ {off.email}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* DOWNLOADABLE ACTS & MANUALS */}
            <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#0F172A', marginBottom: '14px' }}>
                Gazettes & Standard Operating Procedures
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {[
                  { name: 'Maharashtra Right to Public Services Act 2015', size: '1.2 MB PDF' },
                  { name: 'MPCB CTE / CTO Red Category Comprehensive Guide', size: '3.4 MB PDF' },
                  { name: 'Package Scheme of Incentives (PSI 2024) Gazette', size: '2.1 MB PDF' }
                ].map((doc, idx) => (
                  <div
                    key={idx}
                    onClick={() => alert(`Downloading ${doc.name}...`)}
                    style={{
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #E2E8F0',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '12px',
                      backgroundColor: '#FFFFFF',
                      transition: 'border-color 150ms ease'
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#2563EB')}
                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#E2E8F0')}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <FileText size={14} color="#2563EB" />
                      <span style={{ fontWeight: 500, color: '#0F172A' }}>{doc.name}</span>
                    </div>
                    <span style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
                      {doc.size}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </AppShell>
  );
}
