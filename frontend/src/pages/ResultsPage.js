import React, { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ScoreRing from '../components/ScoreRing';
import AnimatedBar from '../components/AnimatedBar';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }
});

function Card({ children, style = {}, delay = 0, glow = false }) {
  return (
    <motion.div {...fadeUp(delay)} className="glass glass-hover"
      style={{ padding: 28, position: 'relative', overflow: 'hidden', boxShadow: glow ? '0 0 40px rgba(99,102,241,0.12)' : 'none', ...style }}>
      {children}
    </motion.div>
  );
}

function SectionTitle({ icon, title, subtitle }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
        <span style={{ fontSize: 20 }}>{icon}</span>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700 }}>{title}</h3>
      </div>
      {subtitle && <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', paddingLeft: 30 }}>{subtitle}</p>}
    </div>
  );
}

function TagList({ items, pillClass = 'pill-primary' }) {
  if (!items?.length) return <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>None detected</p>;
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {items.map((item, i) => (
        <motion.span key={i} className={`pill ${pillClass}`}
          initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.04 + 0.2 }}>
          {item}
        </motion.span>
      ))}
    </div>
  );
}

function ListItems({ items, color = 'var(--accent-primary)', icon = '→' }) {
  if (!items?.length) return <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>None</p>;
  return (
    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
      {items.map((item, i) => (
        <motion.li key={i} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 + 0.2 }}
          style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: '0.9rem', lineHeight: 1.6 }}>
          <span style={{ color, marginTop: 2, flexShrink: 0, fontSize: '0.85rem' }}>{icon}</span>
          <span style={{ color: 'var(--text-secondary)' }}>{item}</span>
        </motion.li>
      ))}
    </ul>
  );
}

export default function ResultsPage() {
  const location = useLocation();
  const { data, mode } = location.state || {};

  useEffect(() => { window.scrollTo(0, 0); }, []);

  if (!data) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, zIndex: 1, position: 'relative' }}>
        <div style={{ fontSize: 48 }}>🤔</div>
        <h2 style={{ fontFamily: 'var(--font-display)' }}>No results found</h2>
        <Link to="/upload" className="btn-primary">← Go Back</Link>
      </div>
    );
  }

  if (mode === 'match') {
    return <MatchResults data={data.matchResult} />;
  }

  return <AnalysisResults data={data.analysis} />;
}

