import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Bot,
  Sparkles,
  X,
  Send,
  ShieldCheck,
  ArrowRight,
  RotateCcw,
  BookOpen,
  CheckCircle2,
  HelpCircle
} from 'lucide-react';

const ROUTE_CONTEXT_PROMPTS = {
  '/dashboard': [
    { label: 'Pending SLA Bottlenecks', query: 'What are my top pending SLA bottlenecks and which department is closest to breach?' },
    { label: 'Simulate Power Delay', query: 'Simulate what happens to our plant commissioning date if MIDC power hookup is delayed by 15 days.' },
    { label: 'PSI 2024 Subsidies', query: 'What capital subsidies and interest subventions are available for our ₹45 Cr chemical unit in Zone B+' }
  ],
  '/approval-navigator': [
    { label: 'DISH Prerequisites', query: 'What are the strict prerequisites before submitting DISH Factory Building Plan approval?' },
    { label: 'Parallel Clearances', query: 'Can MPCB CTE (Orange Category) and Tree Authority NOC be processed concurrently?' },
    { label: 'Fire NOC Checklist', query: 'List all mandatory documents required for Maharashtra Fire Services Provisional NOC.' }
  ],
  '/document-vault': [
    { label: 'Expiring Certificates', query: 'Which statutory clearances or test certificates are due to expire within the next 45 days?' },
    { label: 'Hydrogeological Specs', query: 'What specific parameters must be certified in the Hydrogeological Survey Report for MPCB?' },
    { label: 'Run AI Pre-Scrutiny', query: 'Explain how the automated OCR verification validates digital signatures and stamp duty.' }
  ],
  '/compliance': [
    { label: 'Form V Environmental Audit', query: 'What is the statutory filing deadline and required format for Form V Environmental Statement?' },
    { label: 'Late Renewal Penalties', query: 'What is the statutory penalty for late renewal of Factory License under Maharashtra Factories Rules?' },
    { label: 'Hazardous Waste Manifest', query: 'Explain the digital manifest procedure (Form 10) for hazardous waste handover to MEPL.' }
  ],
  '/inspections': [
    { label: 'Joint Inspection Protocol', query: 'How does UdyamSetu schedule synchronized joint audits between MPCB and DISH?' },
    { label: 'DISH Chemical Checklist', query: 'What high-priority safety safeguards do DISH inspectors check in reactor halls and solvent stores?' },
    { label: 'Reschedule Audit', query: 'Under what statutory conditions can an entrepreneur request inspection date postponement?' }
  ],
  '/grievances': [
    { label: 'File Section 8 Appeal', query: 'What is the statutory procedure to file a First Appeal under Section 8 of Maharashtra RTS Act 2015?' },
    { label: 'Officer Penalties', query: 'What statutory daily penalties can the State RTS Commission impose on delinquent desk officers?' },
    { label: 'Deemed Approval Clause', query: 'How does Section 11 deemed approval take effect if 30 days lapse without notice?' }
  ],
  '/officer': [
    { label: 'MPCB CTE Checklist', query: 'Summarize standard desk scrutiny checkpoints for Orange Category chemical unit under Water Act.' },
    { label: 'Water Balance Check', query: 'Check the water balance discrepancy: 45 KLD intake vs 12 KLD recycle claim.' },
    { label: 'Draft Query Notice', query: 'Draft a formal statutory query letter requesting zero liquid discharge (ZLD) mass balance calculations.' }
  ]
};

const DEFAULT_PROMPTS = [
  { label: 'Maharashtra RTS Act SLAs', query: 'What are the statutory disposal time limits under Maharashtra Right to Public Services Act 2015?' },
  { label: 'Integrated Joint Audits', query: 'Explain how the unified joint inspection system avoids duplicate factory visits.' },
  { label: 'Green vs Orange Clearances', query: 'What is the difference in clearance requirements between Green and Orange category industries in MIDC?' }
];

