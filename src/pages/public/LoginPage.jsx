import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Eye, EyeOff, ArrowRight, Shield } from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ id: '', password: '', portal: 'entrepreneur' });
  const [loading, setLoading] = useState(false);

  const PORTAL_ROUTES = {
    entrepreneur: '/dashboard',
    officer: '/officer',
    inspector: '/inspector',
    department: '/department',
    policy: '/policy',
    admin: '/admin',
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      navigate(PORTAL_ROUTES[form.portal] || '/dashboard');
    }, 800);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: 'var(--color-bg)' }}>

      {/* Left panel — blueprint */}
      <div style={{
        flex: 1, background: '#0F172A', position: 'relative', overflow: 'hidden',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-12)',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(37,99,235,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.08) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }} />
        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: 420 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 'var(--space-8)' }}>
            <div style={{ width: 40, height: 40, background: 'var(--color-accent)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Building2 size={20} color="white" strokeWidth={1.75} />
            </div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ color: '#F8FAFC', fontWeight: 600, fontSize: 'var(--text-base)' }}>IACP Maharashtra</div>
              <div style={{ color: '#64748B', fontSize: 'var(--text-xs)' }}>Industrial Approval & Compliance Platform</div>
            </div>
          </div>

          <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, color: '#F8FAFC', letterSpacing: '-0.02em', lineHeight: 1.2, marginBottom: 'var(--space-4)' }}>
            One platform for every<br />industrial approval in Maharashtra.
          </h2>
          <p style={{ fontSize: 'var(--text-sm)', color: '#64748B', lineHeight: 1.7 }}>
            Integrated with MAITRI 2.0 and the National Single Window System.
          </p>

          <div style={{ marginTop: 'var(--space-10)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {[
              'AI-powered approval dependency graph',
              'Document intelligence & OCR validation',
              'Real-time SLA tracking across 14 departments',
              'Automated compliance & renewal alerts',
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 'var(--text-sm)', color: '#94A3B8', textAlign: 'left' }}>
                <div style={{ width: 20, height: 20, background: 'rgba(37,99,235,0.2)', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Shield size={11} color="#60A5FA" strokeWidth={2} />
                </div>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div style={{ width: 480, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-12)', background: 'white', borderLeft: '1px solid var(--color-border)' }}>
        <div style={{ width: '100%', maxWidth: 360 }}>
          <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, color: 'var(--color-text-primary)', letterSpacing: '-0.02em', marginBottom: 8 }}>
            Sign in
          </h1>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-8)' }}>
            Enter your credentials to access the platform.
          </p>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>

            <div className="form-group">
              <label className="form-label form-label-required">Portal</label>
              <select className="form-select" value={form.portal} onChange={e => setForm(f => ({ ...f, portal: e.target.value }))}>
                <option value="entrepreneur">Entrepreneur / Industrial Unit</option>
                <option value="officer">Government Officer</option>
                <option value="inspector">Inspector</option>
                <option value="department">Department Head</option>
                <option value="policy">Policy Maker</option>
                <option value="admin">System Administrator</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label form-label-required">User ID / Aadhaar / GSTIN</label>
              <input
                className="form-input"
                type="text"
                placeholder="Enter your user ID"
                value={form.id}
                onChange={e => setForm(f => ({ ...f, id: e.target.value }))}
              />
            </div>

            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label className="form-label form-label-required">Password</label>
                <button type="button" className="btn btn-ghost btn-sm" style={{ fontSize: 'var(--text-xs)', color: 'var(--color-accent)' }}>Forgot password?</button>
              </div>
              <div style={{ position: 'relative' }}>
                <input
                  className="form-input"
                  type={showPass ? 'text' : 'password'}
                  placeholder="Enter password"
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  style={{ paddingRight: 40 }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(s => !s)}
                  style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-tertiary)' }}
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg"
              style={{ width: '100%', marginTop: 'var(--space-2)' }}
              disabled={loading}
            >
              {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTop: '2px solid white', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                  Signing in...
                </span>
              ) : (
                <>Sign in to {form.portal === 'entrepreneur' ? 'Entrepreneur' : form.portal.charAt(0).toUpperCase() + form.portal.slice(1)} Portal <ArrowRight size={16} /></>
              )}
            </button>
          </form>

          <div className="divider" style={{ margin: 'var(--space-6) 0' }} />

          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', textAlign: 'center' }}>
            New industrial unit?{' '}
            <button className="btn btn-ghost btn-sm" style={{ color: 'var(--color-accent)', fontWeight: 600 }} onClick={() => navigate('/register')}>
              Register your project
            </button>
          </p>

          <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)', textAlign: 'center', marginTop: 'var(--space-6)', lineHeight: 1.6 }}>
            This platform is for authorized use only. All access is logged and audited per the IT Act, 2000.
          </p>
        </div>
      </div>
    </div>
  );
}