function AnalysisResults({ data }) {
  const score = data?.atsScore ?? 0;
  const scoreColor = score >= 80 ? 'var(--gradient-emerald)' : score >= 60 ? 'linear-gradient(135deg, #f59e0b, #f97316)' : 'var(--gradient-rose)';

  return (
    <div style={{ minHeight: '100vh', padding: '120px 24px 80px', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div className="orb" style={{ width: 350, height: 350, background: 'rgba(99,102,241,0.08)', top: '5%', right: 0 }} />

        {/* Header */}
        <motion.div {...fadeUp(0)} style={{ marginBottom: 40, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
          <div>
            <span className="pill pill-emerald" style={{ marginBottom: 12, display: 'inline-block' }}>✅ Analysis Complete</span>
            <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, marginBottom: 8 }}>
              Your Resume <span className="gradient-text">Report</span>
            </h1>
            {data?.overallSummary && (
              <p style={{ color: 'var(--text-secondary)', maxWidth: 600, fontSize: '0.95rem', lineHeight: 1.7 }}>{data.overallSummary}</p>
            )}
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/upload" className="btn-ghost">Upload New</Link>
          </div>
        </motion.div>

        {/* ATS Score + Overview row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 20, marginBottom: 20, alignItems: 'stretch' }}>
          <Card delay={0.1} glow style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minWidth: 220, border: '1px solid rgba(99,102,241,0.25)' }}>
            <div className="orb" style={{ width: 180, height: 180, background: 'rgba(99,102,241,0.1)', top: '-30%', left: '-20%' }} />
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 16, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>ATS Score</p>
            <ScoreRing score={score} size={150} />
          </Card>

          <Card delay={0.15} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <SectionTitle icon="📊" title="Score Breakdown" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { label: 'ATS Compatibility', val: score, color: scoreColor },
                { label: 'Skills Coverage', val: Math.min(100, (data?.technicalSkills?.length || 0) * 8 + (data?.softSkills?.length || 0) * 5), color: 'var(--gradient-cyan)' },
                { label: 'Content Quality', val: Math.min(100, 100 - (data?.weaknesses?.length || 0) * 10), color: 'var(--gradient-emerald)' },
                { label: 'Improvement Potential', val: Math.min(100, (data?.improvementSuggestions?.length || 0) * 15), color: 'linear-gradient(135deg, #f59e0b, #f97316)' },
              ].map((item, i) => (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: '0.85rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>{item.label}</span>
                    <span style={{ fontWeight: 700, fontFamily: 'var(--font-display)' }}>{item.val}%</span>
                  </div>
                  <AnimatedBar value={item.val} color={item.color} delay={i * 0.15} />
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Experience + Top Roles */}
        <div className="grid-2" style={{ marginBottom: 20 }}>
          <Card delay={0.2}>
            <SectionTitle icon="🎓" title="Experience Level" />
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ width: 60, height: 60, borderRadius: 16, background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>
                {data?.experienceLevel === 'Senior' ? '🏆' : data?.experienceLevel === 'Mid' ? '⭐' : '🌱'}
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 800 }}>{data?.experienceLevel || 'N/A'}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>Detected level</div>
              </div>
            </div>
          </Card>
          <Card delay={0.22}>
            <SectionTitle icon="🎯" title="Best Fit Roles" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {(data?.topRoles || []).map((role, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 + 0.3 }}
                  style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', borderRadius: 8, background: 'rgba(255,255,255,0.03)' }}>
                  <span style={{ color: 'var(--accent-primary)', fontSize: '0.85rem' }}>#{i + 1}</span>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{role}</span>
                </motion.div>
              ))}
            </div>
          </Card>
        </div>

        {/* Skills */}
        <div className="grid-2" style={{ marginBottom: 20 }}>
          <Card delay={0.25}>
            <SectionTitle icon="⚙️" title="Technical Skills" subtitle={`${data?.technicalSkills?.length || 0} detected`} />
            <TagList items={data?.technicalSkills} pillClass="pill-primary" />
          </Card>
          <Card delay={0.28}>
            <SectionTitle icon="🤝" title="Soft Skills" subtitle={`${data?.softSkills?.length || 0} detected`} />
            <TagList items={data?.softSkills} pillClass="pill-cyan" />
          </Card>
        </div>

        {/* Strengths + Weaknesses */}
        <div className="grid-2" style={{ marginBottom: 20 }}>
          <Card delay={0.3}>
            <SectionTitle icon="💪" title="Strengths" />
            <ListItems items={data?.strengths} color="var(--accent-emerald)" icon="✓" />
          </Card>
          <Card delay={0.33}>
            <SectionTitle icon="⚠️" title="Areas to Improve" />
            <ListItems items={data?.weaknesses} color="var(--accent-rose)" icon="!" />
          </Card>
        </div>

        {/* Missing Skills */}
        {data?.missingSkills?.length > 0 && (
          <Card delay={0.36} style={{ marginBottom: 20 }}>
            <SectionTitle icon="🔍" title="Missing Skills" subtitle="Consider adding these to strengthen your resume" />
            <TagList items={data?.missingSkills} pillClass="pill-amber" />
          </Card>
        )}

        {/* Suggestions */}
        <Card delay={0.4} glow style={{ border: '1px solid rgba(99,102,241,0.2)' }}>
          <div className="orb" style={{ width: 200, height: 200, background: 'rgba(99,102,241,0.08)', top: '-50%', right: '-10%' }} />
          <SectionTitle icon="💡" title="Improvement Suggestions" subtitle="Actionable steps to boost your score" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 12 }}>
            {(data?.improvementSuggestions || []).map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 + 0.3 }}
                style={{ padding: '14px 16px', borderRadius: 12, background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.15)', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span style={{ color: 'var(--accent-primary)', fontWeight: 700, flexShrink: 0 }}>{i + 1}.</span>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>{s}</span>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Footer */}
        <motion.div {...fadeUp(0.5)} style={{ textAlign: 'center', marginTop: 48 }}>
          <Link to="/upload" className="btn-primary" style={{ padding: '16px 36px', fontSize: '1rem' }}>
            Analyze Another Resume →
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

function MatchResults({ data }) {
  const match = data?.matchPercentage ?? 0;
  const matchColor = match >= 75 ? 'var(--gradient-emerald)' : match >= 50 ? 'linear-gradient(135deg, #f59e0b, #f97316)' : 'var(--gradient-rose)';
  const chanceColor = { Low: 'pill-rose', Medium: 'pill-amber', High: 'pill-emerald', 'Very High': 'pill-cyan' };

  return (
    <div style={{ minHeight: '100vh', padding: '120px 24px 80px', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <div className="orb" style={{ width: 350, height: 350, background: 'rgba(6,182,212,0.08)', top: '5%', right: 0 }} />

        <motion.div {...fadeUp(0)} style={{ marginBottom: 40 }}>
          <span className="pill pill-cyan" style={{ marginBottom: 12, display: 'inline-block' }}>🎯 Match Complete</span>
          <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, marginBottom: 8 }}>
            Job <span className="gradient-text-cyan">Match Report</span>
          </h1>
          {data?.summary && <p style={{ color: 'var(--text-secondary)', maxWidth: 600, fontSize: '0.95rem', lineHeight: 1.7 }}>{data.summary}</p>}
        </motion.div>

        {/* Match score hero */}
        <Card delay={0.1} glow style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', padding: '48px', marginBottom: 20, border: '1px solid rgba(6,182,212,0.25)' }}>
          <div className="orb" style={{ width: 250, height: 250, background: 'rgba(6,182,212,0.1)', top: '-30%', left: '50%', transform: 'translateX(-50%)' }} />
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 20, fontWeight: 600 }}>Overall Match</p>
          <ScoreRing score={match} size={180} />
          <div style={{ marginTop: 24, display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
            <span className={`pill ${chanceColor[data?.hiringChance] || 'pill-amber'}`}>
              Hiring Chance: {data?.hiringChance || 'N/A'}
            </span>
          </div>
        </Card>

        {/* Bars */}
        <Card delay={0.15} style={{ marginBottom: 20 }}>
          <SectionTitle icon="📊" title="Skill Match Analysis" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {[
              { label: 'Overall Match', val: match, color: matchColor },
              { label: 'Matched Skills', val: Math.round(((data?.matchedSkills?.length || 0) / Math.max((data?.matchedSkills?.length || 0) + (data?.missingSkills?.length || 0), 1)) * 100), color: 'var(--gradient-emerald)' },
              { label: 'Keyword Coverage', val: Math.round(((data?.matchedKeywords?.length || 0) / Math.max((data?.matchedKeywords?.length || 0) + (data?.missingKeywords?.length || 0), 1)) * 100), color: 'var(--gradient-cyan)' },
            ].map((item, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: '0.85rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{item.label}</span>
                  <span style={{ fontWeight: 700, fontFamily: 'var(--font-display)' }}>{item.val}%</span>
                </div>
                <AnimatedBar value={item.val} color={item.color} delay={i * 0.2} height={10} />
              </div>
            ))}
          </div>
        </Card>

        <div className="grid-2" style={{ marginBottom: 20 }}>
          <Card delay={0.2}>
            <SectionTitle icon="✅" title="Matched Skills" subtitle={`${data?.matchedSkills?.length || 0} found`} />
            <TagList items={data?.matchedSkills} pillClass="pill-emerald" />
          </Card>
          <Card delay={0.23}>
            <SectionTitle icon="❌" title="Missing Skills" subtitle={`${data?.missingSkills?.length || 0} gaps`} />
            <TagList items={data?.missingSkills} pillClass="pill-rose" />
          </Card>
        </div>

        <div className="grid-2" style={{ marginBottom: 20 }}>
          <Card delay={0.26}>
            <SectionTitle icon="🏷️" title="Matched Keywords" />
            <TagList items={data?.matchedKeywords} pillClass="pill-primary" />
          </Card>
          <Card delay={0.29}>
            <SectionTitle icon="🔍" title="Missing Keywords" />
            <TagList items={data?.missingKeywords} pillClass="pill-amber" />
          </Card>
        </div>

        <Card delay={0.33} glow style={{ border: '1px solid rgba(6,182,212,0.2)' }}>
          <SectionTitle icon="💡" title="Recommendations" subtitle="How to improve your match score" />
          <ListItems items={data?.recommendations} color="var(--accent-cyan)" icon="→" />
        </Card>

        <motion.div {...fadeUp(0.4)} style={{ textAlign: 'center', marginTop: 48, display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/upload" className="btn-primary" style={{ padding: '14px 32px' }}>Try Another Match</Link>
          <Link to="/" className="btn-ghost" style={{ padding: '14px 28px' }}>Back to Home</Link>
        </motion.div>
      </div>
    </div>
  );
}