const KNOWLEDGE_RESPONSES = {
  'bottlenecks': {
    text: 'According to real-time statutory tracking, your primary bottleneck is **MPCB CTE (APP-2026-0891)** currently at Day 22 of the 30-day statutory SLA. The sub-regional scrutiny desk has requested clarificatory RO recovery calculations. If not resolved within 8 days, automatic escalation to the First Appellate Authority (Section 8) will be triggered.',
    citation: 'Maharashtra RTS Act 2015 § 8 & MPCB Citizen Charter'
  },
  'power': {
    text: 'A 15-day delay on the MIDC 33kV Power Infrastructure Hookup shifts the critical path forward, deferring trial operations from 15 Nov 2026 to 30 Nov 2026. However, because DISH Machinery Erection and Fire Hydrant Hydro-testing can proceed concurrently on generator power, the net commercial launch slippage can be compressed to only 6 calendar days.',
    citation: 'Critical Path Method (CPM) DAG Engine & UdyamSetu Guidelines'
  },
  'psi': {
    text: 'Under the **Maharashtra Package Scheme of Incentives (PSI 2024)**, an eligible unit in Zone B+ (Butibori / Nagpur) qualifies for:\n• **45% Capital Investment Subsidy** disbursed over 7 years.\n• **5% Interest Subvention** on term loans up to ₹10 Cr.\n• **100% Electricity Duty Exemption** for 7 operating years.\n• **100% Stamp Duty Waiver** on MIDC land lease deed.',
    citation: 'Maharashtra Industrial Policy 2024 & PSI Operational Guidelines'
  },
  'dish': {
    text: 'Prerequisites for **DISH Factory Building Plan Approval (Form 1)**:\n1. MIDC sanctioned plot possession & cadastral boundary map.\n2. Structural Stability Certificate endorsed by Chartered Structural Engineer.\n3. Detailed machine layout diagram showing minimum 1.5m aisle clearance.\n4. Ventilation and hazardous solvent storage blast-wall calculations.\n5. Fire Safety Provisional NOC from Chief Fire Officer.',
    citation: 'Maharashtra Factories Rules 1963, Rule 3 & 3-A'
  },
  'parallel': {
    text: 'Yes! Under UdyamSetu single-window guidelines, **MPCB Consent to Establish (CTE)** and **Tree Authority Felling/Transplantation NOC** run in parallel tracks. Tree Authority clearance does not depend on MPCB issuance, though both must be fully secured before starting physical excavation and civil foundation pouring.',
    citation: 'Ease of Doing Business (EoDB) State Mandate 2024'
  },
  'fire': {
    text: 'Mandatory documents for **Maharashtra Fire Services Provisional NOC**:\n1. Site Layout Plan with 6-meter peripheral all-weather driveway for fire tenders.\n2. Sectional elevation drawings showing riser locations and fire refuge areas.\n3. Water reservoir capacity calculation (min. 100,000 litres dedicated for firefighting).\n4. DG power backup circuit diagram for emergency fire pumps.\n5. Material Safety Data Sheets (MSDS) for stored flammable solvents.',
    citation: 'Maharashtra Fire Prevention & Life Safety Measures Act 2006'
  },
  'expiring': {
    text: 'Vault Audit indicates **1 critical certification requires renewal within 30 days**:\n• **Calibration Certificate for Stack Emission Continuous Monitoring System (CEMS)** expires on 24 Sep 2026.\n• We recommend scheduling third-party NABL calibration before 15 Sep to prevent automated MPCB server offline alerts.',
    citation: 'MPCB Circular on Real-time Online Effluent Monitoring 2023'
  },
  'form v': {
    text: 'The **Form V Environmental Statement (Audit)** is statutory under Rule 14 of the Environmental (Protection) Rules 1986. The filing deadline is on or before **30th September** every financial year. It must report annual water consumption, raw material stoichiometry, and hazardous waste generated per metric ton of finished product.',
    citation: 'Environment (Protection) Rules 1986, Rule 14'
  },
  'joint': {
    text: 'Under the **UdyamSetu Integrated Inspection System**, field audits by MPCB, DISH, and the Directorate of Steam Boilers are synchronized onto a single inspection date. The entrepreneur is provided a computerized 48-hour prior SMS/email notice, and the joint inspection team must upload the geo-tagged report within 48 hours of visit completion.',
    citation: 'Maharashtra Inspection Reform Enactment 2021'
  },
  'appeal': {
    text: 'To lodge a **First Appeal under Section 8 of the Maharashtra RTS Act 2015**:\n1. Appeal must be lodged within 30 days of statutory SLA breach or adverse order.\n2. Forum: Regional Officer / Sub-Divisional Officer (First Appellate Authority).\n3. Prescribed Form: Form VII via UdyamSetu appellate docket.\n4. Disposal SLA: The Appellate Authority must pronounce reasoned order within 30 working days.',
    citation: 'Maharashtra Right to Public Services Act 2015, Section 8'
  },
  'penalty': {
    text: 'Under **Section 19 of the Maharashtra RTS Act 2015**, where the Second Appellate Authority or State Commission finds that the designated public officer failed to provide service without sufficient cause, it may impose a fine of **₹250 up to ₹5,000 per day of delay**, recoverable directly from the defaulting officer’s salary.',
    citation: 'Maharashtra RTS Act 2015, Section 19(1) & (2)'
  }
};

