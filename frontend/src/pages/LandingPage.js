import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }
});

const features = [
  { icon: '⚡', title: 'ATS Score Analysis', desc: 'Get a precise ATS compatibility score so you know exactly where your resume stands.', color: 'var(--accent-primary)' },
  { icon: '🎯', title: 'Job Description Match', desc: 'Paste any job description and see how well your resume matches in real time.', color: 'var(--accent-cyan)' },
  { icon: '🔍', title: 'Skills Detection', desc: 'Automatically extract technical and soft skills with intelligent parsing.', color: 'var(--accent-emerald)' },
  { icon: '💡', title: 'Smart Suggestions', desc: 'Receive actionable improvement tips tailored to your career goals.', color: 'var(--accent-secondary)' },
  { icon: '📊', title: 'Strengths & Gaps', desc: 'Understand what you do well and what areas need attention instantly.', color: 'var(--accent-amber)' },
  { icon: '🚀', title: 'Instant Results', desc: 'Powered by Google Gemini AI — analysis completed in seconds, not hours.', color: 'var(--accent-rose)' },
];

const stats = [
  { value: '95%', label: 'Accuracy Rate' },
  { value: '<10s', label: 'Analysis Time' },
  { value: '50+', label: 'Skills Detected' },
  { value: 'Free', label: 'No Cost' },
];

export default function LandingPage() {
  return (
    <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh' }}>

      {/* Hero */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '120px 24px 80px', textAlign: 'center', position: 'relative' }}>

        {/* Orbs */}
        <div className="orb" style={{ width: 500, height: 500, background: 'rgba(99,102,241,0.12)', top: '10%', left: '-10%' }} />
        <div className="orb" style={{ width: 400, height: 400, background: 'rgba(139,92,246,0.10)', bottom: '10%', right: '-5%' }} />
        <div className="orb" style={{ width: 300, height: 300, background: 'rgba(6,182,212,0.08)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />

        

        <motion.h1 {...fadeUp(0.2)} style={{ fontSize: 'clamp(2.5rem, 8vw, 5.5rem)', lineHeight: 1.05, fontWeight: 800, maxWidth: 900, marginBottom: 28 }}>
          Land Your Dream Job<br />
          <span className="gradient-text">with AI-Powered</span><br />
          Resume Analysis
        </motion.h1>

        <motion.p {...fadeUp(0.35)} style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', color: 'var(--text-secondary)', maxWidth: 600, marginBottom: 48, lineHeight: 1.7 }}>
          Upload your resume and get an instant, comprehensive analysis — ATS score, skill gaps, strengths, and actionable improvement suggestions.
        </motion.p>

        <motion.div {...fadeUp(0.45)} style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/upload" className="btn-primary" style={{ fontSize: '1rem', padding: '16px 36px' }}>
            Analyze My Resume →
          </Link>
          <a href="#features" className="btn-ghost" style={{ fontSize: '1rem', padding: '16px 32px' }}>
            See Features
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div {...fadeUp(0.6)} style={{ display: 'flex', gap: 40, flexWrap: 'wrap', justifyContent: 'center', marginTop: 80 }}>
          {stats.map((s, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 800, background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{s.value}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" style={{ padding: '100px 24px', maxWidth: 1200, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <span className="pill pill-cyan" style={{ marginBottom: 16, display: 'inline-block' }}>Features</span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, marginBottom: 16 }}>
            Everything you need to<br /><span className="gradient-text-cyan">stand out</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>Comprehensive AI analysis in one beautiful dashboard</p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
          {features.map((f, i) => (
            <motion.div
              key={i}
              className="glass glass-hover"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{ padding: 28 }}
            >
              <div style={{ width: 52, height: 52, borderRadius: 14, background: `${f.color}18`, border: `1px solid ${f.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, marginBottom: 18 }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 10 }}>{f.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.65 }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 24px 120px', textAlign: 'center' }}>
        <motion.div
          className="glass"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ maxWidth: 700, margin: '0 auto', padding: '64px 48px', position: 'relative', overflow: 'hidden', border: '1px solid rgba(99,102,241,0.25)', boxShadow: '0 0 80px rgba(99,102,241,0.1)' }}
        >
          <div className="orb" style={{ width: 300, height: 300, background: 'rgba(99,102,241,0.15)', top: '-50%', left: '-20%' }} />
          <div className="orb" style={{ width: 250, height: 250, background: 'rgba(139,92,246,0.12)', bottom: '-40%', right: '-10%' }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 800, marginBottom: 16 }}>
              Ready to <span className="gradient-text">supercharge</span><br />your job search?
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 36, fontSize: '1rem' }}>
              Drop your PDF and get AI-powered insights in under 10 seconds.
            </p>
            <Link to="/upload" className="btn-primary" style={{ fontSize: '1rem', padding: '16px 40px' }}>
              Get Started Free →
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
