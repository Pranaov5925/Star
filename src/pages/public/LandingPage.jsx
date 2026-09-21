import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  ArrowRight, ChevronDown, ShieldCheck, GitBranch, Bot, Zap,
  Building2, CheckCircle2, Layers, ScanLine, BrainCircuit,
  Clock, FileText, Check, ChevronRight
} from 'lucide-react';

const C = {
  dark: '#1C120C',
  accent: '#D97706',
  accentLight: '#FFFBEB',
  saffron: '#D97706',
  saffronHover: '#B45309',
  saffronLight: '#FFFBEB',
  green: '#059669',
  surface: '#FFFFFF',
  bg: '#FAF9F6',
  border: '#E7E5E4',
  text: '#1C1917',
  textSec: '#57534E',
  textMute: '#78716C',
};

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);
  return (
    <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, display: 'flex', flexDirection: 'column', background: scrolled ? 'rgba(255,255,255,0.98)' : 'transparent', borderBottom: scrolled ? `1px solid ${C.border}` : 'none', backdropFilter: scrolled ? 'blur(16px)' : 'none', transition: 'all 280ms ease' }}>
      {/* Maharashtra Official Gov Tricolor Top Ribbon */}
      <div style={{ height: 3, width: '100%', background: 'linear-gradient(90deg, #FF9933 33.33%, #FFFFFF 33.33%, #FFFFFF 66.66%, #138808 66.66%)' }} />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', width: '100%', height: 62, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #B45309 0%, #D97706 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 6px rgba(180, 83, 9, 0.35)' }}>
            <Layers size={16} color="#fff" />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 14, color: scrolled ? C.text : '#fff', letterSpacing: '-0.01em' }}>UdyamSetu (उद्यमसेतू)</div>
            <div style={{ fontSize: 8, fontWeight: 700, color: scrolled ? C.saffron : '#FCD34D', letterSpacing: '0.1em', fontFamily: 'monospace' }}>GOVT. OF MAHARASHTRA SINGLE WINDOW</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 32 }}>
          {[['Features', '#features'], ['How It Works', '#how'], ['Departments', '#depts']].map(([l, h]) => (
            <a key={l} href={h} style={{ fontSize: 14, fontWeight: 500, color: scrolled ? C.textSec : 'rgba(255,255,255,0.75)', textDecoration: 'none' }}>{l}</a>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={() => navigate('/login')} style={{ padding: '8px 16px', fontSize: 13, fontWeight: 600, background: 'transparent', border: `1.5px solid ${scrolled ? C.border : 'rgba(255,255,255,0.25)'}`, borderRadius: 8, cursor: 'pointer', color: scrolled ? C.text : '#fff' }}>Sign In</button>
          <motion.button onClick={() => navigate('/dashboard')} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            style={{ padding: '8px 18px', fontSize: 13, fontWeight: 700, background: 'linear-gradient(135deg, #D97706 0%, #B45309 100%)', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, boxShadow: '0 2px 8px rgba(217, 119, 6, 0.35)' }}>
            Get Started <ArrowRight size={13} />
          </motion.button>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  const navigate = useNavigate();
  return (
    <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', background: C.dark, overflow: 'hidden' }}>
      {/* Cinematic Looping Industrial Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/assets/hero_industrial_poster.jpg"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      >
        <source src="/assets/industrial_hero.webm" type="video/webm" />
      </video>

      {/* 68-82% Dark Navy Gradient Overlay for High Contrast & Text Legibility */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(10, 15, 30, 0.70) 0%, rgba(10, 15, 30, 0.85) 100%)',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />

      {/* Subtle blueprint grid overlay */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.05, zIndex: 0, pointerEvents: 'none' }}>
        <defs><pattern id="g" x="0" y="0" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M 48 0 L 0 0 0 48" fill="none" stroke="#93C5FD" strokeWidth="0.5" /></pattern></defs>
        <rect width="100%" height="100%" fill="url(#g)" />
      </svg>
      <div style={{ position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 400, background: 'radial-gradient(ellipse, rgba(217,119,6,0.18) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 780, margin: '0 auto', padding: '100px 24px 80px', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(217,119,6,0.15)', border: '1px solid rgba(245,158,11,0.4)', borderRadius: 20, padding: '5px 14px', marginBottom: 28 }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#F59E0B' }} />
          <span style={{ color: '#FDE68A', fontSize: 12, fontWeight: 700, letterSpacing: '0.06em' }}>GOVERNMENT OF MAHARASHTRA · UDYAMSETU</span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
          style={{ fontSize: 'clamp(36px,5.5vw,60px)', fontWeight: 900, lineHeight: 1.08, letterSpacing: '-0.03em', color: '#F8FAFC', margin: '0 0 20px' }}>
          Industrial Approvals,<br />Simplified.
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          style={{ fontSize: 18, lineHeight: 1.7, color: 'rgba(226,232,240,0.75)', margin: '0 auto 40px', maxWidth: 540 }}>
          Maharashtra's official single-window regulatory highway. Track clearances across MIDC, MPCB, DISH, MFES, and MSEDCL with guaranteed RTS 2015 SLAs.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 52 }}>
          <motion.button onClick={() => navigate('/dashboard')} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            style={{ padding: '14px 28px', fontSize: 15, fontWeight: 700, background: 'linear-gradient(135deg, #D97706 0%, #B45309 100%)', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 8px 28px rgba(217,119,6,0.45)' }}>
            Start Your Project <ArrowRight size={16} />
          </motion.button>
          <a href="#how" style={{ padding: '14px 24px', fontSize: 15, fontWeight: 600, color: 'rgba(255,255,255,0.85)', border: '1.5px solid rgba(255,255,255,0.2)', borderRadius: 10, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
            See How It Works
          </a>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
          style={{ display: 'flex', justifyContent: 'center', gap: 48, flexWrap: 'wrap' }}>
          {[['120+', 'Approval Services'], ['15+', 'Govt. Departments'], ['80+', 'Incentive Schemes']].map(([v, l], i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: '#F8FAFC', letterSpacing: '-0.02em' }}>{v}</div>
              <div style={{ fontSize: 12, color: '#94A3B8', marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }}
        style={{ position: 'absolute', bottom: 28, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, cursor: 'pointer', zIndex: 1 }}
        onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}>
        <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10, fontWeight: 600, letterSpacing: '0.1em' }}>SCROLL</span>
        <ChevronDown size={16} color="rgba(255,255,255,0.35)" />
      </motion.div>
    </section>
  );
}

function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const features = [
    { icon: GitBranch, title: 'Approval Navigator', desc: 'See every clearance you need — in the right order. One visual map of your entire approval journey across 15+ departments.', color: '#D97706' },
    { icon: ScanLine, title: 'AI Document Check', desc: 'Upload once. Our AI pre-checks documents for errors, expired dates, and missing fields before submission to any department.', color: '#7C3AED' },
    { icon: ShieldCheck, title: 'Compliance Tracker', desc: 'Stay on top of every obligation across Factories Act, Pollution Control, Fire Safety, and Labour laws — all in one place.', color: '#059669' },
    { icon: Zap, title: 'Government Schemes', desc: 'AI matches your project against 80+ Maharashtra incentives like PSI 2024 and instantly calculates your eligible subsidies.', color: '#D97706' },
  ];
  return (
    <section id="features" ref={ref} style={{ background: C.surface, padding: '88px 24px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 52 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.accent, letterSpacing: '0.1em', marginBottom: 12, fontFamily: 'monospace' }}>KEY FEATURES</div>
          <h2 style={{ fontSize: 'clamp(26px,3.5vw,40px)', fontWeight: 800, color: C.text, letterSpacing: '-0.025em', margin: '0 0 14px' }}>Everything in one place</h2>
          <p style={{ fontSize: 16, color: C.textSec, maxWidth: 480, margin: '0 auto', lineHeight: 1.7 }}>Built for entrepreneurs navigating Maharashtra's industrial ecosystem — from first application to ongoing compliance.</p>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 20 }}>
          {features.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.1 + 0.2 }}
              whileHover={{ y: -5, boxShadow: '0 16px 48px rgba(0,0,0,0.09)' }}
              style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: 16, padding: '28px 24px', transition: 'all 0.2s' }}>
              <div style={{ width: 46, height: 46, borderRadius: 12, background: `${f.color}12`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
                <f.icon size={22} color={f.color} />
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 700, color: C.text, margin: '0 0 10px' }}>{f.title}</h3>
              <p style={{ fontSize: 14, color: C.textSec, lineHeight: 1.65, margin: 0 }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const steps = [
    { num: '01', title: 'Register your project', desc: 'Create your project profile with industry type, investment, and location. Our AI immediately identifies all applicable approvals.' },
    { num: '02', title: 'Upload documents once', desc: 'Upload your certificates to the secure Document Vault. The system reuses them across all departments — no re-uploading.' },
    { num: '03', title: 'Track in real time', desc: 'See which approvals are pending, with which officer, and how many SLA days remain — from a single dashboard.' },
    { num: '04', title: 'Stay compliant', desc: 'Get automated reminders for renewals, returns, and inspections. Never miss a compliance deadline again.' },
  ];
  return (
    <section id="how" ref={ref} style={{ background: C.bg, padding: '88px 24px' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 52 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.accent, letterSpacing: '0.1em', marginBottom: 12, fontFamily: 'monospace' }}>HOW IT WORKS</div>
          <h2 style={{ fontSize: 'clamp(26px,3.5vw,40px)', fontWeight: 800, color: C.text, letterSpacing: '-0.025em', margin: 0 }}>From registration to operations</h2>
        </motion.div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {steps.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: i * 0.12 + 0.2 }}
              style={{ display: 'flex', gap: 24, alignItems: 'flex-start', padding: '28px 0', borderBottom: i < steps.length - 1 ? `1px solid ${C.border}` : 'none' }}>
              <div style={{ fontSize: 34, fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 1, flexShrink: 0, width: 56, paddingTop: 4, WebkitTextStroke: `1.5px ${C.accent}`, color: 'transparent' }}>
                {s.num}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 18, color: C.text, marginBottom: 8 }}>{s.title}</div>
                <div style={{ fontSize: 15, color: C.textSec, lineHeight: 1.65 }}>{s.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DeptStrip() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const depts = ['Industries', 'MPCB', 'Fire Services', 'DISH (Factories)', 'Labour Dept.', 'Revenue', 'MSEDCL', 'Water Resources', 'Urban Development', 'MoEFCC'];
  return (
    <section id="depts" ref={ref} style={{ background: C.surface, padding: '72px 24px', borderTop: `1px solid ${C.border}` }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.textMute, letterSpacing: '0.1em', marginBottom: 24, fontFamily: 'monospace' }}>INTEGRATED WITH 15+ GOVERNMENT DEPARTMENTS</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
            {depts.map((d, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: i * 0.05 + 0.2 }}
                style={{ padding: '8px 16px', background: C.bg, border: `1px solid ${C.border}`, borderRadius: 20, fontSize: 13, fontWeight: 500, color: C.textSec }}>
                {d}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Why() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const points = [
    'Tracks all 120+ approvals required across Maharashtra',
    'Documents submitted once, reused across every department',
    'Real-time SLA monitoring with automated escalations',
    'AI identifies eligible government subsidies for your project',
    'Unified compliance calendar — never miss a deadline',
    'Secure, government-authorised digital document vault',
  ];
  return (
    <section ref={ref} style={{ background: C.dark, padding: '88px 24px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
        <motion.div initial={{ opacity: 0, x: -24 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#60A5FA', letterSpacing: '0.1em', marginBottom: 16, fontFamily: 'monospace' }}>WHY UDYAMSETU</div>
          <h2 style={{ fontSize: 'clamp(24px,3.5vw,38px)', fontWeight: 800, color: '#F8FAFC', letterSpacing: '-0.025em', margin: '0 0 16px', lineHeight: 1.2 }}>
            Built for the realities of Indian industrial approvals
          </h2>
          <p style={{ fontSize: 15, color: 'rgba(226,232,240,0.6)', lineHeight: 1.7, margin: 0 }}>
            Setting up a factory in Maharashtra touches 15+ departments, 120+ clearances, and hundreds of compliance obligations. UdyamSetu connects all of them.
          </p>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 24 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.15 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {points.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: 12 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: i * 0.08 + 0.3 }}
                style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <CheckCircle2 size={17} color="#4ADE80" style={{ marginTop: 2, flexShrink: 0 }} />
                <span style={{ fontSize: 14, color: '#CBD5E1', lineHeight: 1.55 }}>{p}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FinalCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const navigate = useNavigate();
  return (
    <section ref={ref} style={{ background: C.bg, padding: '88px 24px', borderTop: `1px solid ${C.border}` }}>
      <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <h2 style={{ fontSize: 'clamp(26px,3.5vw,40px)', fontWeight: 800, color: C.text, letterSpacing: '-0.025em', margin: '0 0 16px' }}>
            Ready to get your industry started?
          </h2>
          <p style={{ fontSize: 16, color: C.textSec, lineHeight: 1.7, marginBottom: 36 }}>
            Create your project and let UdyamSetu guide you through every approval, compliance, and government scheme you're eligible for.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.button onClick={() => navigate('/dashboard')} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              style={{ padding: '14px 28px', fontSize: 15, fontWeight: 700, background: C.accent, color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 6px 24px rgba(37,99,235,0.3)' }}>
              Create Project <ArrowRight size={16} />
            </motion.button>
            <button onClick={() => navigate('/login')}
              style={{ padding: '14px 24px', fontSize: 15, fontWeight: 600, background: 'transparent', color: C.textSec, border: `1.5px solid ${C.border}`, borderRadius: 10, cursor: 'pointer' }}>
              Officer Sign In
            </button>
          </div>
          <div style={{ marginTop: 24, fontSize: 13, color: C.textMute }}>Free to use · Government of Maharashtra authorised · SIH 2026</div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: '#1C120C', padding: '36px 24px', borderTop: '1px solid rgba(217,119,6,0.15)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 30, height: 30, borderRadius: 7, background: 'linear-gradient(135deg, #B45309, #D97706)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Layers size={15} color="#fff" />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 13, color: '#F8FAFC' }}>UdyamSetu</div>
            <div style={{ fontSize: 10, color: '#D97706', letterSpacing: '0.06em', fontFamily: 'monospace' }}>MAHARASHTRA SINGLE WINDOW</div>
          </div>
        </div>
        <div style={{ fontSize: 12, color: '#A8A29E' }}>© 2026 UdyamSetu · Government of Maharashtra · Smart India Hackathon 2026</div>
        <div style={{ display: 'flex', gap: 20 }}>
          {['Privacy', 'Terms', 'RTI', 'Support'].map((l, i) => <a key={i} href="#" style={{ fontSize: 12, color: '#475569', textDecoration: 'none' }}>{l}</a>)}
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <div style={{ fontFamily: "'Inter',system-ui,-apple-system,sans-serif" }}>
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <DeptStrip />
      <Why />
      <FinalCTA />
      <Footer />
    </div>
  );
}