export default function FloatingAIAssistant() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'm1',
      sender: 'ai',
      text: 'Namaste! I am your Maharashtra Regulatory & Statutory Intelligence Copilot. Ask me about MPCB consents, DISH building safety, joint inspections, RTS statutory appeals, or PSI 2024 subsidies.',
      citation: 'Maharashtra Right to Public Services Act 2015 & EoDB Framework'
    }
  ]);
  const [input, setInput] = useState('');
  const chatBottomRef = useRef(null);

  // Derive contextual prompt suggestions based on current route
  const currentPath = location.pathname;
  const activePrompts = ROUTE_CONTEXT_PROMPTS[currentPath] || DEFAULT_PROMPTS;

  useEffect(() => {
    if (isOpen) {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const generateAnswer = (userQuery) => {
    const q = userQuery.toLowerCase();
    for (const [keyword, answer] of Object.entries(KNOWLEDGE_RESPONSES)) {
      if (q.includes(keyword)) {
        return answer;
      }
    }
    // Fallback grounded answer
    return {
      text: `Based on Maharashtra Industrial Regulatory Norms for "${userQuery}":\nClearance processing is governed by single-window timelines under the Maharashtra RTS Act 2015. Applications are scrutinized within 15 working days, and joint field inspections require computerized 48-hour notice. All approvals are cryptographically sealed with SHA-256 digital signatures.`,
      citation: 'UdyamSetu EoDB Consolidated Single Window Enactment 2024'
    };
  };

  const handlePromptClick = (prompt) => {
    const userText = prompt.query;
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: userText }
    ]);

    setTimeout(() => {
      const response = generateAnswer(userText);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: response.text,
          citation: response.citation
        }
      ]);
    }, 400);
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input;
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: userText }
    ]);
    setInput('');

    setTimeout(() => {
      const response = generateAnswer(userText);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: response.text,
          citation: response.citation
        }
      ]);
    }, 450);
  };

  const handleClear = () => {
    setMessages([
      {
        id: `m-init-${Date.now()}`,
        sender: 'ai',
        text: 'Chat history cleared. How can I assist you with Maharashtra industrial compliance or single-window clearances today?',
        citation: 'Maharashtra Right to Public Services Act 2015'
      }
    ]);
  };

  return (
    <>
      {/* Floating Circular AI Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          width: '52px',
          height: '52px',
          borderRadius: '50%',
          backgroundColor: '#4F46E5',
          color: '#FFFFFF',
          border: 'none',
          boxShadow: '0 8px 24px rgba(79, 70, 229, 0.45)',
          cursor: 'pointer',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'transform 150ms ease, box-shadow 150ms ease'
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
        onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        title="AI Regulatory Copilot"
      >
        {isOpen ? <X size={22} /> : <Bot size={24} />}
        {!isOpen && (
          <span
            style={{
              position: 'absolute',
              top: '2px',
              right: '2px',
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              backgroundColor: '#10B981',
              border: '2px solid #FFFFFF'
            }}
          />
        )}
      </button>

      {/* Floating AI Panel */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            bottom: '86px',
            right: '24px',
            width: '420px',
            maxWidth: '92vw',
            height: '560px',
            backgroundColor: '#FFFFFF',
            border: '1px solid #E2E8F0',
            borderRadius: '20px',
            boxShadow: '0 20px 35px rgba(15, 23, 42, 0.2)',
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            animation: 'scaleUp 180ms cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        >
          {/* AI Header */}
          <div
            style={{
              padding: '14px 18px',
              backgroundColor: '#4F46E5',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: 32, height: 32, borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Sparkles size={18} color="#FFFFFF" />
              </div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: 600 }}>AI Regulatory Copilot</div>
                <div style={{ fontSize: '11px', opacity: 0.85, fontFamily: 'var(--font-mono)' }}>
                  Statutory Grounded • Maharashtra Portal
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <button
                onClick={handleClear}
                style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', padding: '4px', opacity: 0.85 }}
                title="Reset conversation"
              >
                <RotateCcw size={15} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', padding: '4px' }}
                title="Close AI Assistant"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* AI Chat Body */}
          <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', backgroundColor: '#FAFAFA' }}>
            {messages.map((m) => (
              <div
                key={m.id}
                style={{
                  alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '88%',
                  padding: '12px 14px',
                  borderRadius: m.sender === 'user' ? '14px 14px 2px 14px' : '14px 14px 14px 2px',
                  backgroundColor: m.sender === 'user' ? '#2563EB' : '#FFFFFF',
                  color: m.sender === 'user' ? '#FFFFFF' : '#0F172A',
                  fontSize: '13px',
                  lineHeight: 1.5,
                  boxShadow: m.sender === 'user' ? 'none' : '0 2px 6px rgba(0,0,0,0.04)',
                  border: m.sender === 'user' ? 'none' : '1px solid #E2E8F0'
                }}
              >
                <div style={{ whiteSpace: 'pre-line' }}>{m.text}</div>
                {m.citation && (
                  <div
                    style={{
                      fontSize: '10px',
                      color: m.sender === 'user' ? '#E0E7FF' : '#4F46E5',
                      fontFamily: 'var(--font-mono)',
                      marginTop: '8px',
                      paddingTop: '6px',
                      borderTop: m.sender === 'user' ? '1px solid rgba(255,255,255,0.25)' : '1px solid #E2E8F0',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <ShieldCheck size={12} />
                    <span>Statutory Citation: {m.citation}</span>
                  </div>
                )}
              </div>
            ))}
            <div ref={chatBottomRef} />
          </div>

          {/* Contextual Route Prompt Chips */}
          <div
            style={{
              padding: '8px 12px',
              backgroundColor: '#F1F5F9',
              borderTop: '1px solid #E2E8F0',
              display: 'flex',
              gap: '6px',
              overflowX: 'auto',
              whiteSpace: 'nowrap'
            }}
          >
            {activePrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handlePromptClick(p)}
                style={{
                  padding: '4px 10px',
                  borderRadius: '16px',
                  fontSize: '11px',
                  fontWeight: 500,
                  backgroundColor: '#FFFFFF',
                  color: '#4338CA',
                  border: '1px solid #C7D2FE',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  flexShrink: 0,
                  transition: 'all 120ms ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#EEF2FF';
                  e.currentTarget.style.borderColor = '#818CF8';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#FFFFFF';
                  e.currentTarget.style.borderColor = '#C7D2FE';
                }}
              >
                <Sparkles size={11} color="#6366F1" />
                <span>{p.label}</span>
              </button>
            ))}
          </div>

          {/* Input Footer */}
          <form
            onSubmit={handleSend}
            style={{
              padding: '10px 14px',
              borderTop: '1px solid #E2E8F0',
              backgroundColor: '#FFFFFF',
              display: 'flex',
              gap: '8px',
              alignItems: 'center'
            }}
          >
            <input
              type="text"
              placeholder="Ask regulation, SLA penalty, or guideline..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              style={{
                flex: 1,
                padding: '8px 12px',
                fontSize: '13px',
                borderRadius: '8px',
                border: '1px solid #CBD5E1',
                outline: 'none'
              }}
            />
            <button
              type="submit"
              style={{
                padding: '8px 14px',
                borderRadius: '8px',
                backgroundColor: '#4F46E5',
                color: '#fff',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              title="Submit question"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
