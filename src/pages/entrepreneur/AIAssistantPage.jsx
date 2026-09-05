import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bot,
  Sparkles,
  Send,
  ShieldCheck,
  BookOpen,
  ArrowRight,
  FileCheck,
  CheckCircle2,
  Clock,
  Layers,
  Search,
  MessageSquare
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';

const CONVERSATION_HISTORY = [
  { id: 'c1', title: 'ZLD Effluent Norms in Vidarbha', time: 'Today' },
  { id: 'c2', title: 'DISH Form 4 Factory Plan Checklist', time: 'Yesterday' },
  { id: 'c3', title: 'PSI 2024 Stamp Duty Exemption Rules', time: '3 days ago' },
  { id: 'c4', title: '33kV Feeder MERC Feasibility Policy', time: 'Last week' }
];

export default function AIAssistantPage(props) {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    {
      id: 'm1',
      sender: 'ai',
      text: 'Welcome to the Maharashtra AI Regulatory Workspace. I am directly grounded in Maharashtra Government Gazettes, CPCB Red/Orange/Green categorizations, MPCB CTE/CTO rules, and the Right to Public Services Act 2015.',
      citation: 'Govt. of Maharashtra Gazette Extraordinary No. 84 (2024)',
      actionItems: ['Upload DPR to Document Vault', 'Check ZLD flow calculations', 'Verify 6m fire setback']
    }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input;
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, sender: 'user', text: userText }]);
    setInput('');

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: `Under Maharashtra Water Act 1974 Section 25 & MPCB Circular 2024, your project in Nagpur MIDC requires a Zero Liquid Discharge (ZLD) mass balance with continuous CEMS telemetry. The statutory turnaround is 45 working days guaranteed under Maharashtra RTS Act 2015.`,
          citation: 'Water (Prevention & Control of Pollution) Act 1974 Sec 25 & Maharashtra RTS 2015',
          actionItems: [
            'Attach Chartered Environmental Engineer certification',
            'Pre-fill common dossier in Document Vault to save 6 working days'
          ]
        }
      ]);
    }, 600);
  };

  return (
    <AppShell breadcrumbs={['Dashboard', 'AI Regulatory Workspace']} portal="entrepreneur" {...props}>
      <PageContainer>
        
                {/* STREAMLINED HEADER */}
        <PageHeader
          badge="GROUNDED STATUTORY COPILOT"
          title="AI Regulatory & Compliance Workspace"
          description="Interactive regulatory reasoning copilot grounded directly in Maharashtra Gazettes, CPCB norms, and RTS statutory timelines."
          primaryAction={{
            label: 'New Consultation',
            icon: Bot,
            onClick: () => {
              setMessages([{
                id: 'm1',
                sender: 'ai',
                text: 'How can I assist your regulatory dossier today? You can ask about CTE/CTO rules, factory setbacks, power tariffs, or RTS turnaround SLAs.',
                citation: 'Govt. of Maharashtra Gazette Extraordinary (2024)',
                actionItems: ['Upload DPR to Document Vault', 'Check ZLD flow calculations', 'Verify 6m fire setback']
              }]);
            }
          }}
        />

        {/* WORKSPACE LAYOUT */}
        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr 340px', gap: '20px', minHeight: '600px', alignItems: 'stretch' }}>
          
          {/* LEFT: CONVERSATION HISTORY */}
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ padding: '8px 10px', fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
              SAVED CONSULTATIONS
            </div>
            {CONVERSATION_HISTORY.map((conv) => (
              <div
                key={conv.id}
                style={{
                  padding: '10px 12px',
                  borderRadius: '8px',
                  backgroundColor: conv.id === 'c1' ? '#EFF6FF' : '#F8FAFC',
                  color: conv.id === 'c1' ? '#2563EB' : '#0F172A',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: 500,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2px'
                }}
              >
                <div>{conv.title}</div>
                <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>{conv.time}</div>
              </div>
            ))}
          </div>

          {/* CENTER: CHAT WORKSPACE */}
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            
            {/* Messages Area */}
            <div style={{ flex: 1, padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {messages.map((m) => (
                <div
                  key={m.id}
                  style={{
                    alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '85%',
                    padding: '16px 20px',
                    borderRadius: m.sender === 'user' ? '16px 16px 2px 16px' : '16px 16px 16px 2px',
                    backgroundColor: m.sender === 'user' ? '#2563EB' : '#F8FAFC',
                    color: m.sender === 'user' ? '#FFFFFF' : '#0F172A',
                    border: m.sender === 'user' ? 'none' : '1px solid #E2E8F0',
                    fontSize: '14px',
                    lineHeight: 1.6
                  }}
                >
                  <div>{m.text}</div>
                  {m.citation && (
                    <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #E2E8F0', fontSize: '11px', color: '#4F46E5', fontFamily: 'var(--font-mono)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <ShieldCheck size={14} />
                      <span>Act Reference: {m.citation}</span>
                    </div>
                  )}
                  {m.actionItems && (
                    <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <div style={{ fontSize: '11px', fontWeight: 700, color: '#0F172A', fontFamily: 'var(--font-mono)' }}>ACTION ITEMS:</div>
                      {m.actionItems.map((item, idx) => (
                        <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#475569' }}>
                          <CheckCircle2 size={13} color="#16A34A" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Input Footer */}
            <form onSubmit={handleSend} style={{ padding: '16px 20px', borderTop: '1px solid #E2E8F0', backgroundColor: '#FFFFFF', display: 'flex', gap: '10px' }}>
              <input
                type="text"
                placeholder="Ask about MPCB CTE, DISH Factory Rules, Fire NOC or PSI 2024 subsidies..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                style={{ flex: 1, padding: '10px 14px', fontSize: '13px', borderRadius: '8px', border: '1px solid #CBD5E1', outline: 'none' }}
              />
              <button type="submit" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span>Ask AI</span>
                <Send size={14} />
              </button>
            </form>
          </div>

          {/* RIGHT: REFERENCED STATUTES & QUICK SHORTCUTS */}
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: 8 }}>
                INDEXED STATUTES
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px', color: '#0F172A' }}>
                <div style={{ padding: '8px', borderRadius: 6, backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                  <strong>Maharashtra RTS Act 2015</strong>
                  <div style={{ fontSize: '11px', color: '#64748B' }}>Statutory SLA enforcement</div>
                </div>
                <div style={{ padding: '8px', borderRadius: 6, backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                  <strong>Water Act 1974 (Sec 25)</strong>
                  <div style={{ fontSize: '11px', color: '#64748B' }}>MPCB CTE / CTO effluent standards</div>
                </div>
                <div style={{ padding: '8px', borderRadius: 6, backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                  <strong>Factories Act 1948</strong>
                  <div style={{ fontSize: '11px', color: '#64748B' }}>DISH factory plan approval</div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 'auto' }}>
              <button onClick={() => navigate('/document-vault')} className="btn btn-secondary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                <span>Go to Document Vault</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

        </div>

      </PageContainer>
    </AppShell>
  );
}
