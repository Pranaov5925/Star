import React from 'react';
import { Sparkles, TrendingUp, AlertCircle, Info, ChevronRight } from 'lucide-react';

export default function AIInsightCard({ insights = [], title = 'AI Regulatory Intelligence', showHeader = true }) {
  const icons = { suggestion: TrendingUp, warning: AlertCircle, info: Info, action: Sparkles };
  const colors = { suggestion: 'var(--color-ai)', warning: 'var(--color-warning)', info: 'var(--color-accent)', action: 'var(--color-success)' };

  return (
    <div className="ai-card">
      {showHeader && (
        <div className="ai-card-header">
          <div className="card-icon card-icon-ai">
            <Sparkles size={16} strokeWidth={1.75} />
          </div>
          <div style={{ flex: 1 }}>
            <div className="card-title">{title}</div>
            <div className="card-subtitle">Powered by UdyamSetu AI Engine</div>
          </div>
          <span className="ai-badge">
            <span style={{ width: 6, height: 6, background: 'var(--color-ai)', borderRadius: '50%', display: 'inline-block' }} />
            Live
          </span>
        </div>
      )}
      {insights.map((insight, i) => {
        const Icon = icons[insight.type] || Info;
        return (
          <div key={i} className="ai-insight-item">
            <div className="ai-insight-icon" style={{ background: `${colors[insight.type]}15` || 'var(--color-ai-light)', color: colors[insight.type] || 'var(--color-ai)' }}>
              <Icon size={14} strokeWidth={1.75} />
            </div>
            <div style={{ flex: 1 }}>
              <div className="ai-insight-text">{insight.text}</div>
              {insight.sub && <div className="ai-insight-sub">{insight.sub}</div>}
              {insight.confidence && (
                <span className="ai-confidence">{insight.confidence}% confidence</span>
              )}
            </div>
            {insight.action && (
              <button className="btn btn-ghost btn-sm" style={{ color: 'var(--color-ai)', flexShrink: 0 }}>
                {insight.action} <ChevronRight size={12} />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
