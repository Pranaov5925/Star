import React, { useState } from 'react';
import { Bot, Sparkles, X, Send, ShieldCheck, ArrowRight } from 'lucide-react';

export default function FloatingAIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'm1',
      sender: 'ai',
      text: 'Hello! I am your Maharashtra Regulatory Intelligence Assistant. Ask me anything about MPCB consents, DISH factory building plans, fire safety rules, or PSI 2024 subsidies.',
      citation: 'Maharashtra Right to Public Services Act 2015'
    }
  ]);
  const [input, setInput] = useState('');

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
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: `Based on Maharashtra Industrial Guidelines, for "${userText}", standard CTE scrutiny applies under Water Act 1974 (Section 25) with a maximum statutory SLA of 30 working days.`,
          citation: 'CPCB Categorization Norms & MPCB Circular 2024'
        }
      ]);
    }, 600);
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
          boxShadow: '0 8px 24px rgba(79, 70, 229, 0.4)',
          cursor: 'pointer',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'transform 150ms ease, box-shadow 150ms ease'
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
        onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        title="AI Regulatory Assistant"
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
            width: '380px',
            maxWidth: '90vw',
            height: '520px',
            backgroundColor: '#FFFFFF',
            border: '1px solid #E2E8F0',
            borderRadius: '20px',
            boxShadow: '0 20px 30px rgba(15, 23, 42, 0.15)',
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            animation: 'scaleUp 150ms cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        >
          {/* AI Header */}
          <div
            style={{
              padding: '16px 20px',
              backgroundColor: '#4F46E5',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Sparkles size={18} />
              <div>
                <div style={{ fontSize: '14px', fontWeight: 600 }}>AI Regulatory Copilot</div>
                <div style={{ fontSize: '11px', opacity: 0.85, fontFamily: 'var(--font-mono)' }}>
                  Statutory Grounded Engine
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}
            >
              <X size={18} />
            </button>
          </div>

          {/* AI Chat Body */}
          <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {messages.map((m) => (
              <div
                key={m.id}
                style={{
                  alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '85%',
                  padding: '12px 14px',
                  borderRadius: m.sender === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                  backgroundColor: m.sender === 'user' ? '#2563EB' : '#F1F5F9',
                  color: m.sender === 'user' ? '#FFFFFF' : '#0F172A',
                  fontSize: '13px',
                  lineHeight: 1.5
                }}
              >
                <div>{m.text}</div>
                {m.citation && (
                  <div
                    style={{
                      fontSize: '10px',
                      color: '#4F46E5',
                      fontFamily: 'var(--font-mono)',
                      marginTop: '6px',
                      paddingTop: '6px',
                      borderTop: '1px solid #E2E8F0',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <ShieldCheck size={12} />
                    <span>Act Citation: {m.citation}</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input Footer */}
          <form
            onSubmit={handleSend}
            style={{
              padding: '12px 16px',
              borderTop: '1px solid #E2E8F0',
              backgroundColor: '#FFFFFF',
              display: 'flex',
              gap: '8px'
            }}
          >
            <input
              type="text"
              placeholder="Ask compliance rule, fee or SLA..."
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
                padding: '8px 12px',
                borderRadius: '8px',
                backgroundColor: '#4F46E5',
                color: '#fff',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
